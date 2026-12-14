import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';
import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';

type SupportedLang = 'it' | 'en' | 'fr' | 'de';

const PORT = Number(process.env.PORT || 3000);
const MAX_TEXT_LENGTH = 2000;
const MAX_CACHE_ENTRIES = 80;

const STYLE_BY_LANG: Record<SupportedLang, string> = {
  it: "Warm, refined Italian maître d'hôtel and sommelier presenting a New Year's Eve gourmet menu with natural expressive warmth, authentic Italian pronunciation, and clear pacing.",
  en: "Warm, refined hospitality host presenting an Italian New Year's Eve gourmet menu in fluent, natural English with welcoming elegance and clear pacing.",
  fr: "Warm, refined French-speaking gastronomy host presenting an Italian New Year's Eve gourmet menu in fluent, natural French with elegant pacing.",
  de: "Warm, refined German-speaking hospitality host presenting an Italian New Year's Eve gourmet menu in fluent, natural German with warm clarity and natural pacing.",
};

// Dedicated v1beta client for Gemini 3.8 TTS (SDK 3.x defaults to v1).
const ttsAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

interface CachedAudio {
  buffer: Buffer;
  mimeType: string;
}

const audioCache = new Map<string, CachedAudio>();
const inFlightRequests = new Map<string, Promise<CachedAudio>>();

function isSupportedLang(value: unknown): value is SupportedLang {
  return value === 'it' || value === 'en' || value === 'fr' || value === 'de';
}

function cacheAudio(key: string, entry: CachedAudio) {
  if (audioCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = audioCache.keys().next().value;
    if (oldestKey) {
      audioCache.delete(oldestKey);
    }
  }
  audioCache.set(key, entry);
}

async function synthesizeSpeech(text: string, lang: SupportedLang): Promise<CachedAudio> {
  if (!ttsAi) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    (err as Error & { status?: number }).status = 503;
    throw err;
  }

  const response = await ttsAi.models.generateContent({
    model: 'gemini-3.8-flash-lite-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text,
            speechMetadata: {
              style: STYLE_BY_LANG[lang],
            },
          },
        ],
      },
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: 'Kore' },
        },
      },
    },
  });

  const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inlineData?.data) {
    throw new Error('Gemini TTS did not return audio data.');
  }

  return {
    buffer: Buffer.from(inlineData.data, 'base64'),
    mimeType: inlineData.mimeType || 'audio/wav',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/tts', async (req, res) => {
    const rawText = typeof req.body?.text === 'string' ? req.body.text.trim() : '';
    const lang: SupportedLang = isSupportedLang(req.body?.lang) ? req.body.lang : 'it';

    if (!rawText) {
      res.status(400).json({ error: 'Text is required for speech generation.' });
      return;
    }

    const text = rawText.slice(0, MAX_TEXT_LENGTH);
    const cacheKey = `${lang}:${text}`;

    try {
      let cached = audioCache.get(cacheKey);
      if (!cached) {
        let pending = inFlightRequests.get(cacheKey);
        if (!pending) {
          pending = synthesizeSpeech(text, lang).finally(() => {
            inFlightRequests.delete(cacheKey);
          });
          inFlightRequests.set(cacheKey, pending);
        }
        cached = await pending;
        cacheAudio(cacheKey, cached);
      }

      res.setHeader('Content-Type', cached.mimeType);
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.send(cached.buffer);
    } catch (error) {
      const status =
        typeof (error as { status?: number })?.status === 'number'
          ? (error as { status: number }).status
          : 502;
      const message =
        error instanceof Error ? error.message : 'Unable to generate natural speech.';
      console.error('[TTS Error]', message);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(import.meta.dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Stappo server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
