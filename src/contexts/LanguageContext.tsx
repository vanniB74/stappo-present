import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type AppLanguage = 'it' | 'en' | 'fr' | 'de';

export interface LanguageOption {
  code: AppLanguage;
  shortLabel: string;
  nativeName: string;
  speechLang: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'it', shortLabel: 'IT', nativeName: 'Italiano', speechLang: 'it-IT' },
  { code: 'en', shortLabel: 'EN', nativeName: 'English', speechLang: 'en-US' },
  { code: 'fr', shortLabel: 'FR', nativeName: 'Français', speechLang: 'fr-FR' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', speechLang: 'de-DE' },
];

const STORAGE_KEY = 'stappo_language';

function readInitialLanguage(): AppLanguage {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'it' || stored === 'en' || stored === 'fr' || stored === 'de') {
      return stored;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'it';
}

interface LanguageContextValue {
  lang: AppLanguage;
  setLang: (next: AppLanguage) => void;
  speechLang: string;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'it',
  setLang: () => undefined,
  speechLang: 'it-IT',
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLanguage>(readInitialLanguage);

  const setLang = useCallback((next: AppLanguage) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const speechLang =
    LANGUAGE_OPTIONS.find((item) => item.code === lang)?.speechLang ?? 'it-IT';

  return (
    <LanguageContext.Provider value={{ lang, setLang, speechLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
