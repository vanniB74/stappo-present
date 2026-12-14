import { useLanguage } from '../contexts/LanguageContext';
import { AppScreen, STAPPO_IMAGES } from '../data/stappoData';
import { TRANSLATIONS } from '../data/translations';
import { useSpeechControls } from '../hooks/useSpeechControls';
import { FestiveDecorations } from './FestiveDecorations';
import { SafeImage } from './SafeImage';

interface ViniScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

export function ViniScreen({ onNavigate }: ViniScreenProps) {
  const { lang, speechLang } = useLanguage();
  const tv = TRANSLATIONS[lang].vini;

  const {
    isVoiceActive,
    isVoiceLoading,
    isMicActive,
    toastMessage,
    toggleVoice,
    toggleMic,
  } = useSpeechControls({
    textToSpeak: tv.summary,
    lang,
    speechLang,
    listenPrompt: tv.listenPrompt,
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
        helpers.showToast(tv.cmdBack);
        onNavigate('carosello');
      } else if (
        cmd.includes('brindisi') ||
        cmd.includes('panettone') ||
        cmd.includes('toast') ||
        cmd.includes('vœux') ||
        cmd.includes('anstoß')
      ) {
        helpers.showToast(tv.cmdToast);
        onNavigate('brindisi');
      } else if (
        cmd.includes('contatti') ||
        cmd.includes('mauro') ||
        cmd.includes('contact') ||
        cmd.includes('kontakt')
      ) {
        helpers.showToast(tv.cmdContacts);
        onNavigate('contatti');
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
        helpers.showToast(tv.cmdRead);
        if (!helpers.isVoiceActive) helpers.startVoice();
      } else if (
        cmd.includes('stop') ||
        cmd.includes('ferma') ||
        cmd.includes('silenzio') ||
        cmd.includes('quiet') ||
        cmd.includes('arrête') ||
        cmd.includes('stopp')
      ) {
        helpers.showToast(tv.cmdStop);
        if (helpers.isVoiceActive) helpers.stopVoice();
      }
    },
  });

  return (
    <div className="min-h-full w-full max-w-md mx-auto relative overflow-hidden flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="detail" />

      {/* Contextual Header */}
      <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          aria-label={tv.backAria}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-label-sm uppercase text-light-secondary">
            {tv.headerKicker}
          </span>
          <span className="font-headline text-title-md text-light-on-surface">
            {tv.headerTitle}
          </span>
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={toggleMic}
            aria-pressed={isMicActive}
            aria-label={isMicActive ? tv.micOnAria : tv.micOffAria}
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
            aria-label={isVoiceActive ? tv.voiceOnAria : tv.voiceOffAria}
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
            className="inline-flex items-center justify-center px-gutter-sm py-1 rounded-full bg-light-surface-container-highest text-light-on-surface whitespace-nowrap"
          >
            <span className="text-label-sm">{tv.statusBadge}</span>
          </span>
        </div>
      </header>

      {/* Main Illustrative Content */}
      <main className="relative z-10 flex-1 flex flex-col gap-gutter-md">
        <article className="w-full rounded-xl bg-light-surface-container-low border border-champagne-gold overflow-hidden shadow-sm flex flex-col">
          <div className="relative w-full h-56 bg-light-surface-container-high overflow-hidden">
            <SafeImage
              src={STAPPO_IMAGES.viniPuglia}
              alt={tv.imageAlt}
              fallbackLabel={tv.headerTitle}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/55 via-transparent to-transparent pointer-events-none" />

            <svg
              className="absolute top-4 right-5 w-5 h-5 pointer-events-none star-twinkle-1"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            >
              <path
                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                fill="#FDCE70"
              />
            </svg>

            <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase"
              >
                <span className="text-label-sm">{tv.selectionBadge}</span>
              </span>
            </div>
          </div>

          <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-xs">
            <span className="text-label-sm uppercase text-light-secondary">
              {tv.infoKicker}
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              {tv.title}
            </h1>
          </header>

          <div className="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-md">
            <p className="text-body-lg text-light-on-surface-variant text-pretty">
              {tv.description}
            </p>

            {/* Pugliese Wine Tradition Highlights */}
            <div className="grid grid-cols-1 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                  aria-hidden="true"
                >
                  wine_bar
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tv.redTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tv.redDesc}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-gutter-sm p-gutter-sm rounded-lg bg-light-surface-container">
                <span
                  className="material-symbols-outlined text-title-md text-light-tertiary shrink-0"
                  aria-hidden="true"
                >
                  eco
                </span>
                <div className="flex flex-col">
                  <span className="text-label-lg text-light-on-surface">
                    {tv.whiteTitle}
                  </span>
                  <span className="text-body-md text-light-on-surface-variant">
                    {tv.whiteDesc}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('brindisi')}
                className="w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg bg-light-secondary-container text-light-on-secondary-container hover:opacity-90 transition-opacity text-left cursor-pointer"
              >
                <div className="flex items-start gap-gutter-sm">
                  <span
                    className="material-symbols-outlined text-title-md shrink-0"
                    aria-hidden="true"
                  >
                    celebration
                  </span>
                  <div className="flex flex-col">
                    <span className="text-label-lg">{tv.toastTitle}</span>
                    <span className="text-body-md">{tv.toastDesc}</span>
                  </div>
                </div>
                <span
                  className="material-symbols-outlined text-title-md shrink-0"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* Footer Navigation */}
      <footer className="relative z-10 flex flex-col gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-150 ease-state-change hover:bg-light-primary-container cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span className="text-label-lg">{tv.backToMenuBtn}</span>
        </button>
        <p className="text-label-sm text-light-on-surface-variant text-center">
          {tv.footerNote}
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
