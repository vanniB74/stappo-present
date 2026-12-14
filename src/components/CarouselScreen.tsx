import { useCallback, useEffect, useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { AppScreen, STAPPO_IMAGES } from '../data/stappoData';
import { TRANSLATIONS } from '../data/translations';
import { useSpeechControls } from '../hooks/useSpeechControls';
import { FestiveDecorations } from './FestiveDecorations';
import { SafeImage } from './SafeImage';

interface CarouselScreenProps {
  onNavigate: (screen: AppScreen) => void;
}

const AUTOPLAY_MS = 5000;

export function CarouselScreen({ onNavigate }: CarouselScreenProps) {
  const { lang, speechLang } = useLanguage();
  const tc = TRANSLATIONS[lang].carousel;
  const slides = tc.slides;
  const totalSlides = slides.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressCycle, setProgressCycle] = useState(0);
  const touchStartXRef = useRef(0);

  const currentSlide = slides[currentIndex];

  const {
    isVoiceActive,
    isVoiceLoading,
    isMicActive,
    toastMessage,
    toggleVoice,
    speakText,
    toggleMic,
  } = useSpeechControls({
    textToSpeak: currentSlide.voiceSummary,
    lang,
    speechLang,
    listenPrompt: tc.listenPrompt,
    onCommand: (transcript, helpers) => {
      const cmd = transcript.toLowerCase().trim();
      if (!cmd) return;
      if (
        cmd.includes('avanti') ||
        cmd.includes('prossim') ||
        cmd.includes('successiv') ||
        cmd.includes('next') ||
        cmd.includes('forward') ||
        cmd.includes('suivant') ||
        cmd.includes('weiter') ||
        cmd.includes('nächste')
      ) {
        helpers.showToast(tc.cmdNext);
        goToSlide((currentIndex + 1) % totalSlides);
      } else if (
        cmd.includes('indietro') ||
        cmd.includes('precedente') ||
        cmd.includes('back') ||
        cmd.includes('previous') ||
        cmd.includes('retour') ||
        cmd.includes('précédent') ||
        cmd.includes('zurück') ||
        cmd.includes('vorherige')
      ) {
        helpers.showToast(tc.cmdPrev);
        if (currentIndex > 0) goToSlide(currentIndex - 1);
      } else if (
        cmd.includes('inizio') ||
        cmd.includes('ricomincia') ||
        cmd.includes('apertura') ||
        cmd.includes('start') ||
        cmd.includes('beginning') ||
        cmd.includes('début') ||
        cmd.includes('anfang')
      ) {
        helpers.showToast(tc.cmdStart);
        goToSlide(0);
      } else if (
        cmd.includes('antipasto') ||
        cmd.includes('starter') ||
        cmd.includes('entrée') ||
        cmd.includes('vorspeise')
      ) {
        helpers.showToast(tc.cmdCourse1);
        goToSlide(1);
      } else if (
        cmd.includes('primo') ||
        cmd.includes('crespelle') ||
        cmd.includes('first') ||
        cmd.includes('crêpe') ||
        cmd.includes('erster')
      ) {
        helpers.showToast(tc.cmdCourse2);
        goToSlide(2);
      } else if (
        cmd.includes('secondo') ||
        cmd.includes('salmone') ||
        cmd.includes('main') ||
        cmd.includes('salmon') ||
        cmd.includes('saumon') ||
        cmd.includes('lachs') ||
        cmd.includes('hauptgang')
      ) {
        helpers.showToast(tc.cmdCourse3);
        goToSlide(3);
      } else if (
        cmd.includes('zampone') ||
        cmd.includes('lenticchie') ||
        cmd.includes('lentils') ||
        cmd.includes('lentilles') ||
        cmd.includes('linsen')
      ) {
        helpers.showToast(tc.cmdCourse4);
        goToSlide(4);
      } else if (
        cmd.includes('brindisi') ||
        cmd.includes('toast') ||
        cmd.includes('vœux') ||
        cmd.includes('trinquer') ||
        cmd.includes('anstoß')
      ) {
        helpers.showToast(tc.cmdToast);
        onNavigate('brindisi');
      } else if (
        cmd.includes('panettone') ||
        cmd.includes('bollicine') ||
        cmd.includes('sparkling') ||
        cmd.includes('bulles') ||
        cmd.includes('schaumwein')
      ) {
        helpers.showToast(tc.cmdPanettone);
        goToSlide(5);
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
        cmd.includes('contatti') ||
        cmd.includes('mauro') ||
        cmd.includes('ringraziamenti') ||
        cmd.includes('contact') ||
        cmd.includes('thanks') ||
        cmd.includes('kontakt')
      ) {
        helpers.showToast(tc.cmdContacts);
        onNavigate('contatti');
      } else if (
        cmd.includes('riepilogo') ||
        cmd.includes('prezzo') ||
        cmd.includes('summary') ||
        cmd.includes('price') ||
        cmd.includes('récap') ||
        cmd.includes('übersicht')
      ) {
        helpers.showToast(tc.cmdSummary);
        goToSlide(6);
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
        helpers.startVoice(slides[currentIndex].voiceSummary);
      } else if (
        cmd.includes('stop') ||
        cmd.includes('ferma') ||
        cmd.includes('silenzio') ||
        cmd.includes('quiet') ||
        cmd.includes('arrête') ||
        cmd.includes('silence') ||
        cmd.includes('stopp')
      ) {
        helpers.showToast(tc.cmdStop);
        if (helpers.isVoiceActive) helpers.stopVoice();
      }
    },
  });

  const goToSlide = useCallback(
    (index: number) => {
      const nextIdx = ((index % totalSlides) + totalSlides) % totalSlides;
      setCurrentIndex(nextIdx);
      setProgressCycle((c) => c + 1);
      if (isVoiceActive) {
        void speakText(slides[nextIdx].voiceSummary);
      }
    },
    [isVoiceActive, slides, speakText, totalSlides]
  );

  // Autoplay interval
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => {
        const nextIdx = (prev + 1) % totalSlides;
        setProgressCycle((c) => c + 1);
        if (isVoiceActive) {
          void speakText(slides[nextIdx].voiceSummary);
        }
        return nextIdx;
      });
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPlaying, isVoiceActive, progressCycle, slides, speakText, totalSlides]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        goToSlide(currentIndex + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        goToSlide(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, goToSlide]);

  const toggleAutoplay = () => {
    setIsPlaying((prev) => {
      const next = !prev;
      if (next) setProgressCycle((c) => c + 1);
      return next;
    });
  };

  const stepDisplay = String(currentIndex + 1).padStart(2, '0');
  const totalDisplay = String(totalSlides).padStart(2, '0');

  return (
    <div className="min-h-full w-full max-w-md mx-auto relative overflow-hidden flex flex-col justify-between px-page-margin py-gutter-md gap-gutter-md">
      <FestiveDecorations variant="carousel" />

      {/* Top Story Progress & Brand Header */}
      <header className="relative z-10 flex flex-col gap-gutter-sm">
        {/* Segmented Progress Bar */}
        <div
          className="grid grid-cols-7 gap-gutter-xs"
          role="progressbar"
          aria-label={tc.progressAria}
          aria-valuemin={1}
          aria-valuemax={totalSlides}
          aria-valuenow={currentIndex + 1}
        >
          {slides.map((slide, idx) => {
            const isPast = idx < currentIndex;
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={slide.id}
                type="button"
                aria-label={tc.slideStepAria(idx, slide.title)}
                onClick={() => goToSlide(idx)}
                className="h-1.5 rounded-full bg-light-surface-container-highest overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                {isPast && (
                  <div className="h-full w-full bg-light-primary rounded-full" />
                )}
                {isCurrent && (
                  <div
                    key={`${idx}-${progressCycle}-${isPlaying ? 'play' : 'pause'}`}
                    className={`h-full w-full bg-light-primary rounded-full ${
                      isPlaying ? 'progress-active-fill' : ''
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Brand & Controls Row with Stappo Logo */}
        <div className="flex items-center justify-between gap-gutter-sm pt-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <div className="relative w-11 h-11 rounded-full border-2 border-champagne-gold overflow-hidden bg-light-surface-container shrink-0 shadow-sm">
              <SafeImage
                src={STAPPO_IMAGES.logoAndOpening}
                alt="Logo Stappo Street Wine & Food"
                className="w-full h-full object-cover object-[50%_36%] scale-125"
                fallbackLabel="S"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-gutter-xs">
                <span className="font-headline text-title-md text-light-on-surface leading-tight">
                  Stappo
                </span>
                <span
                  className="material-symbols-outlined text-label-sm text-champagne-gold star-twinkle-2"
                  aria-hidden="true"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  star
                </span>
              </div>
              <span className="text-label-sm text-light-on-surface-variant">
                Street Wine &amp; Food
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-xs">
            <span
              role="status"
              className="inline-flex items-center justify-center px-gutter-sm py-1 rounded-full bg-light-surface-container-highest text-light-on-surface tabular-nums"
            >
              <span className="text-label-sm font-mono">
                {stepDisplay} / {totalDisplay}
              </span>
            </span>

            {/* Voice Commands Mic Toggle */}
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

            {/* Voice Narration Toggle */}
            <button
              type="button"
              onClick={toggleVoice}
              aria-pressed={isVoiceActive}
              aria-label={
                isVoiceLoading
                  ? tc.voiceLoadingAria
                  : isVoiceActive
                  ? tc.voiceOnAria
                  : tc.voiceOffAria
              }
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

            {/* Autoplay Toggle */}
            <button
              type="button"
              onClick={toggleAutoplay}
              aria-label={isPlaying ? tc.autoplayPauseAria : tc.autoplayPlayAria}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isPlaying ? 'pause' : 'play_arrow'}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Animated Carousel */}
      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <section
          aria-label={tc.sectionAria}
          aria-roledescription="carousel"
          className="w-full flex flex-col gap-gutter-md"
        >
          <div
            className="relative overflow-hidden rounded-xl"
            aria-live="polite"
            onTouchStart={(e) => {
              touchStartXRef.current = e.changedTouches[0].screenX;
            }}
            onTouchEnd={(e) => {
              const diff = touchStartXRef.current - e.changedTouches[0].screenX;
              if (Math.abs(diff) > 40) {
                if (diff > 0 && currentIndex < totalSlides - 1) {
                  goToSlide(currentIndex + 1);
                } else if (diff < 0 && currentIndex > 0) {
                  goToSlide(currentIndex - 1);
                }
              }
            }}
          >
            <div
              className="flex transition-transform duration-[420ms] ease-slide-transition"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {slides.map((slide, idx) => {
                if (slide.isSummary) {
                  return (
                    <div
                      key={slide.id}
                      role="group"
                      aria-roledescription="slide"
                      aria-label={tc.slideGroupAria(idx, totalSlides)}
                      className="w-full shrink-0"
                    >
                      <article className="w-full rounded-xl bg-light-surface-container border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md shadow-sm">
                        <header className="flex flex-col gap-gutter-xs border-b border-light-outline-variant pb-gutter-md">
                          <div className="flex items-center justify-between gap-gutter-sm">
                            <span className="text-label-sm uppercase text-light-secondary">
                              {slide.kicker}
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigate('vini')}
                              className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase hover:bg-light-primary-container transition-colors cursor-pointer"
                            >
                              <span className="text-label-sm">{slide.badge}</span>
                            </button>
                          </div>
                          <div className="flex items-baseline justify-between gap-gutter-sm">
                            <h2 className="font-headline text-headline-lg-mobile text-light-on-surface">
                              {slide.title}
                            </h2>
                            <span className="font-title text-title-lg text-light-primary font-bold tabular-nums">
                              {tc.perPerson}
                            </span>
                          </div>
                          <p className="text-body-md text-light-on-surface-variant">
                            {slide.description}
                          </p>
                        </header>

                        <ul className="flex flex-col gap-gutter-sm">
                          {tc.summaryLinks.map((item) => (
                            <li key={item.slideIndex}>
                              <button
                                type="button"
                                onClick={() => goToSlide(item.slideIndex)}
                                className={`w-full flex items-center justify-between gap-gutter-sm p-gutter-sm rounded-lg transition-colors text-left cursor-pointer ${
                                  item.isHighlight
                                    ? 'bg-light-secondary-container text-light-on-secondary-container hover:opacity-90'
                                    : 'bg-light-surface-container-low hover:bg-light-surface-container-high text-light-on-surface'
                                }`}
                              >
                                <span className="font-title text-title-md">
                                  {item.label}
                                </span>
                                <span
                                  className={`material-symbols-outlined text-title-md ${
                                    item.isHighlight
                                      ? 'text-light-on-secondary-container'
                                      : 'text-light-on-surface-variant'
                                  }`}
                                  aria-hidden="true"
                                >
                                  {item.isHighlight ? 'celebration' : 'chevron_right'}
                                </span>
                              </button>
                            </li>
                          ))}
                        </ul>

                        <footer className="pt-gutter-xs flex flex-col gap-gutter-sm">
                          <p className="text-body-md text-light-on-surface-variant text-center">
                            {tc.summaryFooterNote}
                          </p>
                          <button
                            type="button"
                            onClick={() => onNavigate('contatti')}
                            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-surface-container-high text-light-on-surface border border-light-outline-variant font-label transition-colors duration-150 ease-state-change hover:bg-light-surface-container-highest cursor-pointer"
                          >
                            <span
                              className="material-symbols-outlined text-title-md text-light-primary"
                              aria-hidden="true"
                            >
                              waving_hand
                            </span>
                            <span className="text-label-lg">{tc.contactsCta}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => goToSlide(0)}
                            className="w-full inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-150 ease-state-change hover:bg-light-primary-container cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              replay
                            </span>
                            <span className="text-label-lg">{tc.replayCta}</span>
                          </button>
                        </footer>
                      </article>
                    </div>
                  );
                }

                const isOpening = idx === 0;
                const isToast = Boolean(slide.isToast);

                return (
                  <div
                    key={slide.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={tc.slideGroupAria(idx, totalSlides)}
                    className="w-full shrink-0"
                  >
                    <article
                      className={`w-full rounded-xl overflow-hidden shadow-sm flex flex-col relative border ${
                        isToast
                          ? 'bg-light-surface-container border-champagne-gold'
                          : isOpening
                          ? 'bg-light-surface-container-low border-champagne-gold'
                          : 'bg-light-surface-container-low border-light-outline-variant'
                      }`}
                    >
                      <div
                        className={`relative w-full bg-light-surface-container-high overflow-hidden ${
                          isOpening ? 'h-72' : 'h-64'
                        }`}
                      >
                        <SafeImage
                          src={slide.imageUrl ?? ''}
                          alt={slide.imageAlt ?? slide.title}
                          fallbackLabel={slide.title}
                        />
                        <div
                          className={`absolute inset-0 pointer-events-none ${
                            isOpening
                              ? 'bg-gradient-to-t from-light-on-surface/65 via-transparent to-light-on-surface/20'
                              : isToast
                              ? 'bg-gradient-to-t from-light-on-surface/50 via-transparent to-transparent'
                              : ''
                          }`}
                        />

                        {/* Opening slide festive pine & twinkling stars */}
                        {isOpening && (
                          <>
                            <svg
                              className="absolute top-0 left-0 w-24 h-24 pointer-events-none pine-sway"
                              viewBox="0 0 100 100"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M-4 8 C18 14, 34 26, 48 44"
                                stroke="#303F1A"
                                strokeWidth="3"
                                strokeLinecap="round"
                              />
                              <path
                                d="M10 12 L4 26 M18 16 L10 32 M26 22 L20 38 M34 28 L30 44"
                                stroke="#4D5D35"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                              <path
                                d="M12 10 L26 6 M22 16 L36 14 M32 24 L46 22"
                                stroke="#4D5D35"
                                strokeWidth="2"
                                strokeLinecap="round"
                              />
                              <circle cx="20" cy="20" r="3.5" fill="#6E1B24" />
                              <circle cx="27" cy="24" r="3" fill="#BA1A1A" />
                              <circle cx="15" cy="25" r="2.5" fill="#6E1B24" />
                              <circle cx="38" cy="34" r="3" fill="#C59B43" />
                            </svg>
                            <svg
                              className="absolute top-4 right-5 w-6 h-6 pointer-events-none star-twinkle-1"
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
                            <svg
                              className="absolute top-12 right-12 w-4 h-4 pointer-events-none star-twinkle-2"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                            >
                              <path
                                d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                                fill="#C59B43"
                              />
                            </svg>
                          </>
                        )}

                        {/* Toast slide effervescence bubbles */}
                        {isToast && (
                          <div
                            className="absolute inset-0 pointer-events-none overflow-hidden"
                            aria-hidden="true"
                          >
                            <span className="bubble-anim-1 absolute bottom-4 right-10 w-3 h-3 rounded-full bg-light-secondary-container border border-champagne-gold" />
                            <span className="bubble-anim-2 absolute bottom-2 right-16 w-2 h-2 rounded-full bg-light-surface-container-lowest" />
                            <span className="bubble-anim-3 absolute bottom-6 right-7 w-2.5 h-2.5 rounded-full bg-light-secondary-container" />
                            <span className="bubble-anim-4 absolute bottom-3 right-24 w-2 h-2 rounded-full bg-champagne-gold" />
                          </div>
                        )}

                        {/* Slide badges */}
                        {isOpening ? (
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-gutter-sm">
                            <span
                              role="status"
                              className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase"
                            >
                              <span className="text-label-sm">{slide.badge}</span>
                            </span>
                            <span
                              role="status"
                              className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container tabular-nums"
                            >
                              <span className="text-label-sm font-bold">
                                {slide.priceBadge}
                              </span>
                            </span>
                          </div>
                        ) : isToast ? (
                          <div className="absolute top-3 left-4 right-4 flex items-center justify-between gap-gutter-sm">
                            <span
                              role="status"
                              className="inline-flex items-center px-3 py-1 rounded-full bg-light-secondary text-light-on-secondary uppercase"
                            >
                              <span className="text-label-sm">{slide.badge}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() => onNavigate('brindisi')}
                              aria-label={tc.toastOpenAria}
                              className="w-9 h-9 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center toast-clink cursor-pointer"
                            >
                              <span
                                className="material-symbols-outlined text-title-lg"
                                aria-hidden="true"
                                style={{ fontVariationSettings: "'FILL' 1" }}
                              >
                                celebration
                              </span>
                            </button>
                          </div>
                        ) : (
                          <div className="absolute top-3 left-4">
                            <span
                              role="status"
                              className="inline-flex items-center px-3 py-1 rounded-full bg-light-primary text-light-on-primary uppercase"
                            >
                              <span className="text-label-sm">{slide.badge}</span>
                            </span>
                          </div>
                        )}
                      </div>

                      <header className="px-gutter-lg pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="text-label-sm uppercase text-light-secondary">
                            {slide.kicker}
                          </span>
                          {isOpening && (
                            <span
                              className="material-symbols-outlined text-title-md text-champagne-gold star-twinkle-1"
                              aria-hidden="true"
                              style={{ fontVariationSettings: "'FILL' 1" }}
                            >
                              auto_awesome
                            </span>
                          )}
                        </div>
                        {isOpening ? (
                          <h1 className="font-headline text-display-lg-mobile text-light-on-surface text-balance">
                            {slide.title}
                          </h1>
                        ) : (
                          <h2 className="font-headline text-headline-lg-mobile text-light-on-surface text-balance">
                            {slide.title}
                          </h2>
                        )}
                      </header>

                      <div className="px-gutter-lg pb-gutter-lg flex flex-col gap-gutter-md">
                        <p className="text-body-lg text-light-on-surface-variant text-pretty">
                          {slide.description}
                        </p>

                        {slide.location && (
                          <button
                            type="button"
                            onClick={() => onNavigate('mappa')}
                            className="flex items-center justify-between gap-gutter-xs text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant hover:text-light-primary transition-colors text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-gutter-xs">
                              <span
                                className="material-symbols-outlined text-title-md text-light-primary"
                                aria-hidden="true"
                              >
                                location_on
                              </span>
                              <span className="text-label-lg">{slide.location}</span>
                            </span>
                            <span
                              className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                              aria-hidden="true"
                            >
                              chevron_right
                            </span>
                          </button>
                        )}

                        {slide.pairing && (
                          <button
                            type="button"
                            onClick={() => onNavigate('vini')}
                            className="flex items-center justify-between gap-gutter-xs text-light-on-surface pt-gutter-sm border-t border-light-outline-variant hover:text-light-primary transition-colors text-left cursor-pointer"
                          >
                            <span className="flex items-start gap-gutter-xs">
                              <span
                                className="material-symbols-outlined text-title-md text-light-primary shrink-0"
                                aria-hidden="true"
                              >
                                wine_bar
                              </span>
                              <span className="text-body-md">
                                <strong className="font-semibold">{tc.pairingPrefix}</strong>{' '}
                                {slide.pairing}
                              </span>
                            </span>
                            <span
                              className="material-symbols-outlined text-title-md text-light-on-surface-variant shrink-0"
                              aria-hidden="true"
                            >
                              chevron_right
                            </span>
                          </button>
                        )}

                        {isToast && (
                          <button
                            type="button"
                            onClick={() => onNavigate('brindisi')}
                            className="flex items-center justify-between gap-gutter-xs text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant hover:text-light-primary transition-colors text-left cursor-pointer"
                          >
                            <span className="flex items-center gap-gutter-xs">
                              <span
                                className="material-symbols-outlined text-title-md text-light-secondary"
                                aria-hidden="true"
                              >
                                wine_bar
                              </span>
                              <span className="text-label-lg text-light-secondary">
                                {tc.toastIncludedLink}
                              </span>
                            </span>
                            <span
                              className="material-symbols-outlined text-title-md text-light-secondary shrink-0"
                              aria-hidden="true"
                            >
                              chevron_right
                            </span>
                          </button>
                        )}
                      </div>
                    </article>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Carousel Bottom Controls */}
          <div className="flex items-center justify-between gap-gutter-md pt-gutter-xs">
            {/* Dots Indicator */}
            <div role="group" aria-label={tc.dotsAria} className="flex items-center gap-gutter-xs">
              {slides.map((slide, idx) => {
                const active = idx === currentIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={tc.dotAria(idx)}
                    aria-current={active ? 'true' : 'false'}
                    onClick={() => goToSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-150 cursor-pointer ${
                      active
                        ? 'w-6 bg-light-primary'
                        : 'w-2.5 bg-light-outline-variant hover:bg-light-outline'
                    }`}
                  />
                );
              })}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-gutter-sm">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => currentIndex > 0 && goToSlide(currentIndex - 1)}
                aria-label={tc.prevSlideAria}
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface border border-light-outline-variant transition-colors duration-150 ease-state-change hover:bg-light-surface-container-high disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  arrow_back
                </span>
              </button>

              <button
                type="button"
                onClick={() => goToSlide(currentIndex + 1)}
                className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md h-11 rounded-full bg-light-primary text-light-on-primary font-label transition-colors duration-150 ease-state-change hover:bg-light-primary-container cursor-pointer whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg">
                  {currentIndex === totalSlides - 1 ? tc.restartCta : tc.nextCta}
                </span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Voice command / status toast */}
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
