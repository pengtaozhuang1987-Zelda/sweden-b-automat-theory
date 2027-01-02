import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Award,
  Sparkles,
  Grid,
  ChevronLeft,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { ALL_QUESTIONS, generateOfficialMockExam } from '../data/questions';
import { KNOWLEDGE_CATEGORIES } from '../data/knowledge';
import {
  ExamDomain,
  ExamHistoryRecord,
  ExamQuestionSlot,
  KnowledgeCategoryId,
  Question,
} from '../types';
import { ScenarioDiagramSvg } from './ScenarioDiagramSvg';
import {
  LangModeSwitcher,
  renderBilingualExplanation,
  renderBilingualOption,
  renderBilingualPrompt,
  useQuestionLangMode,
} from './BilingualControls';

interface ExamViewProps {
  initialPracticeFilter?: 'all' | 'scenario' | KnowledgeCategoryId;
  practicedQuestionIds: string[];
  onRecordWrong: (questionId: string, selectedIndex: number) => void;
  onMarkPracticed: (questionId: string) => void;
  onSaveExamResult: (record: ExamHistoryRecord) => void;
}

type Mode = 'lobby' | 'mock-running' | 'mock-result' | 'practice-running';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;
const EXAM_DURATION_SECONDS = 50 * 60; // Official Trafikverket 50 minutes

const ALL_DOMAINS: ExamDomain[] = [
  'Trafikregler',
  'Trafiksäkerhet',
  'Fordonskännedom',
  'Miljö',
  'Personliga förutsättningar',
];

export const ExamView: React.FC<ExamViewProps> = ({
  initialPracticeFilter,
  practicedQuestionIds,
  onRecordWrong,
  onMarkPracticed,
  onSaveExamResult,
}) => {
  const [mode, setMode] = useState<Mode>('lobby');
  const [langMode, setLangMode] = useQuestionLangMode();

  // Mock Exam State
  const [mockSlots, setMockSlots] = useState<ExamQuestionSlot[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<number, number>>({});
  const [flaggedIndices, setFlaggedIndices] = useState<Set<number>>(new Set());
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_DURATION_SECONDS);
  const [timedMode, setTimedMode] = useState(true);
  const [showNavGrid, setShowNavGrid] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'scenario' | 'test5'>('all');
  const [lastExamRecord, setLastExamRecord] = useState<ExamHistoryRecord | null>(null);

  // Practice Mode State
  const [practiceFilter, setPracticeFilter] = useState<'all' | 'scenario' | KnowledgeCategoryId>(
    initialPracticeFilter ?? 'scenario'
  );
  const [practiceList, setPracticeList] = useState<Question[]>([]);
  const [practiceIdx, setPracticeIdx] = useState(0);
  const [practiceSelected, setPracticeSelected] = useState<number | null>(null);
  const [practiceStats, setPracticeStats] = useState({ correct: 0, total: 0 });

  useEffect(() => {
    if (initialPracticeFilter) {
      startPractice(initialPracticeFilter);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPracticeFilter]);

  // Timer tick for mock exam
  useEffect(() => {
    if (mode !== 'mock-running' || !timedMode) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, timedMode]);

  // Auto-submit when countdown hits 0
  useEffect(() => {
    if (mode === 'mock-running' && timedMode && secondsLeft === 0) {
      submitMockExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode, timedMode]);

  function startMockExam(useTimer: boolean) {
    const slots = generateOfficialMockExam(practicedQuestionIds);
    setMockSlots(slots);
    setMockAnswers({});
    setFlaggedIndices(new Set());
    setCurrentIdx(0);
    setTimedMode(useTimer);
    setSecondsLeft(EXAM_DURATION_SECONDS);
    setShowNavGrid(false);
    setReviewFilter('all');
    setLastExamRecord(null);
    setMode('mock-running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function startPractice(filter: 'all' | 'scenario' | KnowledgeCategoryId) {
    setPracticeFilter(filter);
    const pool = ALL_QUESTIONS.filter((q) => {
      if (filter === 'all') return true;
      if (filter === 'scenario') return q.isScenarioJudgment;
      return q.knowledgeCategory === filter;
    });
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setPracticeList(shuffled);
    setPracticeIdx(0);
    setPracticeSelected(null);
    setPracticeStats({ correct: 0, total: 0 });
    setMode('practice-running');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitMockExam() {
    let scoredCorrect = 0;
    let testCorrect = 0;
    let scenarioCorrect = 0;
    let scenarioTotal = 0;

    const domainBreakdown: Record<ExamDomain, { correct: number; total: number }> = {
      Trafikregler: { correct: 0, total: 0 },
      Trafiksäkerhet: { correct: 0, total: 0 },
      Fordonskännedom: { correct: 0, total: 0 },
      Miljö: { correct: 0, total: 0 },
      'Personliga förutsättningar': { correct: 0, total: 0 },
    };

    mockSlots.forEach((slot, idx) => {
      const chosen = mockAnswers[idx];
      const isCorrect = chosen === slot.question.correctIndex;
      onMarkPracticed(slot.question.id);

      if (!isCorrect) {
        onRecordWrong(slot.question.id, chosen ?? -1);
      }

      if (slot.question.isScenarioJudgment) {
        scenarioTotal += 1;
        if (isCorrect) scenarioCorrect += 1;
      }

      if (slot.isTestQuestion) {
        if (isCorrect) testCorrect += 1;
      } else {
        domainBreakdown[slot.question.domain].total += 1;
        if (isCorrect) {
          scoredCorrect += 1;
          domainBreakdown[slot.question.domain].correct += 1;
        }
      }
    });

    const record: ExamHistoryRecord = {
      id: `exam-${Date.now()}`,
      date: new Date().toISOString(),
      scoredCorrect,
      scoredTotal: 65,
      testCorrect,
      testTotal: 5,
      passed: scoredCorrect >= 52,
      durationSeconds: timedMode ? EXAM_DURATION_SECONDS - secondsLeft : 0,
      scenarioCorrect,
      scenarioTotal,
      domainBreakdown,
    };

    setLastExamRecord(record);
    onSaveExamResult(record);
    setMode('mock-result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleConfirmSubmit() {
    const answeredCount = Object.keys(mockAnswers).length;
    if (answeredCount < 70) {
      const ok = window.confirm(
        `你已作答 ${answeredCount}/70 题（还有 ${70 - answeredCount} 题未选，官方考试不倒扣分，建议全部选完）。确定现在交卷评分吗？`
      );
      if (!ok) return;
    }
    submitMockExam();
  }

  function formatTime(sec: number): string {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  const scenarioQuestionsCount = useMemo(
    () => ALL_QUESTIONS.filter((q) => q.isScenarioJudgment).length,
    []
  );

  const unseenCount = useMemo(() => {
    const set = new Set(practicedQuestionIds);
    return ALL_QUESTIONS.filter((q) => !set.has(q.id)).length;
  }, [practicedQuestionIds]);

  // ==================== LOBBY VIEW ====================
  if (mode === 'lobby') {
    return (
      <div className="page-container">
        <section className="section-hero">
          <div className="pill-badge">
            <Award size={14} />
            <span>100% 还原 Trafikverket 官方评分制 · 每题 4 选项 · 含 SVG 情景判断图</span>
          </div>
          <h1>全真模拟考试与专项刷题</h1>
          <p className="muted-text">
            全面覆盖自动挡 B 照（Villkor 78）、2026 最新法规、交通标志及高危道路情景判断。
          </p>
          <div className="lobby-lang-row">
            <span className="lobby-lang-label">题库显示语言 / Question Language：</span>
            <LangModeSwitcher mode={langMode} onChange={setLangMode} />
          </div>
        </section>

        <div className="exam-modes-grid">
          {/* Official 65+5 Mock Exam Card */}
          <div className="mode-card featured">
            <div className="mode-badge">官方标准全真模拟</div>
            <h2>65 道计分题 + 5 道测试题</h2>
            <p className="mode-desc">
              严格遵循瑞典交通局 Kunskapsprov B 规则：共 70 题随机混排，其中 5 道为不计分官方测试题（考中不可见，交卷后揭晓）。
            </p>
            <ul className="mode-specs">
              <li>✅ 计分题满分 65 分，<strong>52 分及格（GODKÄND）</strong>；按官方五大科目权重抽题</li>
              <li>⏱️ 官方标准限时 <strong>50 分钟</strong>（可选不限时练习模式）</li>
              <li>🧭 必含 <strong>20+ 道“情景判断”题</strong>，并<strong>优先抽取尚未刷过的新题</strong>（当前未刷 {unseenCount}/{ALL_QUESTIONS.length}）</li>
              <li>📊 交卷后提供五大科目诊断报告与逐题官方解析，错题自动记入错题本</li>
            </ul>
            <div className="mode-btn-row">
              <button type="button" className="btn-primary" onClick={() => startMockExam(true)}>
                <Play size={16} /> 开始 50 分钟限时模考 (70题)
              </button>
              <button type="button" className="btn-secondary" onClick={() => startMockExam(false)}>
                不限时模拟考 (70题)
              </button>
            </div>
          </div>

          {/* Scenario & Category Practice Card */}
          <div className="mode-card">
            <div className="mode-badge secondary">即时解析 · 专项突破</div>
            <h2>情景判断与分类刷题</h2>
            <p className="mode-desc">
              每做完一题立刻查看正误、详细中文解析和瑞典交通法条依据，错题自动归档到错题本。
            </p>

            <div className="practice-category-list">
              <button
                type="button"
                className="practice-item highlight"
                onClick={() => startPractice('scenario')}
              >
                <div>
                  <strong>
                    <Sparkles size={15} /> 情景判断专练（强烈推荐）
                  </strong>
                  <span>实战路权、盲区、恶劣天气、动物、自动挡下坡与心理压力</span>
                </div>
                <span className="count-tag">{scenarioQuestionsCount} 题</span>
              </button>

              <button type="button" className="practice-item" onClick={() => startPractice('all')}>
                <div>
                  <strong>全部题库顺序/随机刷题</strong>
                  <span>覆盖全站 {ALL_QUESTIONS.length} 道精选 B 照理论题</span>
                </div>
                <span className="count-tag">{ALL_QUESTIONS.length} 题</span>
              </button>

              {KNOWLEDGE_CATEGORIES.map((cat) => {
                const cnt = ALL_QUESTIONS.filter((q) => q.knowledgeCategory === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    className="practice-item"
                    onClick={() => startPractice(cat.id)}
                  >
                    <div>
                      <strong>{cat.name}</strong>
                      <span>{cat.swedishName}</span>
                    </div>
                    <span className="count-tag">{cnt} 题</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==================== MOCK EXAM RUNNING ====================
  if (mode === 'mock-running') {
    const slot = mockSlots[currentIdx];
    const q = slot.question;
    const answeredCount = Object.keys(mockAnswers).length;
    const isFlagged = flaggedIndices.has(currentIdx);

    return (
      <div className="page-container exam-shell">
        {/* Sticky top exam bar */}
        <div className="exam-topbar">
          <div className="exam-topbar-left">
            <span className="exam-progress-pill">
              第 {currentIdx + 1} / 70 题
            </span>
            <span className="answered-pill">已答 {answeredCount}/70</span>
          </div>
          <div className="exam-topbar-right">
            <LangModeSwitcher mode={langMode} onChange={setLangMode} compact />
            {timedMode ? (
              <span className={`timer-pill ${secondsLeft < 300 ? 'urgent' : ''}`}>
                <Clock size={15} /> {formatTime(secondsLeft)}
              </span>
            ) : (
              <span className="timer-pill">不限时模式</span>
            )}
            <button
              type="button"
              className="btn-ghost-sm"
              onClick={() => setShowNavGrid((v) => !v)}
            >
              <Grid size={16} /> 题号板
            </button>
            <button type="button" className="btn-danger-sm" onClick={handleConfirmSubmit}>
              交卷评分
            </button>
          </div>
        </div>

        {/* Question Navigator Drawer */}
        {showNavGrid && (
          <div className="nav-grid-panel">
            <div className="nav-grid-legend">
              <span><i className="dot answered" /> 已答</span>
              <span><i className="dot flagged" /> 标记</span>
              <span><i className="dot current" /> 当前</span>
            </div>
            <div className="nav-grid">
              {mockSlots.map((_, idx) => {
                const answered = mockAnswers[idx] !== undefined;
                const flagged = flaggedIndices.has(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`nav-cell ${answered ? 'answered' : ''} ${flagged ? 'flagged' : ''} ${
                      idx === currentIdx ? 'current' : ''
                    }`}
                    onClick={() => {
                      setCurrentIdx(idx);
                      setShowNavGrid(false);
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Question Card */}
        <div className="question-card">
          <div className="q-meta-bar">
            <div className="q-tags">
              <span className="q-domain-tag">{q.domain}</span>
              {q.isScenarioJudgment && (
                <span className="q-scenario-tag">
                  <Compass size={12} /> 情景判断
                </span>
              )}
              {q.tags
                .filter((t) => t !== '情景判断')
                .map((t) => (
                  <span key={t} className="q-sub-tag">
                    {t}
                  </span>
                ))}
            </div>
            <button
              type="button"
              className={`flag-btn ${isFlagged ? 'active' : ''}`}
              onClick={() => {
                setFlaggedIndices((prev) => {
                  const next = new Set(prev);
                  if (next.has(currentIdx)) next.delete(currentIdx);
                  else next.add(currentIdx);
                  return next;
                });
              }}
            >
              <Flag size={15} /> {isFlagged ? '已标记' : '标记待查'}
            </button>
          </div>

          {q.visualId && <ScenarioDiagramSvg visualId={q.visualId} />}

          <h2 className="q-prompt">{renderBilingualPrompt(q, langMode)}</h2>
          {q.swedishHint && <p className="q-sv-hint">{q.swedishHint}</p>}

          <div className="options-list">
            {q.options.map((_, optIdx) => {
              const selected = mockAnswers[currentIdx] === optIdx;
              return (
                <button
                  key={optIdx}
                  type="button"
                  className={`option-btn ${selected ? 'selected' : ''}`}
                  onClick={() =>
                    setMockAnswers((prev) => ({
                      ...prev,
                      [currentIdx]: optIdx,
                    }))
                  }
                >
                  <span className="option-letter">{OPTION_LABELS[optIdx]}</span>
                  <span className="option-text">{renderBilingualOption(q, optIdx, langMode)}</span>
                </button>
              );
            })}
          </div>

          <div className="q-footer-nav">
            <button
              type="button"
              className="btn-secondary"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={16} /> 上一题
            </button>
            <button
              type="button"
              className="btn-ghost-sm"
              onClick={() => {
                if (window.confirm('确定放弃本次模拟考试返回大厅吗？')) setMode('lobby');
              }}
            >
              退出模考
            </button>
            {currentIdx < 69 ? (
              <button
                type="button"
                className="btn-primary"
                onClick={() => setCurrentIdx((i) => Math.min(69, i + 1))}
              >
                下一题 <ChevronRight size={16} />
              </button>
            ) : (
              <button type="button" className="btn-primary" onClick={handleConfirmSubmit}>
                完成并交卷
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ==================== MOCK EXAM RESULT ====================
  if (mode === 'mock-result' && lastExamRecord) {
    const reviewItems = mockSlots
      .map((slot, idx) => ({
        slot,
        idx,
        chosen: mockAnswers[idx],
        isCorrect: mockAnswers[idx] === slot.question.correctIndex,
      }))
      .filter((item) => {
        if (reviewFilter === 'wrong') return !item.isCorrect;
        if (reviewFilter === 'scenario') return item.slot.question.isScenarioJudgment;
        if (reviewFilter === 'test5') return item.slot.isTestQuestion;
        return true;
      });

    return (
      <div className="page-container">
        <section className={`result-hero ${lastExamRecord.passed ? 'passed' : 'failed'}`}>
          <div className="result-verdict">
            <span className="verdict-badge">
              {lastExamRecord.passed ? 'GODKÄND · 考试通过！' : 'UNDERKÄND · 暂未及格'}
            </span>
            <h1>
              计分题得分：<strong>{lastExamRecord.scoredCorrect}</strong> / 65
            </h1>
            <p>
              官方及格线为 <strong>52 / 65</strong>。你在 5 道不计分测试题（Testfrågor）中答对了{' '}
              <strong>{lastExamRecord.testCorrect} / 5</strong> 题；在情景判断题中答对了{' '}
              <strong>
                {lastExamRecord.scenarioCorrect} / {lastExamRecord.scenarioTotal}
              </strong>{' '}
              题。所有错题已自动存入「错题本」。
            </p>
          </div>
          <div className="result-actions">
            <button type="button" className="btn-primary" onClick={() => startMockExam(true)}>
              <RotateCcw size={16} /> 再来一套 65+5 模考
            </button>
            <button type="button" className="btn-secondary" onClick={() => setMode('lobby')}>
              返回考试大厅
            </button>
          </div>
        </section>

        {/* Official Domain Breakdown */}
        <section className="domain-report-card">
          <h3>五大官方科目得分诊断（仅统计 65 道计分题）</h3>
          <div className="domain-bars">
            {ALL_DOMAINS.map((dom) => {
              const stat = lastExamRecord.domainBreakdown[dom];
              const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
              return (
                <div key={dom} className="domain-row">
                  <div className="domain-row-head">
                    <span>{dom}</span>
                    <span>
                      {stat.correct} / {stat.total} ({pct}%)
                    </span>
                  </div>
                  <div className="progress-bar-track">
                    <div
                      className={`progress-bar-fill ${pct >= 80 ? 'good' : pct >= 60 ? 'warn' : 'bad'}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Detailed Question Review */}
        <section className="review-section">
          <div className="review-header">
            <h3>逐题答案与官方解析</h3>
            <div className="review-controls-group">
              <LangModeSwitcher mode={langMode} onChange={setLangMode} compact />
              <div className="filter-pills">
              <button
                type="button"
                className={`pill-btn ${reviewFilter === 'all' ? 'active' : ''}`}
                onClick={() => setReviewFilter('all')}
              >
                全部 70 题
              </button>
              <button
                type="button"
                className={`pill-btn ${reviewFilter === 'wrong' ? 'active' : ''}`}
                onClick={() => setReviewFilter('wrong')}
              >
                只看错题
              </button>
              <button
                type="button"
                className={`pill-btn ${reviewFilter === 'scenario' ? 'active' : ''}`}
                onClick={() => setReviewFilter('scenario')}
              >
                只看情景判断
              </button>
              <button
                type="button"
                className={`pill-btn ${reviewFilter === 'test5' ? 'active' : ''}`}
                onClick={() => setReviewFilter('test5')}
              >
                揭晓 5 道测试题
              </button>
              </div>
            </div>
          </div>

          <div className="review-list">
            {reviewItems.map(({ slot, idx, chosen, isCorrect }) => {
              const q = slot.question;
              return (
                <article key={q.id + idx} className={`review-card ${isCorrect ? 'ok' : 'err'}`}>
                  <div className="review-card-head">
                    <div className="q-tags">
                      <span className="q-num">第 {idx + 1} 题</span>
                      <span className="q-domain-tag">{q.domain}</span>
                      {slot.isTestQuestion && (
                        <span className="test-q-badge">Testfråga 测试题（不计入 65 分）</span>
                      )}
                      {q.isScenarioJudgment && (
                        <span className="q-scenario-tag">情景判断</span>
                      )}
                    </div>
                    <span className={`status-badge ${isCorrect ? 'ok' : 'err'}`}>
                      {isCorrect ? (
                        <>
                          <CheckCircle2 size={15} /> 正确
                        </>
                      ) : (
                        <>
                          <XCircle size={15} /> 错误
                        </>
                      )}
                    </span>
                  </div>

                  {q.visualId && <ScenarioDiagramSvg visualId={q.visualId} />}
                  <p className="review-prompt">{renderBilingualPrompt(q, langMode)}</p>

                  <div className="review-options">
                    {q.options.map((_, optIdx) => {
                      const isRight = optIdx === q.correctIndex;
                      const isPicked = optIdx === chosen;
                      return (
                        <div
                          key={optIdx}
                          className={`review-opt ${isRight ? 'right' : ''} ${
                            isPicked && !isRight ? 'wrong' : ''
                          }`}
                        >
                          <strong>{OPTION_LABELS[optIdx]}.</strong>{' '}
                          <span className="review-opt-text">
                            {renderBilingualOption(q, optIdx, langMode)}
                          </span>
                          {isRight && <span className="opt-tag right">正确答案</span>}
                          {isPicked && !isRight && <span className="opt-tag wrong">你的选择</span>}
                        </div>
                      );
                    })}
                  </div>

                  <div className="explanation-box">
                    <p className="exp-heading">
                      <strong>{langMode === 'en' ? 'Explanation:' : '题目解析：'}</strong>
                    </p>
                    {renderBilingualExplanation(q, langMode)}
                    <p className="official-rule-line">依据：{q.officialRule}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  // ==================== PRACTICE MODE (INSTANT FEEDBACK) ====================
  const currentPracticeQ = practiceList[practiceIdx];
  if (!currentPracticeQ) {
    return (
      <div className="page-container">
        <div className="empty-state-card">
          <p>该分类暂无题目。</p>
          <button type="button" className="btn-primary" onClick={() => setMode('lobby')}>
            返回大厅
          </button>
        </div>
      </div>
    );
  }

  const handleSelectPracticeOption = (optIdx: number) => {
    if (practiceSelected !== null) return;
    setPracticeSelected(optIdx);
    onMarkPracticed(currentPracticeQ.id);
    const isCorrect = optIdx === currentPracticeQ.correctIndex;
    setPracticeStats((prev) => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
    if (!isCorrect) {
      onRecordWrong(currentPracticeQ.id, optIdx);
    }
  };

  return (
    <div className="page-container exam-shell">
      <div className="exam-topbar">
        <div className="exam-topbar-left">
          <span className="exam-progress-pill">
            专项练习 {practiceIdx + 1} / {practiceList.length}
          </span>
          <span className="answered-pill">
            本轮正确 {practiceStats.correct}/{practiceStats.total}
          </span>
        </div>
        <div className="exam-topbar-right">
          <LangModeSwitcher mode={langMode} onChange={setLangMode} compact />
          <button type="button" className="btn-ghost-sm" onClick={() => setMode('lobby')}>
            切换专题 / 返回大厅
          </button>
        </div>
      </div>

      <div className="question-card">
        <div className="q-meta-bar">
          <div className="q-tags">
            <span className="q-domain-tag">{currentPracticeQ.domain}</span>
            {currentPracticeQ.isScenarioJudgment && (
              <span className="q-scenario-tag">
                <Compass size={12} /> 情景判断
              </span>
            )}
            {practiceFilter === 'scenario' && <span className="q-sub-tag">情景专项训练</span>}
          </div>
        </div>

        {currentPracticeQ.visualId && <ScenarioDiagramSvg visualId={currentPracticeQ.visualId} />}

        <h2 className="q-prompt">{renderBilingualPrompt(currentPracticeQ, langMode)}</h2>
        {currentPracticeQ.swedishHint && <p className="q-sv-hint">{currentPracticeQ.swedishHint}</p>}

        <div className="options-list">
          {currentPracticeQ.options.map((_, optIdx) => {
            const revealed = practiceSelected !== null;
            const isRight = optIdx === currentPracticeQ.correctIndex;
            const isPicked = optIdx === practiceSelected;
            let cls = 'option-btn';
            if (revealed) {
              if (isRight) cls += ' correct';
              else if (isPicked) cls += ' wrong';
            }
            return (
              <button
                key={optIdx}
                type="button"
                className={cls}
                disabled={revealed}
                onClick={() => handleSelectPracticeOption(optIdx)}
              >
                <span className="option-letter">{OPTION_LABELS[optIdx]}</span>
                <span className="option-text">
                  {renderBilingualOption(currentPracticeQ, optIdx, langMode)}
                </span>
              </button>
            );
          })}
        </div>

        {practiceSelected !== null && (
          <div className={`explanation-box instant ${practiceSelected === currentPracticeQ.correctIndex ? 'ok' : 'err'}`}>
            <p className="instant-verdict">
              {practiceSelected === currentPracticeQ.correctIndex ? (
                <>
                  <CheckCircle2 size={17} /> 回答正确！
                </>
              ) : (
                <>
                  <XCircle size={17} /> 回答有误 — 已自动收入错题本，正确答案是{' '}
                  {OPTION_LABELS[currentPracticeQ.correctIndex]}
                </>
              )}
            </p>
            {renderBilingualExplanation(currentPracticeQ, langMode)}
            <p className="official-rule-line">官方依据：{currentPracticeQ.officialRule}</p>
          </div>
        )}

        <div className="q-footer-nav">
          <button
            type="button"
            className="btn-secondary"
            disabled={practiceIdx === 0}
            onClick={() => {
              setPracticeIdx((i) => Math.max(0, i - 1));
              setPracticeSelected(null);
            }}
          >
            <ChevronLeft size={16} /> 上一题
          </button>
          {practiceIdx < practiceList.length - 1 ? (
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                setPracticeIdx((i) => i + 1);
                setPracticeSelected(null);
              }}
            >
              下一题 <ChevronRight size={16} />
            </button>
          ) : (
            <button type="button" className="btn-primary" onClick={() => startPractice(practiceFilter)}>
              <RotateCcw size={16} /> 重新打乱本专题
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
