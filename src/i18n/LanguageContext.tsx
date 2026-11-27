import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '../config/clinic';
import { content, type Content } from './content';

const STORAGE_KEY = 'dyc-lang';

interface LanguageValue {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  t: Content;
  setLang: (lang: Lang) => void;
  toggle: () => void;
}

const LanguageContext = createContext<LanguageValue | null>(null);

/** Reads ?lang= first, then the remembered choice. Safe on the server. */
export function detectLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'ar' || stored === 'en') return stored;
  } catch {
    /* storage can be unavailable (private mode); fall through */
  }
  return 'en';
}

function applyToDocument(lang: Lang, t: Content) {
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.meta.title;
  document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);
  document.querySelector('meta[property="og:locale"]')?.setAttribute('content', lang === 'ar' ? 'ar_QA' : 'en_QA');
}

export function LanguageProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);
  const t = content[lang];

  useEffect(() => {
    applyToDocument(lang, t);
    document.documentElement.classList.remove('lang-pending');
  }, [lang, t]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const url = new URL(window.location.href);
      if (next === 'en') url.searchParams.delete('lang');
      else url.searchParams.set('lang', next);
      window.history.replaceState(null, '', url.toString());
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({ lang, dir: lang === 'ar' ? 'rtl' : 'ltr', t, setLang, toggle: () => setLang(lang === 'ar' ? 'en' : 'ar') }),
    [lang, t, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
