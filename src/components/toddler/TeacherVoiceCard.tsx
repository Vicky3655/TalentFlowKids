import React from 'react';
import { Mic, Music, Square, Volume2 } from 'lucide-react';
import { TeacherContext, UseTeacherVoiceReturn } from '../../hooks/useTeacherVoice';
import { AnimatedTeacherAvatar, TeacherAvatarMode } from './AnimatedTeacherAvatar';

export interface TeacherQuickPrompt {
  label: string;
  prompt: string;
  onSelect?: () => void;
}

interface TeacherVoiceCardProps {
  voice: UseTeacherVoiceReturn;
  context: TeacherContext;
  quickPrompts: TeacherQuickPrompt[];
  dyslexiaFont?: boolean;
  reduceMotion?: boolean;
  celebrating?: boolean;
  onTapTeacher?: () => void;
}

export const TeacherVoiceCard: React.FC<TeacherVoiceCardProps> = ({
  voice,
  context,
  quickPrompts,
  dyslexiaFont = false,
  reduceMotion = false,
  celebrating = false,
  onTapTeacher,
}) => {
  const handleMicToggle = () => {
    if (voice.isRecording) {
      voice.stopRecording();
    } else {
      voice.startRecording(context);
    }
  };

  const avatarMode: TeacherAvatarMode = voice.isRecording
    ? 'listening'
    : voice.isLoading
    ? 'thinking'
    : voice.isSpeaking && voice.isPlayingMusic
    ? 'singing'
    : voice.isSpeaking
    ? 'speaking'
    : celebrating
    ? 'celebrating'
    : 'idle';

  const isAudioActive = voice.isSpeaking || voice.isPlayingMusic;

  return (
    <aside
      aria-label="Ms. Clover Teacher Voice Assistant"
      className="flex flex-col justify-between rounded-[24px] border-2 border-[#C7DCFF] bg-white p-4 sm:p-5"
    >
      <div>
        {/* Animated Living Teacher Stage */}
        <AnimatedTeacherAvatar
          mode={avatarMode}
          isMusicPlaying={voice.isPlayingMusic}
          speechLevel={voice.speechLevel}
          reduceMotion={reduceMotion}
          onTapTeacher={onTapTeacher}
        />

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-[#10213F]">Ms. Clover</h2>
            <p className="text-xs font-medium text-[#4A5B78]">
              {voice.isRecording
                ? 'Listening gently…'
                : voice.isLoading
                ? 'Getting ready…'
                : voice.isSpeaking && voice.isPlayingMusic
                ? 'Singing with music'
                : voice.isPlayingMusic
                ? 'Playing melody'
                : voice.isSpeaking
                ? 'Speaking softly'
                : 'Your garden teacher'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => voice.setMusicEnabled(!voice.musicEnabled)}
            aria-pressed={voice.musicEnabled}
            className={`inline-flex h-9 items-center gap-1.5 rounded-xl border px-3 text-xs font-bold transition-colors ${
              voice.musicEnabled
                ? 'border-[#B6E8CA] bg-[#E3F6EA] text-[#187A41]'
                : 'border-slate-200 bg-[#F5F8FC] text-[#4A5B78]'
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            {voice.musicEnabled ? 'Music On' : 'Music Off'}
          </button>
        </div>

        {/* Teacher Speech Caption Bubble */}
        <div
          className="mt-3 rounded-2xl bg-[#F5F8FC] p-4"
          style={{ fontFamily: dyslexiaFont ? 'var(--font-dyslexia)' : 'var(--font-sans)' }}
        >
          {voice.lastTranscript && (
            <p className="mb-1.5 text-xs font-medium text-[#4A5B78]">
              You said: “{voice.lastTranscript}”
            </p>
          )}
          <p className="text-sm font-medium leading-relaxed text-[#10213F] sm:text-base">
            {voice.teacherMessage}
          </p>
        </div>

        {voice.error && (
          <div className="mt-3 flex items-start justify-between gap-3 rounded-2xl border border-[#CBD5E1] bg-[#F5F8FC] px-3.5 py-2.5 text-xs text-[#10213F]">
            <span>{voice.error}</span>
            <button
              type="button"
              onClick={voice.clearError}
              className="shrink-0 font-semibold text-[#1F6FEB] hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}
      </div>

      {/* Balanced 2-Column Touch Controls Across Mobile, Tablet, and Desktop */}
      <div className="mt-4 flex flex-col gap-3">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleMicToggle}
            disabled={voice.isLoading}
            className={`flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl px-3 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB] disabled:opacity-60 sm:text-sm ${
              voice.isRecording
                ? 'bg-[#187A41] text-white'
                : 'bg-[#1F6FEB] text-white hover:bg-[#0A2A66]'
            }`}
          >
            {voice.isRecording ? (
              <>
                <Square className="h-4 w-4 shrink-0 fill-current" />
                <span>Done</span>
              </>
            ) : (
              <>
                <Mic className="h-4 w-4 shrink-0" />
                <span>Talk to teacher</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() =>
              isAudioActive ? voice.stopAudio() : voice.speakText(voice.teacherMessage)
            }
            disabled={voice.isLoading || voice.isRecording}
            className="flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl border-2 border-[#1F6FEB] bg-white px-3 text-xs font-bold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB] disabled:opacity-60 sm:text-sm"
          >
            <Volume2 className="h-4 w-4 shrink-0" />
            <span>
              {voice.isSpeaking && voice.isPlayingMusic
                ? 'Pause song'
                : isAudioActive
                ? 'Pause'
                : 'Hear teacher'}
            </span>
          </button>
        </div>

        {/* Gentle Quick Prompts in Aligned Grid */}
        <div>
          <p className="mb-1.5 text-xs font-medium text-[#4A5B78]">Ask or play with Ms. Clover:</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-1">
            {quickPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={voice.isLoading || voice.isRecording}
                onClick={() =>
                  item.onSelect ? item.onSelect() : voice.askTeacher(item.prompt, context)
                }
                className="flex min-h-[46px] w-full items-center justify-start rounded-xl border border-slate-200 bg-[#F5F8FC] px-3.5 py-2 text-left text-xs font-semibold text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#E3EEFF] disabled:opacity-50 sm:text-sm"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};
