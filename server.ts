import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT) || 3000;

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY is not configured in Settings > Secrets.');
    (err as Error & { statusCode?: number }).statusCode = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getTtsClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY is not configured in Settings > Secrets.');
    (err as Error & { statusCode?: number }).statusCode = 500;
    throw err;
  }
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function buildTeacherInstruction(childName = 'Mia', activity = 'Home', detail = ''): string {
  return [
    `You are Ms. Clover, a gentle, warm, patient preschool teacher speaking with a 3-year-old learner named ${childName} inside the Talent Farm Toddler app.`,
    `Current learning screen: ${activity}${detail ? ` (${detail})` : ''}.`,
    'Speak in 1 to 2 very short, simple, encouraging sentences (under 30 words total).',
    'Use kind everyday words a toddler loves, celebrate gentle effort, never scold or rush, and avoid emojis or markdown formatting.',
  ].join(' ');
}

async function synthesizeTeacherSpeech(
  ttsAi: GoogleGenAI,
  text: string,
  style?: string,
  singMode = false
): Promise<string | null> {
  const defaultStyle = singMode
    ? 'Warm, joyful soprano preschool teacher singing a nursery rhyme smoothly in tune with gentle melodic rhythm'
    : 'Warm, calm, gentle preschool teacher speaking slowly and clearly to a toddler';

  const requestForModel = async (model: string) =>
    ttsAi.models.generateContent({
      model,
      contents: [
        {
          role: 'user',
          parts: [
            {
              text,
              speechMetadata: {
                style: style || defaultStyle,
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

  let response;
  if (singMode) {
    try {
      response = await requestForModel('gemini-3.8-flash-tts');
    } catch {
      response = await requestForModel('gemini-3.8-flash-lite-tts');
    }
  } else {
    response = await requestForModel('gemini-3.8-flash-lite-tts');
  }

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  return base64Audio ?? null;
}

function extractApiError(err: unknown): { status: number; message: string } {
  const anyErr = err as { status?: number; statusCode?: number; message?: string };
  const status = anyErr?.statusCode || anyErr?.status || 500;
  const rawMessage = anyErr?.message || 'Unable to reach Gemini voice teacher right now.';
  return { status: typeof status === 'number' && status >= 400 && status < 600 ? status : 500, message: rawMessage };
}

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '10mb' }));

  app.post('/api/teacher/speak', async (req, res) => {
    try {
      const { text, style, singMode } = req.body as {
        text?: string;
        style?: string;
        singMode?: boolean;
      };
      if (!text || typeof text !== 'string' || !text.trim()) {
        res.status(400).json({ error: 'Text is required for teacher speech.' });
        return;
      }
      const cleanText = text.trim().slice(0, 2400);
      const ttsAi = getTtsClient();
      const audioBase64 = await synthesizeTeacherSpeech(ttsAi, cleanText, style, Boolean(singMode));
      if (!audioBase64) {
        res.status(502).json({ error: 'Teacher voice did not return audio data.' });
        return;
      }
      res.json({ audioBase64, mimeType: 'audio/wav' });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/teacher/respond', async (req, res) => {
    try {
      const { prompt, context, includeAudio = true } = req.body as {
        prompt?: string;
        context?: { childName?: string; activity?: string; detail?: string };
        includeAudio?: boolean;
      };
      if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
        res.status(400).json({ error: 'A prompt is required.' });
        return;
      }

      const ai = getGeminiClient();
      const textResponse = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt.trim().slice(0, 500),
        config: {
          systemInstruction: buildTeacherInstruction(
            context?.childName,
            context?.activity,
            context?.detail
          ),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = (textResponse.text || 'You are doing wonderfully. Let us take a look together!').trim();
      let audioBase64: string | null = null;
      let audioError: string | null = null;

      if (includeAudio) {
        try {
          const ttsAi = getTtsClient();
          audioBase64 = await synthesizeTeacherSpeech(ttsAi, replyText);
        } catch (ttsErr) {
          audioError = extractApiError(ttsErr).message;
        }
      }

      res.json({
        replyText,
        audioBase64,
        mimeType: audioBase64 ? 'audio/wav' : null,
        audioError,
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post('/api/teacher/ask-audio', async (req, res) => {
    try {
      const { audioBase64, mimeType, context } = req.body as {
        audioBase64?: string;
        mimeType?: string;
        context?: { childName?: string; activity?: string; detail?: string };
      };
      if (!audioBase64 || typeof audioBase64 !== 'string') {
        res.status(400).json({ error: 'Recorded audio is required.' });
        return;
      }

      const safeMime = typeof mimeType === 'string' && mimeType.startsWith('audio/')
        ? mimeType.split(';')[0]
        : 'audio/webm';

      const ai = getGeminiClient();

      const transcriptRes = await ai.models.generateContent({
        model: 'gemini-3.5-transcribe',
        contents: {
          parts: [
            { inlineData: { mimeType: safeMime, data: audioBase64 } },
            { text: 'Transcribe what this young child or parent said accurately. Return only the spoken words.' },
          ],
        },
      });

      const transcript = (transcriptRes.text || '').trim();
      const childPrompt = transcript || 'The child tapped the microphone to say hello.';

      const replyRes = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: childPrompt,
        config: {
          systemInstruction: buildTeacherInstruction(
            context?.childName,
            context?.activity,
            context?.detail
          ),
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = (replyRes.text || 'Hello! I am right here with you.').trim();
      let teacherAudioBase64: string | null = null;
      let audioError: string | null = null;

      try {
        const ttsAi = getTtsClient();
        teacherAudioBase64 = await synthesizeTeacherSpeech(ttsAi, replyText);
      } catch (ttsErr) {
        audioError = extractApiError(ttsErr).message;
      }

      res.json({
        transcript,
        replyText,
        audioBase64: teacherAudioBase64,
        mimeType: teacherAudioBase64 ? 'audio/wav' : null,
        audioError,
      });
    } catch (err) {
      const { status, message } = extractApiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Talent Farm server listening on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
