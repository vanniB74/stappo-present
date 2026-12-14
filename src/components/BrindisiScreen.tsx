import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AppScreen, STAPPO_IMAGES } from '../data/stappoData';
import { TRANSLATIONS } from '../data/translations';
import { useSpeechControls } from '../hooks/useSpeechControls';
import { FestiveDecorations } from './FestiveDecorations';
import { SafeImage } from './SafeImage';

interface BrindisiScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

export function BrindisiScreen({ onNavigate }: BrindisiScreenProps) {
  const { lang, speechLang } = useLanguage();
  const tb = TRANSLATIONS[lang].brindisi;

  const [isCelebrating, setIsCelebrating] = useState(false);
  const celebrateTimerRef = useRef<number | null>(null);

  const {
    isVoiceActive,
    isVoiceLoading,
    isMicActive,
    toastMessage,
    toggleVoice,
    toggleMic,
  } = useSpeechControls({
    textToSpeak: tb.summary,
    lang,
    speechLang,
    listenPrompt: tb.listenPrompt,
    onCommand: (transcript, helpers) => {
      const cmd = transcript.toLowerCase().trim();
      if (!cmd) return;
      if (
        cmd.includes('indietro') ||
        cmd.includes('torna') ||
        cmd.includes('menu') ||
        cmd.includes('menù') ||
        cmd.includes('carosello') ||
        cmd.includes('back') ||
        cmd.includes('retour') ||
        cmd.includes('zurück')
      ) {
        helpers.showToast(tb.cmdBack);
        onNavigate('carosello');
      } else if (
        cmd.includes('vini') ||
        cmd.includes('carta') ||
        cmd.includes('cantina') ||
        cmd.includes('wine') ||
        cmd.includes('vins') ||
        cmd.includes('wein')
      ) {
        helpers.showToast(tb.cmdWines);
        onNavigate('vini');
      } else if (
        cmd.includes('contatti') ||
        cmd.includes('mauro') ||
        cmd.includes('contact') ||
        cmd.includes('kontakt')
      ) {
        helpers.showToast(tb.cmdContacts);
        onNavigate('contatti');
      } else if (
        cmd.includes('brind') ||
        cmd.includes('festeggia') ||
        cmd.includes('toast') ||
        cmd.includes('cheers') ||
        cmd.includes('trinqu') ||
        cmd.includes('anstoß') ||
        cmd.includes('prosit')
      ) {
        helpers.showToast(tb.cmdCelebrate);
        triggerCelebrate();
      } else if (
        cmd.includes('leggi') ||
        cmd.includes('ascolta') ||
        cmd.includes('voce') ||
        cmd.includes('read') ||
        cmd.includes('listen') ||
        cmd.includes('lire') ||
        cmd.includes('écouter') ||
        cmd.includes('vorlesen')
      ) {
        helpers.showToast(tb.cmdRead);
        if (!helpers.isVoiceActive) helpers.startVoice();
      } else if (
        cmd.includes('stop') ||
        cmd.includes('ferma') ||
        cmd.includes('silenzio') ||
        cmd.includes('quiet') ||
        cmd.includes('arrête') ||
        cmd.includes('stopp')
      ) {
        helpers.showToast(tb.cmdStop);
        if (helpers.isVoiceActive) helpers.stopVoice();
      }
    },
  });

  const triggerCelebrate = () => {
    setIsCelebrating(true);
    if (celebrateTimerRef.current) {
      window.clearTimeout(celebrateTimerRef.current);
    }
    celebrateTimerRef.current = window.setTimeout(() => {
      setIsCelebrating(false);
    }, 2200);
  };

  useEffect(() => {
    return () => {
      if (celebrateTimerRef.current) {
        window.clearTimeout(celebrateTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-full w-full max-w-md mx-auto relative overflow-hidden flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="detail" />

      {/* Contextual Header */}
      <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          aria-label={tb.backAria}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-label-sm uppercase text-light-secondary">
            {tb.headerKicker}
          </span>
          <span className="font-headline text-title-md text-light-on-surface">
            {tb.headerTitle}
          </span>
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={toggleMic}
            aria-pressed={isMicActive}
            aria-label={isMicActive ? tb.micOnAria : tb.micOffAria}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-150 ease-state-change cursor-pointer ${
              isMicActive
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
            }`}
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              {isMicActive ? 'mic_none' : 'mic'}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleVoice}
            aria-pressed={isVoiceActive}
            aria-label={isVoiceActive ? tb.voiceOnAria : tb.voiceOffAria}
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors duration-150 ease-state-change cursor-pointer ${
              isVoiceActive
                ? 'bg-light-primary text-light-on-primary border-light-primary'
                : 'bg-light-surface-container-low text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-high'
            }`}
          >
            <span
              className={`material-symbols-outlined text-title-md ${
                isVoiceLoading ? 'animate-spin' : ''
              }`}
              aria-hidden="true"
            >
              {isVoiceLoading
                ? 'progress_activity'
                : isVoiceActive
                ? 'graphic_eq'
                : 'volume_up'}
            </span>
          </button>

          <span
            role="status"
            className="inline-flex items-center justify-center px-gutter-sm py-1 rounded-full bg-light-surface-container-highest text-light-on-surface tabular-nums"
          >
            <span className="text-label-sm font-mono">00:00</span>
          </span>
        </div>
      </header>

      {/* Main Detail Content */}
      <main className="relative z-10 flex-1 flex flex-col gap-gutter-md">
        <article className="w-full rounded-xl bg-light-surface-container-low border border-champagne-gold overflow-hidden shadow-sm flex flex-col">
          <div className="relative w-full h-64 bg-light-surface-container-high overflow-hidden">
            <SafeImage
              src={STAPPO_IMAGES.brindisiPanettone}
              alt={tb.imageAlt}
              fallbackLabel={tb.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/55 via-transparent to-transparent pointer-events-none" />

            {/* Animated Sparkling Effervescence */}
            <div
              className={`absolute inset-0 pointer-events-none overflow-hidden transition-transform duration-300 ${
                isCelebrating ? 'scale-105' : ''
              }`}
              aria-hidden="true"
            >
              <span className="bubble-anim-1 absolute bottom-4 right-10 w-3 h-3 rounded-full bg-light-secondary-container border border-champagne-gold" />
              <span className="bubble-anim-2 absolute bottom-2 right-16 w-2 h-2 rounded-full bg-light-surface-container-lowest" />
              <span className="bubble-anim-3 absolute bottom-6 right-7 w-2.5 h-2.5 rounded-full bg-light-secondary-container" />
              <span className="bubble-anim-4 absolute bottom-3 right-24 w-2 h-2 rounded-full bg-champagne-gold" />
              <span className="bubble-anim-5 absolute bottom-5 left-12 w-2.5 h-2.5 rounded-full bg-light-secondary-container" />
            </div>

            <div className="absolute top-3 left-4 right-4 flex items-center justify-between gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase"
              >
                <span className="text-label-sm">{tb.badgeIncluded}</span>
              </span>
              <div
                className="w-10 h-10 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center toast-clink"
                aria-hidden="true"
              >
                <span
                  className="material-symbols-outlined text-title-lg"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  celebration
                </span>
              </div>
            </div>

            <div className="absolute bottom-3 left-4 right-4">
              <span className="text-label-sm uppercase text-light-surface-container-lowest">
                {tb.momentLabel}
              </span>
            </div>
          </div>

          <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-xs">
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              {tb.title}
            </h1>
          </header>

          <div className="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-md">
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              {tb.description}
            </p>

            {/* Key Attributes Grid */}
            <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary shrink-0"
                  aria-hidden="true"
                >
                  wine_bar
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tb.sparklingTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tb.sparklingDesc}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  bakery_dining
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tb.panettoneTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tb.panettoneDesc}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('vini')}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container hover:bg-light-surface-container-high transition-colors text-left cursor-pointer"
              >
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-md text-light-tertiary shrink-0"
                    aria-hidden="true"
                  >
                    menu_book
                  </span>
                  <div className="flex flex-col">
                    <span className="text-label-lg text-light-on-surface">
                      {tb.winesTitle}
                    </span>
                    <span className="text-body-md text-light-on-surface-variant">
                      {tb.winesDesc}
                    </span>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* Primary Action Footer */}
      <footer className="relative z-10 flex flex-col gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={triggerCelebrate}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label transition-all duration-150 ease-state-change hover:bg-light-primary-container active:scale-95 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            celebration
          </span>
          <span className="text-label-lg">
            {isCelebrating ? tb.celebratingBtn : tb.celebrateBtn}
          </span>
        </button>
        <p className="text-label-sm text-light-on-surface-variant text-center">
          {tb.addressFooter}
        </p>
      </footer>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 px-gutter-md py-2 rounded-full bg-light-inverse-surface text-light-inverse-on-surface text-body-md font-semibold shadow-md whitespace-nowrap pointer-events-none"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
