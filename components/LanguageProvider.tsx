'use client';

import {
  createContext,
  useContext,
  useSyncExternalStore,
  useCallback,
  type ReactNode,
} from 'react';
import { Globe } from 'lucide-react';
import {
  TRANSLATIONS,
  LANGUAGE_OPTIONS,
  type Language,
  type TranslationSchema,
} from '@/lib/translations';

const STORAGE_KEY = 'jadhav-arts-lang';
const LANG_EVENT = 'jadhav-lang-change';

let currentLang: Language = 'en';
let initializedFromStorage = false;

function readStoredLang(): Language {
  if (typeof window === 'undefined') return 'en';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === 'en' || saved === 'hi' || saved === 'mr') {
    return saved;
  }
  return 'en';
}

function subscribe(callback: () => void) {
  if (!initializedFromStorage && typeof window !== 'undefined') {
    initializedFromStorage = true;
    const stored = readStoredLang();
    if (stored !== currentLang) {
      queueMicrotask(() => {
        currentLang = stored;
        document.documentElement.lang = stored;
        window.dispatchEvent(new Event(LANG_EVENT));
      });
    }
  }

  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      currentLang = readStoredLang();
      document.documentElement.lang = currentLang;
      callback();
    }
  };

  window.addEventListener(LANG_EVENT, callback);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(LANG_EVENT, callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): Language {
  return currentLang;
}

function getServerSnapshot(): Language {
  return 'en';
}

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((next: Language) => {
    currentLang = next;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
      window.dispatchEvent(new Event(LANG_EVENT));
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}

export function LanguageSwitcher({
  variant = 'dark',
}: {
  variant?: 'dark' | 'light';
}) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      className={`inline-flex items-center gap-1 p-1 rounded-xl border ${
        variant === 'dark'
          ? 'bg-[#14161C] border-[#D4B475]/30'
          : 'bg-[#181A20] border-[#D4B475]/35'
      }`}
      role="group"
      aria-label={t.nav.languageLabel}
    >
      <Globe
        className="w-3.5 h-3.5 ml-2 mr-1 shrink-0 text-[#D4B475]"
        aria-hidden="true"
      />
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = lang === option.id;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setLang(option.id)}
            aria-pressed={isActive}
            className={`px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F97316] ${
              isActive
                ? 'bg-[#D4B475] text-[#0A0B0F] font-semibold shadow-sm'
                : 'text-[#C9C4BA] hover:text-[#F6F0E6]'
            }`}
          >
            {option.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
