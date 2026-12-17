import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Search,
  Sparkles,
  Car,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_ITEMS } from '../data/knowledge';
import { ROAD_SIGNS, SIGN_CATEGORIES } from '../data/signs';
import { KnowledgeCategoryId, SignCategory, UserProgress } from '../types';
import { SwedishSignSvg } from './SwedishSignSvg';

interface KnowledgeViewProps {
  progress: UserProgress;
  onToggleMastered: (id: string) => void;
  onToggleBookmark: (id: string) => void;
  onStartCategoryPractice: (category: KnowledgeCategoryId) => void;
}

export const KnowledgeView: React.FC<KnowledgeViewProps> = ({
  progress,
  onToggleMastered,
  onToggleBookmark,
  onStartCategoryPractice,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | KnowledgeCategoryId>('all');
  const [selectedSignCategory, setSelectedSignCategory] = useState<'all' | SignCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'unmastered' | 'bookmarked' | 'highFreq'>('all');

  const masteredSet = useMemo(() => new Set(progress.masteredKnowledgeIds), [progress.masteredKnowledgeIds]);
  const bookmarkSet = useMemo(() => new Set(progress.bookmarkedKnowledgeIds), [progress.bookmarkedKnowledgeIds]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return KNOWLEDGE_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
      if (filterMode === 'unmastered' && masteredSet.has(item.id)) return false;
      if (filterMode === 'bookmarked' && !bookmarkSet.has(item.id)) return false;
      if (filterMode === 'highFreq' && !item.highFrequency) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.swedishTerm.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.keyPoints.some((kp) => kp.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery, filterMode, masteredSet, bookmarkSet]);

  const filteredSigns = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ROAD_SIGNS.filter((sign) => {
      if (selectedSignCategory !== 'all' && sign.category !== selectedSignCategory) return false;
      if (!q) return true;
      return (
        sign.nameZh.toLowerCase().includes(q) ||
        sign.nameSv.toLowerCase().includes(q) ||
        sign.code.toLowerCase().includes(q) ||
        sign.ruleDesc.toLowerCase().includes(q)
      );
    });
  }, [selectedSignCategory, searchQuery]);

  const showSignsGallery = selectedCategory === 'vagmarken' || selectedCategory === 'all';

  return (
    <div className="page-container">
      {/* Header banner */}
      <section className="section-hero compact">
        <div>
          <div className="pill-badge">
            <Car size={14} />
            <span>Transportstyrelsen & Trafikverket 官方规则整理 · 专攻自动挡 B 照 (Villkor 78)</span>
          </div>
          <h1>知识点按类精学</h1>
          <p className="muted-text">
            共收录 <strong>{KNOWLEDGE_ITEMS.length}</strong> 个核心考点模块与{' '}
            <strong>{ROAD_SIGNS.length}</strong> 个瑞典高频路标，中瑞双语对照，支持标注掌握度与收藏。
          </p>
        </div>
        <div className="progress-summary-box">
          <div className="progress-numbers">
            <span className="big-num">{progress.masteredKnowledgeIds.length}</span>
            <span className="total-num">/ {KNOWLEDGE_ITEMS.length} 已掌握</span>
          </div>
          <div className="progress-bar-track">
            <div
              className="progress-bar-fill"
              style={{
                width: `${Math.round((progress.masteredKnowledgeIds.length / KNOWLEDGE_ITEMS.length) * 100)}%`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Category selector */}
      <section className="category-grid" aria-label="按类别选择知识点">
        <button
          type="button"
          className={`cat-card ${selectedCategory === 'all' ? 'active' : ''}`}
          onClick={() => setSelectedCategory('all')}
        >
          <div className="cat-card-top">
            <span className="cat-title">全部类别</span>
            <span className="cat-count">{KNOWLEDGE_ITEMS.length} 节</span>
          </div>
          <p className="cat-sub">完整 B 照自动挡知识体系总览</p>
        </button>

        {KNOWLEDGE_CATEGORIES.map((cat) => {
          const catItems = KNOWLEDGE_ITEMS.filter((i) => i.category === cat.id);
          const doneCount = catItems.filter((i) => masteredSet.has(i.id)).length;
          return (
            <button
              type="button"
              key={cat.id}
              className={`cat-card ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              <div className="cat-card-top">
                <span className="cat-title">{cat.name}</span>
                <span className="cat-count">
                  {doneCount}/{catItems.length}
                </span>
              </div>
              <p className="cat-sv">{cat.swedishName}</p>
              <span className="cat-weight">{cat.examWeight}</span>
            </button>
          );
        })}
      </section>

      {/* Search & quick filter */}
      <div className="toolbar-row">
        <div className="search-input-wrap">
          <Search size={16} />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索中文或瑞典语术语，如 Högerregeln, Villkor 78, 10米, 冬胎..."
          />
        </div>
        <div className="filter-pills">
          {[
            { id: 'all', label: '全部' },
            { id: 'highFreq', label: '高频必考' },
            { id: 'unmastered', label: '未掌握' },
            { id: 'bookmarked', label: '已收藏' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`pill-btn ${filterMode === f.id ? 'active' : ''}`}
              onClick={() => setFilterMode(f.id as typeof filterMode)}
            >
              {f.label}
            </button>
          ))}
        </div>
        {selectedCategory !== 'all' && (
          <button
            type="button"
            className="btn-primary-sm"
            onClick={() => onStartCategoryPractice(selectedCategory)}
          >
            去刷本类题 <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* Knowledge Cards */}
      <section className="knowledge-list">
        {filteredItems.length === 0 ? (
          <div className="empty-state-card">
            <p>当前筛选条件下没有匹配的知识点，请切换类别或清空搜索词。</p>
          </div>
        ) : (
          filteredItems.map((item) => {
            const isMastered = masteredSet.has(item.id);
            const isBookmarked = bookmarkSet.has(item.id);
            const catMeta = KNOWLEDGE_CATEGORIES.find((c) => c.id === item.category);
            return (
              <article key={item.id} className={`knowledge-card ${isMastered ? 'mastered' : ''}`}>
                <div className="kc-header">
                  <div className="kc-meta-row">
                    <span className="kc-cat-tag" style={{ borderColor: catMeta?.accentColor, color: catMeta?.accentColor }}>
                      {catMeta?.name}
                    </span>
                    {item.highFrequency && (
                      <span className="kc-hot-tag">
                        <Sparkles size={12} /> 高频考点
                      </span>
                    )}
                    <span className="kc-sv-tag">{item.swedishTerm}</span>
                  </div>
                  <div className="kc-actions">
                    <button
                      type="button"
                      className={`icon-toggle ${isBookmarked ? 'bookmarked' : ''}`}
                      onClick={() => onToggleBookmark(item.id)}
                      title="收藏考点"
                    >
                      <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
                      <span>{isBookmarked ? '已收藏' : '收藏'}</span>
                    </button>
                    <button
                      type="button"
                      className={`icon-toggle ${isMastered ? 'mastered-btn' : ''}`}
                      onClick={() => onToggleMastered(item.id)}
                      title="标为已掌握"
                    >
                      <CheckCircle2 size={16} />
                      <span>{isMastered ? '已掌握' : '标为掌握'}</span>
                    </button>
                  </div>
                </div>

                <h2 className="kc-title">{item.title}</h2>
                <p className="kc-summary">{item.summary}</p>

                <ul className="kc-points">
                  {item.keyPoints.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>

                {item.automatNote && (
                  <div className="kc-callout automat">
                    <Car size={16} />
                    <div>
                      <strong>自动挡 B 照贴士：</strong>
                      {item.automatNote}
                    </div>
                  </div>
                )}

                <div className="kc-callout exam-tip">
                  <AlertTriangle size={16} />
                  <div>
                    <strong>考场避坑：</strong>
                    {item.examTip}
                  </div>
                </div>

                <div className="kc-footer">
                  <span className="official-ref">
                    <ShieldCheck size={13} /> 官方依据：{item.officialRef}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </section>

      {/* Road signs visual explorer */}
      {showSignsGallery && (
        <section className="signs-section">
          <div className="signs-header">
            <div>
              <h2>瑞典交通标志矢量图鉴 (Vägmärken)</h2>
              <p className="muted-text">按 Transportstyrelsen 官方六大主类整理（含黄底红边冬季高辨识度标志）</p>
            </div>
          </div>

          <div className="filter-pills wrap">
            <button
              type="button"
              className={`pill-btn ${selectedSignCategory === 'all' ? 'active' : ''}`}
              onClick={() => setSelectedSignCategory('all')}
            >
              全部标志 ({ROAD_SIGNS.length})
            </button>
            {SIGN_CATEGORIES.map((sc) => (
              <button
                key={sc.id}
                type="button"
                className={`pill-btn ${selectedSignCategory === sc.id ? 'active' : ''}`}
                onClick={() => setSelectedSignCategory(sc.id)}
              >
                {sc.name}
              </button>
            ))}
          </div>

          <div className="signs-grid">
            {filteredSigns.map((sign) => (
              <div key={sign.id} className="sign-card">
                <div className="sign-svg-wrap">
                  <SwedishSignSvg signId={sign.id} size={74} />
                </div>
                <div className="sign-body">
                  <div className="sign-title-row">
                    <span className="sign-code">{sign.code}</span>
                    <h3>{sign.nameZh}</h3>
                  </div>
                  <p className="sign-sv">{sign.nameSv}</p>
                  <p className="sign-shape">{sign.shapeDesc}</p>
                  <p className="sign-rule">{sign.ruleDesc}</p>
                  {sign.examTrap && (
                    <p className="sign-trap">
                      <strong>考点提醒：</strong>
                      {sign.examTrap}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
