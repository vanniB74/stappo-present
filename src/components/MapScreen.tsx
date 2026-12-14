import { useLanguage } from '../contexts/LanguageContext';
import { AppScreen } from '../data/stappoData';
import { TRANSLATIONS } from '../data/translations';
import { FestiveDecorations } from './FestiveDecorations';
import { StappoMapPanel } from './StappoMapPanel';

interface MapScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

export function MapScreen({ onNavigate }: MapScreenProps) {
  const { lang } = useLanguage();
  const tm = TRANSLATIONS[lang].mapScreen;

  return (
    <div className="min-h-full w-full max-w-md mx-auto relative overflow-hidden flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="detail" />

      <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          aria-label={tm.backAria}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-label-sm uppercase text-light-secondary">
            {tm.headerKicker}
          </span>
          <span className="font-headline text-title-md text-light-on-surface">
            {tm.headerTitle}
          </span>
        </div>

        <span
          role="status"
          className="inline-flex items-center justify-center px-gutter-sm py-1 rounded-full bg-light-surface-container-highest text-light-on-surface whitespace-nowrap"
        >
          <span className="text-label-sm">{tm.civicBadge}</span>
        </span>
      </header>

      <main className="relative z-10 flex-1 flex flex-col gap-gutter-md">
        <article className="w-full rounded-xl bg-light-surface-container-low border border-champagne-gold p-gutter-md shadow-sm flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="text-label-sm uppercase text-light-secondary">
              {tm.kicker}
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              {tm.title}
            </h1>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              {tm.description}
            </p>
          </div>

          <StappoMapPanel />
        </article>
      </main>

      <footer className="relative z-10 flex flex-col gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('contatti')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-150 ease-state-change hover:bg-light-primary-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            waving_hand
          </span>
          <span className="text-label-lg">{tm.contactsCta}</span>
        </button>
      </footer>
    </div>
  );
}
