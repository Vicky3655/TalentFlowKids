import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export type TeacherAvatarMode =
  | 'idle'
  | 'listening'
  | 'thinking'
  | 'speaking'
  | 'singing'
  | 'celebrating';

interface AnimatedTeacherAvatarProps {
  mode: TeacherAvatarMode;
  isMusicPlaying?: boolean;
  speechLevel?: number;
  reduceMotion?: boolean;
  onTapTeacher?: () => void;
}

export const AnimatedTeacherAvatar: React.FC<AnimatedTeacherAvatarProps> = ({
  mode,
  isMusicPlaying = false,
  speechLevel = 0,
  reduceMotion = false,
  onTapTeacher,
}) => {
  const [blinking, setBlinking] = useState(false);
  const [walkPhase, setWalkPhase] = useState<'center' | 'right' | 'left'>('center');

  // Natural gentle eye blink
  useEffect(() => {
    if (reduceMotion) return;
    const interval = window.setInterval(() => {
      setBlinking(true);
      window.setTimeout(() => setBlinking(false), 150);
    }, 3600);
    return () => window.clearInterval(interval);
  }, [reduceMotion]);

  // Gentle side-to-side movement when idle
  useEffect(() => {
    if (reduceMotion || mode !== 'idle' || isMusicPlaying) {
      setWalkPhase('center');
      return;
    }
    const sequence: ('center' | 'right' | 'center' | 'left')[] = ['right', 'center', 'left', 'center'];
    let idx = 0;
    const timer = window.setInterval(() => {
      setWalkPhase(sequence[idx % sequence.length]);
      idx += 1;
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isMusicPlaying, mode, reduceMotion]);

  const moveX =
    mode !== 'idle' || isMusicPlaying || reduceMotion
      ? 0
      : walkPhase === 'right'
      ? 36
      : walkPhase === 'left'
      ? -36
      : 0;

  const isMoving = mode === 'idle' && !isMusicPlaying && !reduceMotion && walkPhase !== 'center';
  const isSingingOrMusic = mode === 'singing' || isMusicPlaying;
  const isVoiceActive = mode === 'speaking' || mode === 'singing';

  // Mouth openness synced to live WAV audio RMS (0..1)
  const mouthOpen = isVoiceActive ? Math.max(0.2, Math.min(1, speechLevel)) : 0;

  return (
    <button
      type="button"
      onClick={onTapTeacher}
      aria-label="Friendly Teacher Avatar — tap to say hello"
      className="group relative block h-[204px] w-full cursor-pointer overflow-hidden rounded-[24px] border-2 border-[#C7DCFF] bg-[#E3EEFF] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB]"
    >
      {/* Calm Meadow & Sky Backdrop */}
      <svg
        viewBox="0 0 380 204"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <g opacity="0.85">
          <ellipse cx="64" cy="40" rx="26" ry="12" fill="#FFFFFF" />
          <ellipse cx="82" cy="36" rx="18" ry="11" fill="#FFFFFF" />
          <ellipse cx="308" cy="48" rx="28" ry="12" fill="#FFFFFF" />
          <ellipse cx="326" cy="44" rx="16" ry="10" fill="#FFFFFF" />
        </g>
        <path d="M0 162 Q190 138 380 162 L380 204 L0 204 Z" fill="#E3F6EA" />
        <path d="M0 174 Q190 156 380 174 L380 204 L0 204 Z" fill="#BDE8CD" opacity="0.55" />
      </svg>

      {/* Listening Rings */}
      {mode === 'listening' && !reduceMotion && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <motion.div
            className="h-44 w-44 rounded-full border-3 border-[#1F6FEB]/40"
            animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </div>
      )}

      {/* Floating Music Notes when Singing or Playing Melody */}
      {isSingingOrMusic && !reduceMotion && (
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
          <motion.svg
            viewBox="0 0 28 28"
            className="absolute top-6 right-10 h-7 w-7 text-[#1F6FEB]"
            animate={{ y: [4, -10, 4], opacity: [0.45, 1, 0.45], rotate: [-8, 8, -8] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path
              d="M11 20V7l11-2v12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8" cy="20" r="3.4" fill="currentColor" />
            <circle cx="19" cy="18" r="3.4" fill="currentColor" />
          </motion.svg>
          <motion.svg
            viewBox="0 0 24 24"
            className="absolute top-12 left-8 h-6 w-6 text-[#187A41]"
            animate={{ y: [6, -8, 6], opacity: [0.4, 0.95, 0.4], rotate: [6, -6, 6] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          >
            <path
              d="M12 18V5l6 2"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="9.5" cy="18" r="3" fill="currentColor" />
          </motion.svg>
        </div>
      )}

      {/* Animated Friendly Teacher Avatar */}
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <motion.div
          animate={{
            x: moveX,
            y:
              mode === 'celebrating' && !reduceMotion
                ? [0, -12, 0, -7, 0]
                : isSingingOrMusic && !reduceMotion
                ? [0, -4, 0, -4, 0]
                : isMoving
                ? [0, -4, 0, -4, 0]
                : mode === 'speaking' && !reduceMotion
                ? [0, -2, 0]
                : 0,
            rotate:
              isSingingOrMusic && !reduceMotion
                ? [-3, 3, -3]
                : mode === 'listening' && !reduceMotion
                ? 3
                : mode === 'thinking' && !reduceMotion
                ? -3
                : 0,
          }}
          transition={{
            x: { duration: 1.5, ease: 'easeInOut' },
            y: {
              duration: mode === 'celebrating' ? 0.9 : isSingingOrMusic ? 1.1 : 0.75,
              repeat:
                mode === 'celebrating'
                  ? 1
                  : isMoving || isVoiceActive || isSingingOrMusic
                  ? Infinity
                  : 0,
              ease: 'easeInOut',
            },
            rotate: isSingingOrMusic && !reduceMotion
              ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
              : { duration: 0.35 },
          }}
        >
          <svg
            viewBox="0 0 240 240"
            width="184"
            height="184"
            role="img"
            aria-label="Friendly Teacher Avatar"
          >
            {/* Background Circle */}
            <circle cx="120" cy="120" r="110" fill="#E0F2FE" />
            <circle cx="120" cy="120" r="100" fill="#BAE6FD" />

            {/* Shoulders & Sweater */}
            <path d="M55 215 C55 175, 85 160, 120 160 C155 160, 185 175, 185 215 Z" fill="#F97316" />
            {/* Shirt Collar */}
            <polygon points="105,160 120,182 135,160" fill="#FFFFFF" />

            {/* Neck */}
            <rect x="108" y="140" width="24" height="25" rx="8" fill="#FCD3A1" />

            {/* Animated Head, Hair, Glasses, Eyes & Lip-Synced Mouth */}
            <motion.g
              animate={{
                rotate:
                  mode === 'thinking'
                    ? -6
                    : mode === 'listening'
                    ? 5
                    : isSingingOrMusic && !reduceMotion
                    ? [-3, 3.5, -3]
                    : mode === 'speaking' && !reduceMotion
                    ? [0, 1.8, -1.8, 0]
                    : 0,
              }}
              transition={{
                duration: isSingingOrMusic ? 1.4 : mode === 'speaking' ? 1.2 : 0.35,
                repeat: isVoiceActive || isSingingOrMusic ? Infinity : 0,
              }}
              style={{ originX: '120px', originY: '148px' }}
            >
              {/* Hair (Back) */}
              <path
                d="M68 110 C60 65, 180 65, 172 110 C176 140, 165 160, 155 160 L85 160 C75 160, 64 140, 68 110 Z"
                fill="#4A2E1B"
              />

              {/* Face */}
              <rect x="82" y="75" width="76" height="75" rx="36" fill="#FDE0B6" />

              {/* Rosy Cheeks */}
              <circle cx="96" cy="122" r="6" fill="#FCA5A5" opacity="0.7" />
              <circle cx="144" cy="122" r="6" fill="#FCA5A5" opacity="0.7" />

              {/* Eyes (Blink smoothly inside glasses) */}
              <g
                style={{
                  transformOrigin: '120px 110px',
                  transform: blinking ? 'scaleY(0.12)' : 'scaleY(1)',
                  transition: 'transform 90ms ease',
                }}
              >
                <circle cx="102" cy="110" r="4.5" fill="#1E293B" />
                <circle cx="138" cy="110" r="4.5" fill="#1E293B" />
                {/* Eye Highlights */}
                <circle cx="103.5" cy="108.5" r="1.5" fill="#FFFFFF" />
                <circle cx="139.5" cy="108.5" r="1.5" fill="#FFFFFF" />
              </g>

              {/* Glasses */}
              <g stroke="#334155" strokeWidth="3" fill="none">
                <circle cx="102" cy="110" r="13" />
                <circle cx="138" cy="110" r="13" />
                <line x1="115" y1="110" x2="125" y2="110" />
              </g>

              {/* Friendly Smile / Lip-Synced Speaking & Singing Mouth */}
              {isVoiceActive ? (
                <ellipse
                  cx="120"
                  cy="132"
                  rx={7 + mouthOpen * 3}
                  ry={2.5 + mouthOpen * 6.5}
                  fill="#9A3412"
                />
              ) : isSingingOrMusic ? (
                <ellipse cx="120" cy="132" rx="6" ry="4" fill="#9A3412" />
              ) : mode === 'thinking' ? (
                <circle cx="123" cy="132" r="3" fill="#9A3412" />
              ) : (
                <path
                  d="M110 128 Q120 138 130 128"
                  stroke="#9A3412"
                  strokeWidth="3"
                  strokeLinecap="round"
                  fill="none"
                />
              )}

              {/* Hair (Front Bangs) */}
              <path
                d="M80 95 C85 68, 155 68, 160 95 C145 82, 115 82, 100 92 C92 85, 84 88, 80 95 Z"
                fill="#4A2E1B"
              />
            </motion.g>

            {/* Book in Hand (Gently tilts when singing, speaking, or celebrating) */}
            <motion.g
              animate={
                mode === 'celebrating' && !reduceMotion
                  ? { rotate: [-6, 10, -6, 10, 0], y: [0, -6, 0, -4, 0] }
                  : (isVoiceActive || isSingingOrMusic) && !reduceMotion
                  ? { rotate: [-4, 5, -4] }
                  : { rotate: 0, y: 0 }
              }
              transition={{
                duration: mode === 'celebrating' ? 0.85 : 1.1,
                repeat:
                  mode === 'celebrating'
                    ? 1
                    : isVoiceActive || isSingingOrMusic
                    ? Infinity
                    : 0,
                ease: 'easeInOut',
              }}
              style={{ originX: '152px', originY: '190px' }}
            >
              <rect
                x="135"
                y="175"
                width="42"
                height="32"
                rx="4"
                fill="#2563EB"
                transform="rotate(-10 135 175)"
              />
              <rect
                x="139"
                y="178"
                width="34"
                height="26"
                rx="2"
                fill="#FFFFFF"
                transform="rotate(-10 135 175)"
              />
              <line x1="156" y1="176" x2="152" y2="202" stroke="#94A3B8" strokeWidth="2" />
            </motion.g>
          </svg>
        </motion.div>
      </div>

      {/* Subtle status label in top corner */}
      <div className="pointer-events-none absolute left-4 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#0A2A66]">
        {mode === 'singing'
          ? 'Singing with music'
          : isMusicPlaying
          ? 'Music playing'
          : mode === 'speaking'
          ? 'Speaking'
          : mode === 'listening'
          ? 'Listening…'
          : mode === 'thinking'
          ? 'Thinking…'
          : mode === 'celebrating'
          ? 'Hooray!'
          : 'Tap Ms. Clover'}
      </div>
    </button>
  );
};

