import React, { useMemo, useState } from 'react';
import {
  BookOpenCheck,
  CheckCircle2,
  Trash2,
  RotateCcw,
  Download,
  Upload,
  History,
  AlertCircle,
  XCircle,
  Compass,
} from 'lucide-react';
import { QUESTION_BY_ID } from '../data/questions';
import { UserProgress } from '../types';
import { ScenarioDiagramSvg } from './ScenarioDiagramSvg';
import {
  LangModeSwitcher,
  renderBilingualExplanation,
  renderBilingualOption,
  renderBilingualPrompt,
  useQuestionLangMode,
} from './BilingualControls';

interface WrongBookViewProps {
  progress: UserProgress;
  onMarkResolved: (questionId: string, resolved: boolean) => void;
  onRemoveWrong: (questionId: string) => void;
  onClearAllWrong: () => void;
  onImportProgress: (next: UserProgress) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export const WrongBookView: React.FC<WrongBookViewProps> = ({
  progress,
  onMarkResolved,
  onRemoveWrong,
  onClearAllWrong,
  onImportProgress,
}) => {
  const [filter, setFilter] = useState<'active' | 'resolved' | 'scenario' | 'all'>('active');
  const [langMode, setLangMode] = useQuestionLangMode();
  const [retryMode, setRetryMode] = useState(false);
  const [retryIdx, setRetryIdx] = useState(0);
  const [retrySelected, setRetrySelected] = useState<number | null>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);

  const allRecords = useMemo(() => {
    return Object.values(progress.wrongQuestions)
      .map((rec) => ({ rec, question: QUESTION_BY_ID[rec.questionId] }))
      .filter((item) => Boolean(item.question))
      .sort((a, b) => b.rec.lastWrongAt.localeCompare(a.rec.lastWrongAt));
  }, [progress.wrongQuestions]);

  const activeRecords = useMemo(() => allRecords.filter((r) => !r.rec.resolved), [allRecords]);
  const resolvedRecords = useMemo(() => allRecords.filter((r) => r.rec.resolved), [allRecords]);

  const visibleRecords = useMemo(() => {
    if (filter === 'active') return activeRecords;
    if (filter === 'resolved') return resolvedRecords;
    if (filter === 'scenario') return allRecords.filter((r) => r.question.isScenarioJudgment);
    return allRecords;
  }, [filter, activeRecords, resolvedRecords, allRecords]);

  const bestScore = useMemo(() => {
    if (progress.examHistory.length === 0) return null;
    return Math.max(...progress.examHistory.map((h) => h.scoredCorrect));
  }, [progress.examHistory]);

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(progress, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sweden-b-automat-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImportFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserProgress;
        if (parsed && typeof parsed === 'object' && Array.isArray(parsed.masteredKnowledgeIds)) {
          onImportProgress(parsed);
          setImportMsg('学习进度与错题记录导入成功！');
        } else {
          setImportMsg('文件格式不正确，请选择导出的 JSON 备份文件。');
        }
      } catch {
        setImportMsg('读取 JSON 失败，请检查文件是否完整。');
      }
    };
    reader.readAsText(file);
  }

  // ==================== RETRY QUIZ MODE ====================
  if (retryMode && activeRecords.length > 0) {
    const current = activeRecords[Math.min(retryIdx, activeRecords.length - 1)];
    const q = current.question;
    return (
      <div className="page-container exam-shell">
        <div className="exam-topbar">
          <div className="exam-topbar-left">
            <span className="exam-progress-pill">
              错题重刷 {Math.min(retryIdx + 1, activeRecords.length)} / {activeRecords.length}
            </span>
            <span className="answered-pill">历史错 {current.rec.wrongCount} 次</span>
          </div>
          <div className="exam-topbar-right">
            <LangModeSwitcher mode={langMode} onChange={setLangMode} compact />
            <button type="button" className="btn-ghost-sm" onClick={() => setRetryMode(false)}>
              返回错题列表
            </button>
          </div>
        </div>

        <div className="question-card">
          <div className="q-meta-bar">
            <div className="q-tags">
              <span className="q-domain-tag">{q.domain}</span>
              {q.isScenarioJudgment && (
                <span className="q-scenario-tag">
                  <Compass size={12} /> 情景判断
                </span>
              )}
            </div>
          </div>

          {q.visualId && <ScenarioDiagramSvg visualId={q.visualId} />}
          <h2 className="q-prompt">{renderBilingualPrompt(q, langMode)}</h2>

          <div className="options-list">
            {q.options.map((_, idx) => {
              const revealed = retrySelected !== null;
              const isRight = idx === q.correctIndex;
              const isPicked = idx === retrySelected;
              let cls = 'option-btn';
              if (revealed) {
                if (isRight) cls += ' correct';
                else if (isPicked) cls += ' wrong';
              }
              return (
                <button
                  key={idx}
                  type="button"
                  className={cls}
                  disabled={revealed}
                  onClick={() => setRetrySelected(idx)}
                >
                  <span className="option-letter">{OPTION_LABELS[idx]}</span>
                  <span className="option-text">{renderBilingualOption(q, idx, langMode)}</span>
                </button>
              );
            })}
          </div>

          {retrySelected !== null && (
            <div className={`explanation-box instant ${retrySelected === q.correctIndex ? 'ok' : 'err'}`}>
              <p className="instant-verdict">
                {retrySelected === q.correctIndex ? (
                  <>
                    <CheckCircle2 size={17} /> 这道错题已答对！是否立即标为「已掌握」？
                  </>
                ) : (
                  <>
                    <XCircle size={17} /> 还是选错了，正确答案是 {OPTION_LABELS[q.correctIndex]}
                  </>
                )}
              </p>
              {renderBilingualExplanation(q, langMode)}
              <p className="official-rule-line">依据：{q.officialRule}</p>
              <div className="retry-action-row">
                {retrySelected === q.correctIndex && (
                  <button
                    type="button"
                    className="btn-primary-sm"
                    onClick={() => {
                      onMarkResolved(q.id, true);
                      setRetrySelected(null);
                      if (activeRecords.length <= 1) setRetryMode(false);
                      else setRetryIdx((i) => (i >= activeRecords.length - 1 ? 0 : i));
                    }}
                  >
                    标为已掌握并移至下一题
                  </button>
                )}
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => {
                    setRetrySelected(null);
                    setRetryIdx((i) => (i + 1 >= activeRecords.length ? 0 : i + 1));
                  }}
                >
                  下一道错题
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <section className="section-hero compact">
        <div>
          <div className="pill-badge">
            <BookOpenCheck size={14} />
            <span>本地自动持久化记录 · 电脑/手机可通过 JSON 备份同步</span>
          </div>
          <h1>错题解析与模考记录</h1>
          <p className="muted-text">
            所有模拟考与专项练习答错的题目都会自动收录，展示你当时误选的答案、错误次数和官方解析。
          </p>
        </div>
        <div className="stats-mini-grid">
          <div className="mini-stat">
            <span className="mini-val danger">{activeRecords.length}</span>
            <span className="mini-lbl">待攻克错题</span>
          </div>
          <div className="mini-stat">
            <span className="mini-val success">{resolvedRecords.length}</span>
            <span className="mini-lbl">已攻克错题</span>
          </div>
          <div className="mini-stat">
            <span className="mini-val">{progress.examHistory.length}</span>
            <span className="mini-lbl">模考总次数</span>
          </div>
          <div className="mini-stat">
            <span className="mini-val">{bestScore !== null ? `${bestScore}/65` : '--'}</span>
            <span className="mini-lbl">模考最高分</span>
          </div>
        </div>
      </section>

      {/* Action bar */}
      <div className="toolbar-row">
        <div className="filter-pills">
          <button
            type="button"
            className={`pill-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => setFilter('active')}
          >
            待攻克 ({activeRecords.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'scenario' ? 'active' : ''}`}
            onClick={() => setFilter('scenario')}
          >
            情景判断错题
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'resolved' ? 'active' : ''}`}
            onClick={() => setFilter('resolved')}
          >
            已攻克 ({resolvedRecords.length})
          </button>
          <button
            type="button"
            className={`pill-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => setFilter('all')}
          >
            全部 ({allRecords.length})
          </button>
        </div>

        <div className="backup-actions">
          <LangModeSwitcher mode={langMode} onChange={setLangMode} compact />
          {activeRecords.length > 0 && (
            <button
              type="button"
              className="btn-primary-sm"
              onClick={() => {
                setRetryIdx(0);
                setRetrySelected(null);
                setRetryMode(true);
              }}
            >
              <RotateCcw size={14} /> 重刷待攻克错题 ({activeRecords.length})
            </button>
          )}
          <button type="button" className="btn-ghost-sm" onClick={handleExportJson}>
            <Download size={14} /> 导出进度
          </button>
          <label className="btn-ghost-sm file-upload-btn">
            <Upload size={14} /> 导入进度
            <input type="file" accept="application/json" onChange={handleImportFile} hidden />
          </label>
          {allRecords.length > 0 && (
            <button
              type="button"
              className="btn-ghost-sm danger-text"
              onClick={() => {
                if (window.confirm('确定清空全部错题记录吗？')) onClearAllWrong();
              }}
            >
              <Trash2 size={14} /> 清空
            </button>
          )}
        </div>
      </div>

      {importMsg && <div className="toast-banner">{importMsg}</div>}

      {/* Wrong question list */}
      <section className="review-list">
        {visibleRecords.length === 0 ? (
          <div className="empty-state-card">
            <AlertCircle size={28} />
            <p>
              {allRecords.length === 0
                ? '目前错题本还是空的！去参加一次模拟考或“情景判断专练”，系统会自动帮你沉淀错题。'
                : '当前筛选下没有错题记录。'}
            </p>
          </div>
        ) : (
          visibleRecords.map(({ rec, question }) => (
            <article key={question.id} className={`review-card ${rec.resolved ? 'ok' : 'err'}`}>
              <div className="review-card-head">
                <div className="q-tags">
                  <span className="q-domain-tag">{question.domain}</span>
                  {question.isScenarioJudgment && <span className="q-scenario-tag">情景判断</span>}
                  <span className="wrong-count-pill">累计错 {rec.wrongCount} 次</span>
                  <span className="date-pill">最近：{rec.lastWrongAt.slice(0, 10)}</span>
                </div>
                <div className="kc-actions">
                  <button
                    type="button"
                    className={`icon-toggle ${rec.resolved ? 'mastered-btn' : ''}`}
                    onClick={() => onMarkResolved(question.id, !rec.resolved)}
                  >
                    <CheckCircle2 size={15} />
                    <span>{rec.resolved ? '已攻克' : '标为已攻克'}</span>
                  </button>
                  <button
                    type="button"
                    className="icon-toggle"
                    onClick={() => onRemoveWrong(question.id)}
                    title="移除该错题"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              {question.visualId && <ScenarioDiagramSvg visualId={question.visualId} />}
              <p className="review-prompt">{renderBilingualPrompt(question, langMode)}</p>

              <div className="review-options">
                {question.options.map((_, idx) => {
                  const isRight = idx === question.correctIndex;
                  const isLastWrong = idx === rec.lastSelectedIndex;
                  return (
                    <div
                      key={idx}
                      className={`review-opt ${isRight ? 'right' : ''} ${
                        isLastWrong && !isRight ? 'wrong' : ''
                      }`}
                    >
                      <strong>{OPTION_LABELS[idx]}.</strong>{' '}
                      <span className="review-opt-text">
                        {renderBilingualOption(question, idx, langMode)}
                      </span>
                      {isRight && <span className="opt-tag right">正确答案</span>}
                      {isLastWrong && !isRight && <span className="opt-tag wrong">上次误选</span>}
                    </div>
                  );
                })}
              </div>

              <div className="explanation-box">
                <p className="exp-heading">
                  <strong>{langMode === 'en' ? 'Explanation:' : '错题解析：'}</strong>
                </p>
                {renderBilingualExplanation(question, langMode)}
                <p className="official-rule-line">官方依据：{question.officialRule}</p>
              </div>
            </article>
          ))
        )}
      </section>

      {/* Exam History */}
      <section className="history-section">
        <div className="history-head">
          <History size={18} />
          <h2>历史 65+5 模拟考试成绩单</h2>
        </div>
        {progress.examHistory.length === 0 ? (
          <p className="muted-text">尚无交卷记录，完成一次 70 题全真模拟考后将在此显示历次曲线与成绩。</p>
        ) : (
          <div className="history-table-wrap">
            <table className="history-table">
              <thead>
                <tr>
                  <th>考试时间</th>
                  <th>计分题得分</th>
                  <th>测试题(5题)</th>
                  <th>情景判断</th>
                  <th>用时</th>
                  <th>判定</th>
                </tr>
              </thead>
              <tbody>
                {progress.examHistory.map((h) => (
                  <tr key={h.id}>
                    <td>{new Date(h.date).toLocaleString('zh-CN', { month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' })}</td>
                    <td>
                      <strong>{h.scoredCorrect}</strong> / 65
                    </td>
                    <td>{h.testCorrect} / 5</td>
                    <td>
                      {h.scenarioCorrect} / {h.scenarioTotal}
                    </td>
                    <td>
                      {h.durationSeconds > 0
                        ? `${Math.floor(h.durationSeconds / 60)}分${h.durationSeconds % 60}秒`
                        : '不限时'}
                    </td>
                    <td>
                      <span className={`verdict-chip ${h.passed ? 'ok' : 'err'}`}>
                        {h.passed ? 'GODKÄND 及格' : 'UNDERKÄND 未过'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
