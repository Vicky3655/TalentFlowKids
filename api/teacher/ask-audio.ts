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
    const audioBase64 = typeof body.audioBase64 === 'string' ? body.audioBase64 : '';
    const mimeType = typeof body.mimeType === 'string' ? body.mimeType : '';
    const context =
      body.context && typeof body.context === 'object'
        ? (body.context as TeacherContext)
        : undefined;

    if (!audioBase64) {
      res.status(400).json({ error: 'Recorded audio is required.' });
      return;
    }

    const safeMime = mimeType.startsWith('audio/')
      ? mimeType.split(';')[0]
      : 'audio/webm';

    const ai = getGeminiClient();

    const transcriptRes = await ai.models.generateContent({
      model: 'gemini-3.5-transcribe',
      contents: {
        parts: [
          { inlineData: { mimeType: safeMime, data: audioBase64 } },
          {
            text: 'Transcribe what this young child or parent said accurately. Return only the spoken words.',
          },
        ],
      },
    });

    const transcript = (transcriptRes.text || '').trim();
    const childPrompt = transcript || 'The child tapped the microphone to say hello.';

    const replyText =
      (await generateTeacherReply(ai, childPrompt, context)) ||
      'Hello! I am right here with you.';

    let teacherAudioBase64: string | null = null;
    let audioError: string | null = null;

    try {
      const ttsAi = getTtsClient();
      teacherAudioBase64 = await synthesizeTeacherSpeech(ttsAi, replyText);
    } catch (ttsErr) {
      audioError = extractApiError(ttsErr).message;
    }

    res.status(200).json({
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
}
