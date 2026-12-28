import { useCallback, useEffect, useRef, useState } from 'react';
import { MELODY_PRESETS, MelodyId, rhymeMusicEngine } from '../utils/rhymeMusicEngine';

export interface TeacherContext {
  childName: string;
  activity: string;
  detail?: string;
}

export interface UseTeacherVoiceReturn {
  teacherMessage: string;
  lastTranscript: string | null;
  isLoading: boolean;
  isSpeaking: boolean;
  isPlayingMusic: boolean;
  musicEnabled: boolean;
  setMusicEnabled: (enabled: boolean) => void;
  isRecording: boolean;
  speechLevel: number;
  error: string | null;
  clearError: () => void;
  setLocalCaption: (text: string) => void;
  speakText: (text: string, style?: string) => Promise<void>;
  singWithMusic: (text: string, melodyId: MelodyId, styleOverride?: string) => Promise<void>;
  playMelodyOnly: (melodyId: MelodyId, caption?: string) => void;
  askTeacher: (prompt: string, context: TeacherContext) => Promise<void>;
  startRecording: (context: TeacherContext) => Promise<void>;
  stopRecording: () => void;
  stopAudio: () => void;
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result;
      if (typeof result !== 'string') {
        reject(new Error('Could not read recorded audio.'));
        return;
      }
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.onerror = () => reject(new Error('Could not read recorded audio.'));
    reader.readAsDataURL(blob);
  });
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

export function useTeacherVoice(initialMessage: string): UseTeacherVoiceReturn {
  const [teacherMessage, setTeacherMessage] = useState(initialMessage);
  const [lastTranscript, setLastTranscript] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [musicEnabled, setMusicEnabledState] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [speechLevel, setSpeechLevel] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);
  const meterRafRef = useRef<number | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<BlobPart[]>([]);
  const autoStopTimerRef = useRef<number | null>(null);
  const activeContextRef = useRef<TeacherContext>({ childName: 'Mia', activity: 'Home' });
  const musicEnabledRef = useRef(true);
  const playbackEpochRef = useRef(0);

  const stopAudio = useCallback(() => {
    playbackEpochRef.current += 1;
    rhymeMusicEngine.stop();
    setIsPlayingMusic(false);

    if (meterRafRef.current !== null) {
      cancelAnimationFrame(meterRafRef.current);
      meterRafRef.current = null;
    }
    if (sourceNodeRef.current) {
      try {
        sourceNodeRef.current.stop();
        sourceNodeRef.current.disconnect();
      } catch {
        // Ignore already-stopped source nodes
      }
      sourceNodeRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
      audioRef.current = null;
    }
    setSpeechLevel(0);
    setIsSpeaking(false);
  }, []);

  const setMusicEnabled = useCallback((enabled: boolean) => {
    musicEnabledRef.current = enabled;
    setMusicEnabledState(enabled);
    if (!enabled) {
      rhymeMusicEngine.stop();
      setIsPlayingMusic(false);
    }
  }, []);

  const playBase64Wav = useCallback(
    async (base64: string, mimeType = 'audio/wav', onPlaybackStart?: () => void) => {
      stopAudio();
      const myEpoch = playbackEpochRef.current;

      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

        if (AudioCtx) {
          if (!audioCtxRef.current) {
            audioCtxRef.current = new AudioCtx();
          }
          const ctx = audioCtxRef.current;
          if (ctx.state === 'suspended') {
            await ctx.resume();
          }

          const buffer = await ctx.decodeAudioData(base64ToArrayBuffer(base64));
          if (playbackEpochRef.current !== myEpoch) return;

          const source = ctx.createBufferSource();
          source.buffer = buffer;

          const analyser = ctx.createAnalyser();
          analyser.fftSize = 256;
          const timeData = new Uint8Array(analyser.frequencyBinCount);

          source.connect(analyser);
          analyser.connect(ctx.destination);

          sourceNodeRef.current = source;
          setIsSpeaking(true);

          let lastEmit = 0;
          const tickMeter = (now: number) => {
            if (!sourceNodeRef.current) return;
            if (now - lastEmit >= 55) {
              lastEmit = now;
              analyser.getByteTimeDomainData(timeData);
              let sum = 0;
              for (let i = 0; i < timeData.length; i++) {
                const v = (timeData[i] - 128) / 128;
                sum += v * v;
              }
              const rms = Math.sqrt(sum / timeData.length);
              const normalized = Math.min(1, Math.max(0, rms * 4.5));
              setSpeechLevel(normalized);
            }
            meterRafRef.current = requestAnimationFrame(tickMeter);
          };

          source.onended = () => {
            if (sourceNodeRef.current === source) {
              stopAudio();
            }
          };

          onPlaybackStart?.();
          source.start(0);
          meterRafRef.current = requestAnimationFrame(tickMeter);
          return;
        }
      } catch {
        // Fallback to standard HTMLAudioElement below
      }

      if (playbackEpochRef.current !== myEpoch) return;

      const audio = new Audio(`data:${mimeType};base64,${base64}`);
      audioRef.current = audio;
      audio.onended = () => {
        if (audioRef.current === audio) {
          stopAudio();
        }
      };
      audio.onerror = () => {
        if (audioRef.current === audio) {
          stopAudio();
        }
      };
      setIsSpeaking(true);
      setSpeechLevel(0.6);
      try {
        onPlaybackStart?.();
        await audio.play();
      } catch {
        stopAudio();
      }
    },
    [stopAudio]
  );

  const speakText = useCallback(
    async (text: string, style?: string) => {
      const requestEpoch = ++playbackEpochRef.current;
      setTeacherMessage(text);
      setError(null);
      setIsLoading(true);
      try {
        const res = await fetch('/api/teacher/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, style, singMode: false }),
        });
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || 'Could not generate teacher voice.');
        }
        if (playbackEpochRef.current !== requestEpoch) return;
        if (data.audioBase64) {
          await playBase64Wav(data.audioBase64, data.mimeType || 'audio/wav');
        }
      } catch (err) {
        if (playbackEpochRef.current === requestEpoch) {
          const msg = err instanceof Error ? err.message : 'Unable to reach teacher voice.';
          setError(msg);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [playBase64Wav]
  );

  const singWithMusic = useCallback(
    async (text: string, melodyId: MelodyId, styleOverride?: string) => {
      const requestEpoch = ++playbackEpochRef.current;
      const preset = MELODY_PRESETS[melodyId] || MELODY_PRESETS.twinkle;
      const combinedStyle = styleOverride
        ? `${preset.singingStyle}. ${styleOverride}`
        : preset.singingStyle;

      setTeacherMessage(text);
      setError(null);
      setIsLoading(true);
      try {
        const res = await fetch('/api/teacher/speak', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, style: combinedStyle, singMode: true }),
        });
        const data = (await res.json()) as {
          audioBase64?: string;
          mimeType?: string;
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || 'Could not generate singing voice.');
        }
        if (playbackEpochRef.current !== requestEpoch) return;
        if (data.audioBase64) {
          await playBase64Wav(data.audioBase64, data.mimeType || 'audio/wav', () => {
            if (musicEnabledRef.current) {
              rhymeMusicEngine.start(melodyId, { volume: 0.2, loop: true });
              setIsPlayingMusic(true);
            }
          });
        }
      } catch (err) {
        if (playbackEpochRef.current === requestEpoch) {
          const msg = err instanceof Error ? err.message : 'Unable to reach singing teacher.';
          setError(msg);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [playBase64Wav]
  );

  const playMelodyOnly = useCallback(
    (melodyId: MelodyId, caption?: string) => {
      stopAudio();
      const preset = MELODY_PRESETS[melodyId] || MELODY_PRESETS.twinkle;
      setError(null);
      setTeacherMessage(
        caption || `Listen to the gentle tune for "${preset.label}" and hum or sing along!`
      );
      setIsPlayingMusic(true);
      rhymeMusicEngine.start(melodyId, {
        volume: 0.48,
        loop: false,
        onEnded: () => {
          setIsPlayingMusic(false);
        },
      });
    },
    [stopAudio]
  );

  const askTeacher = useCallback(
    async (prompt: string, context: TeacherContext) => {
      const requestEpoch = ++playbackEpochRef.current;
      setError(null);
      setIsLoading(true);
      try {
        const res = await fetch('/api/teacher/respond', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, context, includeAudio: true }),
        });
        const data = (await res.json()) as {
          replyText?: string;
          audioBase64?: string | null;
          mimeType?: string | null;
          audioError?: string | null;
          error?: string;
        };
        if (!res.ok) {
          throw new Error(data.error || 'Teacher could not answer right now.');
        }
        if (playbackEpochRef.current !== requestEpoch) return;
        if (data.replyText) {
          setTeacherMessage(data.replyText);
        }
        if (data.audioError) {
          setError(data.audioError);
        }
        if (data.audioBase64) {
          await playBase64Wav(data.audioBase64, data.mimeType || 'audio/wav');
        }
      } catch (err) {
        if (playbackEpochRef.current === requestEpoch) {
          const msg = err instanceof Error ? err.message : 'Teacher could not answer right now.';
          setError(msg);
        }
      } finally {
        setIsLoading(false);
      }
    },
    [playBase64Wav]
  );

  const cleanupStream = useCallback(() => {
    if (autoStopTimerRef.current !== null) {
      window.clearTimeout(autoStopTimerRef.current);
      autoStopTimerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  const stopRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  }, []);

  const startRecording = useCallback(
    async (context: TeacherContext) => {
      setError(null);
      stopAudio();
      activeContextRef.current = context;

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setError('Microphone is not supported in this browser. Try tapping a question below.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        streamRef.current = stream;
        chunksRef.current = [];

        const preferredMime = MediaRecorder.isTypeSupported('audio/webm')
          ? 'audio/webm'
          : MediaRecorder.isTypeSupported('audio/mp4')
          ? 'audio/mp4'
          : '';

        const recorder = preferredMime
          ? new MediaRecorder(stream, { mimeType: preferredMime })
          : new MediaRecorder(stream);

        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            chunksRef.current.push(ev.data);
          }
        };

        recorder.onstop = async () => {
          cleanupStream();
          setIsRecording(false);
          const blob = new Blob(chunksRef.current, {
            type: recorder.mimeType || 'audio/webm',
          });
          if (blob.size < 250) {
            setError('I did not catch that. Try holding or speaking a little closer.');
            return;
          }
          setIsLoading(true);
          try {
            const base64 = await blobToBase64(blob);
            const res = await fetch('/api/teacher/ask-audio', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                audioBase64: base64,
                mimeType: blob.type || 'audio/webm',
                context: activeContextRef.current,
              }),
            });
            const data = (await res.json()) as {
              transcript?: string;
              replyText?: string;
              audioBase64?: string | null;
              mimeType?: string | null;
              audioError?: string | null;
              error?: string;
            };
            if (!res.ok) {
              throw new Error(data.error || 'Could not process voice message.');
            }
            if (data.transcript) setLastTranscript(data.transcript);
            if (data.replyText) setTeacherMessage(data.replyText);
            if (data.audioError) setError(data.audioError);
            if (data.audioBase64) {
              await playBase64Wav(data.audioBase64, data.mimeType || 'audio/wav');
            }
          } catch (err) {
            const msg = err instanceof Error ? err.message : 'Could not process voice message.';
            setError(msg);
          } finally {
            setIsLoading(false);
          }
        };

        recorder.start();
        setIsRecording(true);
        autoStopTimerRef.current = window.setTimeout(() => {
          if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
            mediaRecorderRef.current.stop();
          }
        }, 7000);
      } catch {
        cleanupStream();
        setIsRecording(false);
        setError('Microphone access was blocked. You can still tap any prompt card to talk with Ms. Clover.');
      }
    },
    [cleanupStream, playBase64Wav, stopAudio]
  );

  useEffect(() => {
    return () => {
      stopAudio();
      cleanupStream();
    };
  }, [cleanupStream, stopAudio]);

  return {
    teacherMessage,
    lastTranscript,
    isLoading,
    isSpeaking,
    isPlayingMusic,
    musicEnabled,
    setMusicEnabled,
    isRecording,
    speechLevel,
    error,
    clearError: () => setError(null),
    setLocalCaption: setTeacherMessage,
    speakText,
    singWithMusic,
    playMelodyOnly,
    askTeacher,
    startRecording,
    stopRecording,
    stopAudio,
  };
}
