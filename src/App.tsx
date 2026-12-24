import { useEffect, useState } from 'react';
import {
  BookOpen,
  ClipboardCheck,
  BookmarkX,
  Home,
  Car,
  Sparkles,
  CheckCircle2,
  Award,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_ITEMS } from './data/knowledge';
import { ALL_QUESTIONS } from './data/questions';
import { KnowledgeView } from './components/KnowledgeView';
import { ExamView } from './components/ExamView';
import { WrongBookView } from './components/WrongBookView';
import { ExamHistoryRecord, KnowledgeCategoryId, UserProgress } from './types';
import {
  appendExamHistory,
  loadProgress,
  markWrongResolved,
  recordWrongAnswer,
  removeWrongRecord,
  saveProgress,
} from './utils/storage';

type Tab = 'home' | 'knowledge' | 'exam' | 'wrongbook';

export function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [practiceTrigger, setPracticeTrigger] = useState<'all' | 'scenario' | KnowledgeCategoryId | undefined>(undefined);
  const [examViewKey, setExamViewKey] = useState(0);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const activeWrongCount = Object.values(progress.wrongQuestions).filter((w) => !w.resolved).length;
  const scenarioTotal = ALL_QUESTIONS.filter((q) => q.isScenarioJudgment).length;
  const bestScore =
    progress.examHistory.length > 0
      ? Math.max(...progress.examHistory.map((h) => h.scoredCorrect))
      : null;

  const handleToggleMastered = (id: string) => {
    setProgress((prev) => {
      const exists = prev.masteredKnowledgeIds.includes(id);
      return {
        ...prev,
        masteredKnowledgeIds: exists
          ? prev.masteredKnowledgeIds.filter((x) => x !== id)
          : [...prev.masteredKnowledgeIds, id],
      };
    });
  };

  const handleToggleBookmark = (id: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedKnowledgeIds.includes(id);
      return {
        ...prev,
        bookmarkedKnowledgeIds: exists
          ? prev.bookmarkedKnowledgeIds.filter((x) => x !== id)
          : [...prev.bookmarkedKnowledgeIds, id],
      };
    });
  };

  const handleRecordWrong = (questionId: string, selectedIndex: number) => {
    setProgress((prev) => recordWrongAnswer(prev, questionId, selectedIndex));
  };

  const handleMarkPracticed = (questionId: string) => {
    setProgress((prev) => {
      if (prev.practicedQuestionIds.includes(questionId)) return prev;
      return { ...prev, practicedQuestionIds: [...prev.practicedQuestionIds, questionId] };
    });
  };

  const handleSaveExamResult = (record: ExamHistoryRecord) => {
    setProgress((prev) => appendExamHistory(prev, record));
  };

  const jumpToPractice = (filter: 'all' | 'scenario' | KnowledgeCategoryId) => {
    setPracticeTrigger(filter);
    setExamViewKey((k) => k + 1);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openExamLobby = () => {
    setPracticeTrigger(undefined);
    setExamViewKey((k) => k + 1);
    setActiveTab('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app-shell">
      {/* Desktop & Mobile Top Navigation */}
      <header className="top-nav">
        <div className="top-nav-inner">
          <button type="button" className="brand-btn" onClick={() => setActiveTab('home')}>
            <span className="brand-flag" aria-hidden="true">
              <span className="flag-v" />
              <span className="flag-h" />
              <span className="flag-b">B</span>
            </span>
            <span className="brand-text">
              <strong>瑞典自动挡 B 照理论通</strong>
              <small>Körkort B Automat · Villkor 78</small>
            </span>
          </button>

          <nav className="desktop-nav" aria-label="主导航">
            <button
              type="button"
              className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <Home size={16} /> 首页概览
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'knowledge' ? 'active' : ''}`}
              onClick={() => setActiveTab('knowledge')}
            >
              <BookOpen size={16} /> 知识点学习
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'exam' ? 'active' : ''}`}
              onClick={openExamLobby}
            >
              <ClipboardCheck size={16} /> 模拟考 & 刷题
            </button>
            <button
              type="button"
              className={`nav-link ${activeTab === 'wrongbook' ? 'active' : ''}`}
              onClick={() => setActiveTab('wrongbook')}
            >
              <BookmarkX size={16} /> 错题本
              {activeWrongCount > 0 && <span className="badge-dot">{activeWrongCount}</span>}
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {activeTab === 'home' && (
          <div className="page-container">
            <section className="hero-banner">
              <div className="hero-text">
                <div className="pill-badge light">
                  <Car size={14} />
                  <span>专为瑞典自动挡 B 驾照 (Villkor 78) 打造 · 同步 2026 官方新规</span>
                </div>
                <h1>系统攻克瑞典 B 照理论考 (Kunskapsprov)</h1>
                <p>
                  基于瑞典交通局（Trafikverket）与运输署（Transportstyrelsen）官方条例编写。涵盖按类知识点精讲、瑞典全真 65+5 模拟考（52分及格）、真实道路「情景判断」与自动化错题追踪。
                </p>
                <div className="hero-cta-row">
                  <button type="button" className="btn-accent" onClick={openExamLobby}>
                    <ClipboardCheck size={18} /> 立即开始 65+5 全真模考
                  </button>
                  <button
                    type="button"
                    className="btn-hero-outline"
                    onClick={() => setActiveTab('knowledge')}
                  >
                    <BookOpen size={18} /> 按类别学习知识点
                  </button>
                  <button
                    type="button"
                    className="btn-hero-outline"
                    onClick={() => jumpToPractice('scenario')}
                  >
                    <Sparkles size={18} /> 情景判断专练 ({scenarioTotal}题)
                  </button>
                </div>
              </div>

              <div className="hero-stats-panel">
                <div className="stat-box">
                  <span className="stat-val">
                    {progress.masteredKnowledgeIds.length}/{KNOWLEDGE_ITEMS.length}
                  </span>
                  <span className="stat-lbl">知识点已掌握</span>
                </div>
                <div className="stat-box">
                  <span className="stat-val">
                    {progress.practicedQuestionIds.length}/{ALL_QUESTIONS.length}
                  </span>
                  <span className="stat-lbl">题库已刷题数</span>
                </div>
                <div className="stat-box">
                  <span className="stat-val">{activeWrongCount}</span>
                  <span className="stat-lbl">待攻克错题</span>
                </div>
                <div className="stat-box">
                  <span className="stat-val">{bestScore !== null ? `${bestScore}/65` : '--'}</span>
                  <span className="stat-lbl">模考最高计分</span>
                </div>
              </div>
            </section>

            {/* Key Exam Info Strip */}
            <section className="official-facts-grid">
              <div className="fact-card">
                <Award size={20} className="fact-icon" />
                <div>
                  <h3>65 + 5 官方评分结构</h3>
                  <p>共 70 题限时 50 分钟：65 道计分题中答对 <strong>52 分</strong> 及格，另含 5 道随机混入的不计分官方测试题。</p>
                </div>
              </div>
              <div className="fact-card">
                <Car size={20} className="fact-icon" />
                <div>
                  <h3>自动挡 B 照 (Villkor 78)</h3>
                  <p>涵盖自动挡燃油车、混动及纯电车（≤3500 kg）。日后想开手动挡仅需补考路考，<strong>无需重考理论</strong>。</p>
                </div>
              </div>
              <div className="fact-card">
                <CheckCircle2 size={20} className="fact-icon" />
                <div>
                  <h3>2026 最新考证政策</h3>
                  <p>2026 年 8 月 19 日起理论成绩有效期延至 <strong>1 年</strong>；8 月 1 日起取消私人陪练强制课（教练仍须审批）。</p>
                </div>
              </div>
              <div className="fact-card">
                <ShieldAlert size={20} className="fact-icon" />
                <div>
                  <h3>必考红线数字速记</h3>
                  <p>酒驾 <strong>0.2‰</strong> · 实习期 <strong>2年</strong> · 路口/斑马线前禁停 <strong>10m</strong> · 冬胎 <strong>12/1–3/31 (≥3mm)</strong>。</p>
                </div>
              </div>
            </section>

            {/* Category Quick Launch */}
            <section className="home-categories">
              <div className="section-title-row">
                <h2>六大知识模块快速直达</h2>
                <button type="button" className="text-link-btn" onClick={() => setActiveTab('knowledge')}>
                  进入完整知识库 <ArrowRight size={15} />
                </button>
              </div>
              <div className="home-cat-grid">
                {KNOWLEDGE_CATEGORIES.map((cat) => (
                  <div key={cat.id} className="home-cat-card">
                    <div className="home-cat-head">
                      <h3>{cat.name}</h3>
                      <span className="weight-pill">{cat.examWeight}</span>
                    </div>
                    <p>{cat.description}</p>
                    <div className="home-cat-actions">
                      <button
                        type="button"
                        className="btn-ghost-sm"
                        onClick={() => setActiveTab('knowledge')}
                      >
                        学知识点
                      </button>
                      <button
                        type="button"
                        className="btn-primary-sm"
                        onClick={() => jumpToPractice(cat.id)}
                      >
                        刷本类题
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'knowledge' && (
          <KnowledgeView
            progress={progress}
            onToggleMastered={handleToggleMastered}
            onToggleBookmark={handleToggleBookmark}
            onStartCategoryPractice={(cat) => jumpToPractice(cat)}
          />
        )}

        {activeTab === 'exam' && (
          <ExamView
            key={examViewKey}
            initialPracticeFilter={practiceTrigger}
            practicedQuestionIds={progress.practicedQuestionIds}
            onRecordWrong={handleRecordWrong}
            onMarkPracticed={handleMarkPracticed}
            onSaveExamResult={handleSaveExamResult}
          />
        )}

        {activeTab === 'wrongbook' && (
          <WrongBookView
            progress={progress}
            onMarkResolved={(qid, res) =>
              setProgress((prev) => markWrongResolved(prev, qid, res))
            }
            onRemoveWrong={(qid) => setProgress((prev) => removeWrongRecord(prev, qid))}
            onClearAllWrong={() => setProgress((prev) => ({ ...prev, wrongQuestions: {} }))}
            onImportProgress={(next) => setProgress(next)}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          学习内容整理自瑞典 Transportstyrelsen 与 Trafikverket 公开官方交通法规 · 仅针对 B 类自动挡乘用车（Villkor 78）备考学习使用。
        </p>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bottom-nav" aria-label="手机端底部导航">
        <button
          type="button"
          className={`mb-nav-btn ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <Home size={20} />
          <span>概览</span>
        </button>
        <button
          type="button"
          className={`mb-nav-btn ${activeTab === 'knowledge' ? 'active' : ''}`}
          onClick={() => setActiveTab('knowledge')}
        >
          <BookOpen size={20} />
          <span>知识点</span>
        </button>
        <button
          type="button"
          className={`mb-nav-btn ${activeTab === 'exam' ? 'active' : ''}`}
          onClick={openExamLobby}
        >
          <ClipboardCheck size={20} />
          <span>模拟刷题</span>
        </button>
        <button
          type="button"
          className={`mb-nav-btn ${activeTab === 'wrongbook' ? 'active' : ''}`}
          onClick={() => setActiveTab('wrongbook')}
        >
          <BookmarkX size={20} />
          <span>错题本{activeWrongCount > 0 ? `(${activeWrongCount})` : ''}</span>
        </button>
      </nav>
    </div>
  );
}

export default App;
