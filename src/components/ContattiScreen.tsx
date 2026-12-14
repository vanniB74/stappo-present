import { useLanguage } from '../contexts/LanguageContext';
import { AppScreen, STAPPO_IMAGES } from '../data/stappoData';
import { TRANSLATIONS } from '../data/translations';
import { useSpeechControls } from '../hooks/useSpeechControls';
import { FestiveDecorations } from './FestiveDecorations';
import { SafeImage } from './SafeImage';
import { StappoMapPanel } from './StappoMapPanel';

interface ContattiScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

export function ContattiScreen({ onNavigate }: ContattiScreenProps) {
  const { lang, speechLang } = useLanguage();
  const tc = TRANSLATIONS[lang].contatti;

  const {
    isVoiceActive,
    isVoiceLoading,
    isMicActive,
    toastMessage,
    toggleVoice,
    toggleMic,
    showToast,
  } = useSpeechControls({
    textToSpeak: tc.summary,
    lang,
    speechLang,
    listenPrompt: tc.listenPrompt,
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
        helpers.showToast(tc.cmdBack);
        onNavigate('carosello');
      } else if (
        cmd.includes('brindisi') ||
        cmd.includes('panettone') ||
        cmd.includes('toast') ||
        cmd.includes('vœux') ||
        cmd.includes('anstoß')
      ) {
        helpers.showToast(tc.cmdToast);
        onNavigate('brindisi');
      } else if (
        cmd.includes('vini') ||
        cmd.includes('carta') ||
        cmd.includes('cantina') ||
        cmd.includes('wine') ||
        cmd.includes('vins') ||
        cmd.includes('wein')
      ) {
        helpers.showToast(tc.cmdWines);
        onNavigate('vini');
      } else if (
        cmd.includes('scarica') ||
        cmd.includes('salva') ||
        cmd.includes('condividi') ||
        cmd.includes('save') ||
        cmd.includes('share') ||
        cmd.includes('partager') ||
        cmd.includes('speichern')
      ) {
        helpers.showToast(tc.cmdShare);
        void handleShareMenu();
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
        helpers.showToast(tc.cmdRead);
        if (!helpers.isVoiceActive) helpers.startVoice();
      } else if (
        cmd.includes('stop') ||
        cmd.includes('ferma') ||
        cmd.includes('silenzio') ||
        cmd.includes('quiet') ||
        cmd.includes('arrête') ||
        cmd.includes('stopp')
      ) {
        helpers.showToast(tc.cmdStop);
        if (helpers.isVoiceActive) helpers.stopVoice();
      }
    },
  });

  const handleShareMenu = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: tc.shareTitle,
          text: tc.shareText,
          url: `${window.location.origin}/cenone-san-silvestro-2027`,
        });
        showToast(tc.sharedToast);
        return;
      }
    } catch {
      // Fall back to clipboard if user cancels or share fails
    }

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(tc.shareText);
        showToast(tc.copiedToast);
        return;
      }
    } catch {
      // Clipboard unavailable
    }

    showToast(tc.shareFallbackToast);
  };

  return (
    <div className="min-h-full w-full max-w-[390px] mx-auto relative overflow-x-hidden flex flex-col justify-between px-gutter-md py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="contacts" />

      {/* Contextual Header */}
      <header className="relative z-10 flex items-center justify-between gap-gutter-sm">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          aria-label={tc.backAria}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            arrow_back
          </span>
        </button>

        <div className="flex flex-col items-center">
          <span className="text-label-sm uppercase text-light-secondary">
            {tc.headerKicker}
          </span>
          <span className="font-headline text-title-md text-light-on-surface">
            {tc.headerTitle}
          </span>
        </div>

        <div className="flex items-center gap-gutter-xs">
          <button
            type="button"
            onClick={toggleMic}
            aria-pressed={isMicActive}
            aria-label={isMicActive ? tc.micOnAria : tc.micOffAria}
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
            aria-label={isVoiceActive ? tc.voiceOnAria : tc.voiceOffAria}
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
            <span className="text-label-sm font-mono">2027</span>
          </span>
        </div>
      </header>

      {/* Main Thank You & Owner Card */}
      <main className="relative z-10 flex-1 flex flex-col gap-gutter-md">
        <article className="w-full rounded-xl bg-light-surface-container-low border border-champagne-gold overflow-hidden shadow-sm flex flex-col">
          <div className="relative w-full h-72 bg-light-surface-container-high overflow-hidden">
            <SafeImage
              src={STAPPO_IMAGES.mauroAmato}
              alt={tc.imageAlt}
              className="w-full h-full object-cover object-[50%_22%]"
              fallbackLabel="Mauro Amato · Stappo"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-on-surface/55 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-gutter-sm left-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase"
              >
                <span className="text-label-sm">{tc.thankBadge}</span>
              </span>
            </div>
          </div>

          <div className="p-gutter-lg flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="text-label-sm uppercase text-light-secondary">
                {tc.ownerRole}
              </span>
              <span
                className="material-symbols-outlined text-title-md text-champagne-gold star-twinkle-1"
                aria-hidden="true"
              >
                favorite
              </span>
            </div>
            <h1 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
              {tc.title}
            </h1>
            <p className="text-body-md text-light-on-surface-variant text-pretty">
              {tc.description}
            </p>

            {/* Contact & Reservation Buttons */}
            <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <a
                href={`https://wa.me/390000000000?text=${encodeURIComponent(
                  tc.whatsappMessage
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-150 ease-state-change hover:bg-light-primary-container"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span className="text-label-lg">{tc.whatsappBtn}</span>
              </a>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <a
                  href="tel:+390000000000"
                  className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-highest"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <span className="text-label-lg">{tc.callBtn}</span>
                </a>

                <a
                  href={`mailto:info@stappocisternino.it?subject=${encodeURIComponent(
                    tc.emailSubject
                  )}`}
                  className="w-full inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-3 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-highest"
                >
                  <span
                    className="material-symbols-outlined text-title-md text-light-primary"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <span className="text-label-lg">{tc.emailBtn}</span>
                </a>
              </div>

              <a
                href="https://www.facebook.com/Stappowinefood/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-highest"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <circle cx="12" cy="12" r="11" fill="#1877F2" />
                  <path
                    d="M15.67 12.67H13.5V19.5H10.67V12.67H9V10.17H10.67V8.5C10.67 6.84 11.69 5.5 13.79 5.5H15.83V8H14.5C13.79 8 13.5 8.43 13.5 9.04V10.17H15.96L15.67 12.67Z"
                    fill="#FFFFFF"
                  />
                </svg>
                <span className="text-label-lg">{tc.facebookBtn}</span>
              </a>

              <div className="flex flex-col gap-gutter-sm pt-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm px-1">
                  <div className="flex items-center gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                      aria-hidden="true"
                    >
                      location_on
                    </span>
                    <div className="flex flex-col">
                      <span className="text-label-lg text-light-on-surface">
                        {tc.mapTitle}
                      </span>
                      <span className="text-body-md text-light-on-surface-variant">
                        Via Duca D&apos;Aosta 13, Cisternino
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('mappa')}
                    className="text-label-sm text-light-primary underline hover:opacity-80 whitespace-nowrap cursor-pointer"
                  >
                    {tc.mapExpand}
                  </button>
                </div>

                <StappoMapPanel compact />
              </div>

              <button
                type="button"
                onClick={() => onNavigate('workspace')}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label transition-opacity duration-150 ease-state-change hover:opacity-90 cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  aria-hidden="true"
                >
                  assignment
                </span>
                <span className="text-label-lg">{tc.workspaceBtn}</span>
              </button>

              <button
                type="button"
                onClick={handleShareMenu}
                className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-highest cursor-pointer"
              >
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  aria-hidden="true"
                >
                  ios_share
                </span>
                <span className="text-label-lg">{tc.shareBtn}</span>
              </button>
            </div>
          </div>
        </article>
      </main>

      {/* Footer */}
      <footer className="relative z-10 flex flex-col gap-gutter-sm pt-gutter-xs">
        <button
          type="button"
          onClick={() => onNavigate('carosello')}
          className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span className="text-label-lg">{tc.backToMenuBtn}</span>
        </button>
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
