import {
  ApiRequest,
  ApiResponse,
  TeacherContext,
  ensurePostMethod,
  extractApiError,
  generateTeacherReply,
  getGeminiClient,
  getTtsClient,
  parseJsonBody,
  synthesizeTeacherSpeech,
} from '../_lib/teacher.js';

export default async function handler(req: ApiRequest, res: ApiResponse): Promise<void> {
  if (!ensurePostMethod(req, res)) return;

  try {
    const body = parseJsonBody(req);
    const prompt = typeof body.prompt === 'string' ? body.prompt : '';
    const context =
      body.context && typeof body.context === 'object'
        ? (body.context as TeacherContext)
        : undefined;
    const includeAudio = body.includeAudio !== false;

    if (!prompt.trim()) {
      res.status(400).json({ error: 'A prompt is required.' });
      return;
    }

    const ai = getGeminiClient();
    const replyText =
      (await generateTeacherReply(ai, prompt.trim().slice(0, 500), context)) ||
      'You are doing wonderfully. Let us take a look together!';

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

    res.status(200).json({
      replyText,
      audioBase64,
      mimeType: audioBase64 ? 'audio/wav' : null,
      audioError,
    });
  } catch (err) {
    const { status, message } = extractApiError(err);
    res.status(status).json({ error: message });
  }
}
