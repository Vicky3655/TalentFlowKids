import {
  ApiRequest,
  ApiResponse,
  ensurePostMethod,
  extractApiError,
  getTtsClient,
  parseJsonBody,
  synthesizeTeacherSpeech,
} from '../_lib/teacher.js';

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (!ensurePostMethod(req, res)) return;

  try {
    const body = parseJsonBody(req);
    const text = typeof body.text === 'string' ? body.text : '';
    const style = typeof body.style === 'string' ? body.style.slice(0, 300) : undefined;
    const singMode = Boolean(body.singMode);

    if (!text.trim()) {
      res.status(400).json({ error: 'Text is required for teacher speech.' });
      return;
    }

    const cleanText = text.trim().slice(0, 2400);
    const ttsAi = getTtsClient();
    const audioBase64 = await synthesizeTeacherSpeech(ttsAi, cleanText, style, singMode);

    if (!audioBase64) {
      res.status(502).json({ error: 'Teacher voice did not return audio data.' });
      return;
    }

    res.status(200).json({ audioBase64, mimeType: 'audio/wav' });
  } catch (err) {
    const { status, message } = extractApiError(err);
    res.status(status).json({ error: message });
  }
}
