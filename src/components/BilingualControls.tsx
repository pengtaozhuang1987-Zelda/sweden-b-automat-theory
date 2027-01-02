import React, { useEffect, useState } from 'react';
import { Question, QuestionLangMode } from '../types';

const LANG_STORAGE_KEY = 'sweden_b_lang_mode_v1';
const LANG_EVENT_NAME = 'sweden-b-lang-change';

function readStoredLangMode(): QuestionLangMode {
  try {
    const raw = localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'bilingual' || raw === 'en' || raw === 'zh') {
      return raw;
    }
  } catch {
    // ignore storage errors
  }
  return 'bilingual';
}

export function useQuestionLangMode(): [QuestionLangMode, (mode: QuestionLangMode) => void] {
  const [langMode, setLangModeState] = useState<QuestionLangMode>(() => readStoredLangMode());

  useEffect(() => {
    const onCustomChange = (ev: Event) => {
      const next = (ev as CustomEvent<QuestionLangMode>).detail;
      if (next === 'bilingual' || next === 'en' || next === 'zh') {
        setLangModeState(next);
      }
    };
    const onStorage = (ev: StorageEvent) => {
      if (ev.key === LANG_STORAGE_KEY) {
        setLangModeState(readStoredLangMode());
      }
    };
    window.addEventListener(LANG_EVENT_NAME, onCustomChange);
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener(LANG_EVENT_NAME, onCustomChange);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const setLangMode = (mode: QuestionLangMode) => {
    setLangModeState(mode);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, mode);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent<QuestionLangMode>(LANG_EVENT_NAME, { detail: mode }));
  };

  return [langMode, setLangMode];
}

interface LangModeSwitcherProps {
  mode: QuestionLangMode;
  onChange: (mode: QuestionLangMode) => void;
  compact?: boolean;
}

const LANG_OPTIONS: Array<{ value: QuestionLangMode; label: string; shortLabel: string }> = [
  { value: 'bilingual', label: '中英双语', shortLabel: '双语' },
  { value: 'en', label: 'English', shortLabel: 'EN' },
  { value: 'zh', label: '仅中文', shortLabel: '中文' },
];

export const LangModeSwitcher: React.FC<LangModeSwitcherProps> = ({
  mode,
  onChange,
  compact = false,
}) => (
  <div
    className={`lang-switcher ${compact ? 'lang-switcher-compact' : ''}`}
    role="group"
    aria-label="题库语言显示模式 Language mode"
  >
    {LANG_OPTIONS.map((opt) => (
      <button
        key={opt.value}
        type="button"
        className={`lang-pill ${mode === opt.value ? 'active' : ''}`}
        onClick={() => onChange(opt.value)}
        aria-pressed={mode === opt.value}
      >
        {compact ? opt.shortLabel : opt.label}
      </button>
    ))}
  </div>
);

export function renderBilingualPrompt(q: Question, mode: QuestionLangMode): React.ReactNode {
  const hasEn = Boolean(q.promptEn);
  if (mode === 'en' && hasEn) {
    return <span className="q-prompt-en-main">{q.promptEn}</span>;
  }
  if (mode === 'bilingual' && hasEn) {
    return (
      <>
        <span className="q-prompt-zh">{q.prompt}</span>
        <span className="q-prompt-en">{q.promptEn}</span>
      </>
    );
  }
  return <>{q.prompt}</>;
}

export function renderBilingualOption(
  q: Question,
  index: number,
  mode: QuestionLangMode,
): React.ReactNode {
  const zh = q.options[index];
  const en = q.optionsEn?.[index];
  if (mode === 'en' && en) {
    return <span className="opt-en-main">{en}</span>;
  }
  if (mode === 'bilingual' && en) {
    return (
      <span className="opt-bilingual">
        <span className="opt-zh">{zh}</span>
        <span className="opt-en">{en}</span>
      </span>
    );
  }
  return <>{zh}</>;
}

export function renderBilingualExplanation(q: Question, mode: QuestionLangMode): React.ReactNode {
  const hasEn = Boolean(q.explanationEn);
  if (mode === 'en' && hasEn) {
    return <p className="exp-en-main">{q.explanationEn}</p>;
  }
  if (mode === 'bilingual' && hasEn) {
    return (
      <>
        <p>{q.explanation}</p>
        <p className="exp-en">{q.explanationEn}</p>
      </>
    );
  }
  return <p>{q.explanation}</p>;
}
