import { useCallback, useEffect, useRef, useState } from 'react';
import { AppLanguage } from '../contexts/LanguageContext';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  [index: number]: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: {
    length: number;
    [index: number]: SpeechRecognitionResultLike;
  };
}

interface SpeechRecognitionInstance {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionInstance;

// Client-side object URL cache keyed by `${lang}:${text}` for instant replay
const clientAudioUrlCache = new Map<string, string>();
const MAX_CLIENT_CACHE = 40;

function cacheClientAudioUrl(key: string, url: string) {
  if (clientAudioUrlCache.size >= MAX_CLIENT_CACHE) {
    const oldestKey = clientAudioUrlCache.keys().next().value;
    if (oldestKey) {
      const oldestUrl = clientAudioUrlCache.get(oldestKey);
      if (oldestUrl) URL.revokeObjectURL(oldestUrl);
      clientAudioUrlCache.delete(oldestKey);
    }
  }
  clientAudioUrlCache.set(key, url);
}

const VOICE_STATUS_MESSAGES: Record<
  AppLanguage,
  {
    ttsError: string;
    micUnsupported: string;
    micUnavailable: string;
  }
> = {
  it: {
    ttsError: 'Audio vocale non disponibile al momento',
    micUnsupported: 'Comandi vocali non supportati su questo browser',
    micUnavailable: 'Microfono non disponibile',
  },
  en: {
    ttsError: 'Voice audio is unavailable right now',
    micUnsupported: 'Voice commands are not supported on this browser',
    micUnavailable: 'Microphone unavailable',
  },
  fr: {
    ttsError: 'Audio vocal indisponible pour le moment',
    micUnsupported: 'Commandes vocales non prises en charge sur ce navigateur',
    micUnavailable: 'Microphone indisponible',
  },
  de: {
    ttsError: 'Sprachausgabe ist derzeit nicht verfügbar',
    micUnsupported: 'Sprachbefehle werden von diesem Browser nicht unterstützt',
    micUnavailable: 'Mikrofon nicht verfügbar',
  },
};

export function useSpeechControls(options: {
  textToSpeak: string;
  lang: AppLanguage;
  speechLang: string;
  onCommand: (
    transcript: string,
    helpers: {
      isVoiceActive: boolean;
      startVoice: (customText?: string) => void;
      stopVoice: () => void;
      showToast: (msg: string) => void;
    }
  ) => void;
  listenPrompt: string;
}) {
  const { textToSpeak, lang, speechLang, onCommand, listenPrompt } = options;
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isVoiceLoading, setIsVoiceLoading] = useState(false);
  const [isMicActive, setIsMicActive] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const playbackSessionRef = useRef(0);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const isMicActiveRef = useRef(false);
  const isVoiceActiveRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);
  const onCommandRef = useRef(onCommand);

  useEffect(() => {
    onCommandRef.current = onCommand;
  }, [onCommand]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const stopAudioOnly = useCallback(() => {
    playbackSessionRef.current += 1;
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (audioRef.current) {
      try {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      } catch {
        // Ignore audio element stop errors
      }
      audioRef.current = null;
    }
    setIsVoiceLoading(false);
  }, []);

  const stopVoice = useCallback(() => {
    stopAudioOnly();
    isVoiceActiveRef.current = false;
    setIsVoiceActive(false);
  }, [stopAudioOnly]);

  const speakText = useCallback(
    async (text: string) => {
      const cleanText = text.trim();
      if (!cleanText) {
        stopVoice();
        return;
      }

      stopAudioOnly();
      const sessionId = playbackSessionRef.current;
      isVoiceActiveRef.current = true;
      setIsVoiceActive(true);

      const cacheKey = `${lang}:${cleanText}`;
      let objectUrl = clientAudioUrlCache.get(cacheKey);

      if (!objectUrl) {
        setIsVoiceLoading(true);
        const controller = new AbortController();
        abortControllerRef.current = controller;

        try {
          const response = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: cleanText, lang }),
            signal: controller.signal,
          });

          if (!response.ok) {
            let errText = VOICE_STATUS_MESSAGES[lang].ttsError;
            try {
              const payload = (await response.json()) as { error?: string };
              if (payload?.error) {
                errText = payload.error;
              }
            } catch {
              // Ignore non-JSON error body
            }
            throw new Error(errText);
          }

          const blob = await response.blob();
          if (playbackSessionRef.current !== sessionId) return;

          objectUrl = URL.createObjectURL(blob);
          cacheClientAudioUrl(cacheKey, objectUrl);
        } catch (err) {
          if (err instanceof DOMException && err.name === 'AbortError') {
            return;
          }
          if (playbackSessionRef.current !== sessionId) return;
          isVoiceActiveRef.current = false;
          setIsVoiceActive(false);
          setIsVoiceLoading(false);
          showToast(
            err instanceof Error
              ? err.message
              : VOICE_STATUS_MESSAGES[lang].ttsError
          );
          return;
        } finally {
          if (abortControllerRef.current === controller) {
            abortControllerRef.current = null;
          }
          if (playbackSessionRef.current === sessionId) {
            setIsVoiceLoading(false);
          }
        }
      }

      if (playbackSessionRef.current !== sessionId || !objectUrl) return;

      try {
        const audio = new Audio(objectUrl);
        audioRef.current = audio;

        audio.onended = () => {
          if (playbackSessionRef.current !== sessionId) return;
          audioRef.current = null;
          isVoiceActiveRef.current = false;
          setIsVoiceActive(false);
        };

        audio.onerror = () => {
          if (playbackSessionRef.current !== sessionId) return;
          audioRef.current = null;
          isVoiceActiveRef.current = false;
          setIsVoiceActive(false);
          showToast(VOICE_STATUS_MESSAGES[lang].ttsError);
        };

        await audio.play();
      } catch {
        if (playbackSessionRef.current !== sessionId) return;
        audioRef.current = null;
        isVoiceActiveRef.current = false;
        setIsVoiceActive(false);
        showToast(VOICE_STATUS_MESSAGES[lang].ttsError);
      }
    },
    [lang, showToast, stopAudioOnly, stopVoice]
  );

  const startVoice = useCallback(
    (customText?: string) => {
      void speakText(customText ?? textToSpeak);
    },
    [speakText, textToSpeak]
  );

  const toggleVoice = useCallback(() => {
    if (isVoiceActiveRef.current) {
      stopVoice();
    } else {
      startVoice();
    }
  }, [startVoice, stopVoice]);

  const stopMic = useCallback(() => {
    isMicActiveRef.current = false;
    setIsMicActive(false);
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore stop errors
    }
  }, []);

  const toggleMic = useCallback(() => {
    const win = window as unknown as {
      SpeechRecognition?: SpeechRecognitionCtor;
      webkitSpeechRecognition?: SpeechRecognitionCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRec) {
      showToast(VOICE_STATUS_MESSAGES[lang].micUnsupported);
      return;
    }

    if (isMicActiveRef.current) {
      stopMic();
      return;
    }

    try {
      const recognition = new SpeechRec();
      recognition.lang = speechLang;
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.onresult = (event) => {
        const last = event.results[event.results.length - 1];
        if (last && last[0]) {
          onCommandRef.current(last[0].transcript, {
            isVoiceActive: isVoiceActiveRef.current,
            startVoice,
            stopVoice,
            showToast,
          });
        }
      };
      recognition.onerror = () => {
        stopMic();
      };
      recognition.onend = () => {
        if (isMicActiveRef.current) {
          try {
            recognition.start();
          } catch {
            stopMic();
          }
        }
      };
      recognition.start();
      recognitionRef.current = recognition;
      isMicActiveRef.current = true;
      setIsMicActive(true);
      showToast(listenPrompt);
    } catch {
      stopMic();
      showToast(VOICE_STATUS_MESSAGES[lang].micUnavailable);
    }
  }, [lang, listenPrompt, showToast, speechLang, startVoice, stopMic, stopVoice]);

  // Stop active voice/mic if language switches so old language speech stops cleanly
  useEffect(() => {
    if (isVoiceActiveRef.current) {
      stopVoice();
    }
    if (isMicActiveRef.current) {
      stopMic();
    }
  }, [lang, stopMic, stopVoice]);

  useEffect(() => {
    return () => {
      stopVoice();
      stopMic();
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [stopMic, stopVoice]);

  return {
    isVoiceActive,
    isVoiceLoading,
    isMicActive,
    toastMessage,
    toggleVoice,
    startVoice,
    stopVoice,
    speakText,
    toggleMic,
    showToast,
  };
}
