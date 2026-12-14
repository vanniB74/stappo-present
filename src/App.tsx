import { useCallback, useEffect, useState } from 'react';
import { BrindisiScreen } from './components/BrindisiScreen';
import { CarouselScreen } from './components/CarouselScreen';
import { ContattiScreen } from './components/ContattiScreen';
import { MapScreen } from './components/MapScreen';
import { ViniScreen } from './components/ViniScreen';
import { WorkspaceScreen } from './components/WorkspaceScreen';
import {
  LANGUAGE_OPTIONS,
  LanguageProvider,
  useLanguage,
} from './contexts/LanguageContext';
import { AppScreen } from './data/stappoData';
import { TRANSLATIONS } from './data/translations';

const SCREEN_ICONS: { id: AppScreen; icon: string }[] = [
  { id: 'carosello', icon: 'restaurant_menu' },
  { id: 'brindisi', icon: 'celebration' },
  { id: 'vini', icon: 'wine_bar' },
  { id: 'mappa', icon: 'location_on' },
  { id: 'contatti', icon: 'waving_hand' },
  { id: 'workspace', icon: 'mail' },
];

const SCREEN_TO_SLUG: Record<AppScreen, string> = {
  carosello: '/cenone-san-silvestro-2027',
  brindisi: '/brindisi',
  vini: '/vini',
  mappa: '/mappa',
  contatti: '/contatti',
  workspace: '/gmail',
};

function getScreenFromLocation(): AppScreen {
  const pathSlug = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (pathSlug === '/brindisi') return 'brindisi';
  if (pathSlug === '/vini') return 'vini';
  if (pathSlug === '/mappa') return 'mappa';
  if (pathSlug === '/contatti') return 'contatti';
  if (pathSlug === '/gmail' || pathSlug === '/workspace') return 'workspace';

  const hash = window.location.hash.replace('#', '').toLowerCase();
  if (
    hash === 'brindisi' ||
    hash === 'vini' ||
    hash === 'mappa' ||
    hash === 'contatti' ||
    hash === 'workspace'
  ) {
    return hash;
  }
  return 'carosello';
}

function syncDocumentCanonicalAndOgUrl(screen: AppScreen) {
  const fullUrl = `${window.location.origin}${SCREEN_TO_SLUG[screen]}`;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = fullUrl;
  const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
  if (ogUrl) ogUrl.content = fullUrl;
}

function AppShell() {
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const [activeScreen, setActiveScreen] = useState<AppScreen>(getScreenFromLocation);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    if (window.location.pathname === '/' || window.location.pathname === '') {
      window.history.replaceState(null, '', SCREEN_TO_SLUG[activeScreen]);
    }
    syncDocumentCanonicalAndOgUrl(activeScreen);
  }, [activeScreen]);

  useEffect(() => {
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const syncScreen = () => {
      setActiveScreen(getScreenFromLocation());
    };
    window.addEventListener('popstate', syncScreen);
    window.addEventListener('hashchange', syncScreen);
    return () => {
      window.removeEventListener('popstate', syncScreen);
      window.removeEventListener('hashchange', syncScreen);
    };
  }, []);

  const handleNavigate = useCallback((screen: AppScreen) => {
    setActiveScreen(screen);
    const nextSlug = SCREEN_TO_SLUG[screen];
    if (window.location.pathname !== nextSlug) {
      window.history.pushState(null, '', nextSlug);
    }
    syncDocumentCanonicalAndOgUrl(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            {t.quotaBannerPrefix}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              {t.quotaBannerLink}
            </a>
            {t.quotaBannerSuffix}
          </span>
        </div>
      )}

      {/* Compact Screen Switcher Navigation + Language Selector */}
      <nav
        aria-label={t.navAriaLabel}
        className="w-full border-b border-light-outline-variant/60 bg-light-surface-container-low/85 backdrop-blur-sm sticky top-0 z-30"
      >
        <div className="max-w-md mx-auto px-gutter-xs pt-gutter-xs pb-1 flex items-center justify-between gap-1 overflow-x-auto">
          {SCREEN_ICONS.map((tab) => {
            const isActive = activeScreen === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleNavigate(tab.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-full text-label-sm font-label transition-colors duration-150 ease-state-change whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-light-primary text-light-on-primary font-bold shadow-xs'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-high hover:text-light-on-surface'
                }`}
              >
                <span className="material-symbols-outlined text-[15px] shrink-0" aria-hidden="true">
                  {tab.icon}
                </span>
                <span>{t.navTabs[tab.id]}</span>
              </button>
            );
          })}
        </div>

        {/* Language Switcher Row */}
        <div className="max-w-md mx-auto px-gutter-sm pb-gutter-xs flex items-center justify-end gap-1">
          <span
            className="material-symbols-outlined text-[14px] text-light-secondary mr-0.5"
            aria-hidden="true"
          >
            translate
          </span>
          <div
            role="group"
            aria-label="Language / Lingua / Langue / Sprache"
            className="inline-flex items-center gap-0.5 rounded-full bg-light-surface-container-highest/80 p-0.5"
          >
            {LANGUAGE_OPTIONS.map((opt) => {
              const selected = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => setLang(opt.code)}
                  aria-pressed={selected}
                  title={opt.nativeName}
                  className={`px-2 py-0.5 rounded-full text-[11px] font-label transition-colors cursor-pointer ${
                    selected
                      ? 'bg-light-primary text-light-on-primary font-bold'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {opt.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Active Screen Viewport */}
      <div className="flex-1 flex flex-col">
        {activeScreen === 'carosello' && (
          <CarouselScreen onNavigate={handleNavigate} />
        )}
        {activeScreen === 'brindisi' && (
          <BrindisiScreen onNavigate={handleNavigate} />
        )}
        {activeScreen === 'vini' && <ViniScreen onNavigate={handleNavigate} />}
        {activeScreen === 'mappa' && <MapScreen onNavigate={handleNavigate} />}
        {activeScreen === 'contatti' && (
          <ContattiScreen onNavigate={handleNavigate} />
        )}
        {activeScreen === 'workspace' && <WorkspaceScreen />}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
