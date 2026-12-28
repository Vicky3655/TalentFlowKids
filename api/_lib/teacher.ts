import { GoogleGenAI, ThinkingLevel } from '@google/genai';

export interface ApiRequest {
  method?: string;
  body?: unknown;
}

export interface ApiResponse {
  setHeader: (name: string, value: string | string[]) => void;
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
}

export interface TeacherContext {
  childName?: string;
  activity?: string;
  detail?: string;
}

export function ensurePostMethod(req: ApiRequest, res: ApiResponse): boolean {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    res.status(405).json({ error: 'Method not allowed. Use POST.' });
    return false;
  }
  return true;
}

export function parseJsonBody(req: ApiRequest): Record<string, unknown> {
  const raw = req.body;
  if (!raw) return {};
  if (typeof raw === 'string') {
    try {
      const parsed = JSON.parse(raw) as unknown;
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  if (typeof Buffer !== 'undefined' && Buffer.isBuffer(raw)) {
    try {
      const parsed = JSON.parse(raw.toString('utf8')) as unknown;
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }
  return typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
}

export function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY is not configured in environment variables.');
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

export function getTtsClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    const err = new Error('GEMINI_API_KEY is not configured in environment variables.');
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

export function buildTeacherInstruction(
  childName = 'Mia',
  activity = 'Home',
  detail = ''
): string {
  const safeName = typeof childName === 'string' && childName.trim() ? childName.trim().slice(0, 60) : 'Mia';
  const safeActivity = typeof activity === 'string' && activity.trim() ? activity.trim().slice(0, 80) : 'Home';
  const safeDetail = typeof detail === 'string' && detail.trim() ? detail.trim().slice(0, 160) : '';

  return [
    `You are Ms. Clover, a gentle, warm, patient preschool teacher speaking with a 3-year-old learner named ${safeName} inside the Talent Farm Toddler app.`,
    `Current learning screen: ${safeActivity}${safeDetail ? ` (${safeDetail})` : ''}.`,
    'Speak in 1 to 2 very short, simple, encouraging sentences (under 30 words total).',
    'Use kind everyday words a toddler loves, celebrate gentle effort, never scold or rush, and avoid emojis or markdown formatting.',
  ].join(' ');
}

export async function generateTeacherReply(
  ai: GoogleGenAI,
  prompt: string,
  context?: TeacherContext
): Promise<string> {
  const textResponse = await ai.models.generateContent({
    model: 'gemini-4-hydrogen',
    contents: prompt,
    config: {
      systemInstruction: buildTeacherInstruction(
        context?.childName,
        context?.activity,
        context?.detail
      ),
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
    },
  });
  return (textResponse.text || '').trim();
}

export async function synthesizeTeacherSpeech(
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

export function extractApiError(err: unknown): { status: number; message: string } {
  const anyErr = err as { status?: number; statusCode?: number; message?: string };
  const status = anyErr?.statusCode || anyErr?.status || 500;
  const rawMessage = anyErr?.message || 'Unable to reach Gemini voice teacher right now.';
  return {
    status: typeof status === 'number' && status >= 400 && status < 600 ? status : 500,
    message: rawMessage,
  };
}
