import React from 'react';

export type CountingSpriteKind =
  | 'fish-gold'
  | 'fish-koi'
  | 'fish-orange'
  | 'fish-striped'
  | 'frog-green'
  | 'ladybug-red'
  | 'bunny-brown'
  | 'duck-yellow'
  | 'butterfly-blue'
  | 'bee-gold'
  | 'apple-red'
  | 'star-gold'
  | 'balloon-coral'
  | 'boat-navy'
  | 'cupcake-pink'
  | 'crayon-purple';

export const CountingSprite: React.FC<{
  kind: CountingSpriteKind;
  size?: number;
}> = ({ kind, size = 68 }) => {
  switch (kind) {
    case 'fish-gold':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M22 32 L4 18 L9 32 L4 46 Z" fill="#F59E0B" />
          <path d="M36 16 Q46 6 54 18 Z" fill="#FBBF24" />
          <ellipse cx="46" cy="32" rx="24" ry="15" fill="#FBBF24" />
          <path d="M38 22 Q44 32 38 42" stroke="#F59E0B" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="59" cy="28" r="3" fill="#FFFFFF" />
          <circle cx="60" cy="28" r="1.5" fill="#0F172A" />
          <path d="M62 36 Q66 37 68 34" stroke="#B45309" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'fish-koi':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M22 32 L3 16 L8 32 L3 48 Z" fill="#E2E8F0" />
          <ellipse cx="47" cy="32" rx="23" ry="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M35 21 C41 18, 46 25, 42 32 C38 38, 32 34, 35 21 Z" fill="#EA580C" />
          <path d="M52 22 C58 20, 62 28, 56 34 C51 37, 48 29, 52 22 Z" fill="#EA580C" />
          <circle cx="60" cy="29" r="2.8" fill="#0F172A" />
          <circle cx="60.8" cy="28.2" r="0.9" fill="#FFFFFF" />
        </svg>
      );

    case 'fish-orange':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M24 32 L6 17 L12 32 L6 47 Z" fill="#EA580C" />
          <path d="M36 17 Q48 7 56 19 Z" fill="#F97316" />
          <ellipse cx="47" cy="32" rx="23" ry="15" fill="#F97316" />
          <path d="M38 22 Q43 32 38 42" stroke="#C2410C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <circle cx="59" cy="29" r="3" fill="#FFFFFF" />
          <circle cx="60" cy="29" r="1.5" fill="#0F172A" />
        </svg>
      );

    case 'fish-striped':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M22 32 L6 18 L11 32 L6 46 Z" fill="#DC2626" />
          <path d="M36 16 Q46 7 53 18 Z" fill="#EF4444" />
          <ellipse cx="47" cy="32" rx="23" ry="15" fill="#FACC15" />
          <path d="M36 19 V45 M47 17 V47 M56 20 V44" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="61" cy="29" r="2.8" fill="#FFFFFF" />
          <circle cx="61.5" cy="29" r="1.4" fill="#0F172A" />
        </svg>
      );

    case 'frog-green':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <ellipse cx="40" cy="52" rx="28" ry="8" fill="#187A41" />
          <ellipse cx="40" cy="38" rx="19" ry="14" fill="#3BB873" />
          <ellipse cx="40" cy="41" rx="11" ry="8" fill="#E3F6EA" />
          <circle cx="30" cy="23" r="6.5" fill="#3BB873" />
          <circle cx="50" cy="23" r="6.5" fill="#3BB873" />
          <circle cx="30" cy="23" r="3.5" fill="#FFFFFF" />
          <circle cx="50" cy="23" r="3.5" fill="#FFFFFF" />
          <circle cx="30" cy="23" r="1.8" fill="#0A2A66" />
          <circle cx="50" cy="23" r="1.8" fill="#0A2A66" />
          <path d="M33 34 Q40 39 47 34" stroke="#0A2A66" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'ladybug-red':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <circle cx="40" cy="36" r="19" fill="#EF4444" />
          <path d="M29 21 C32 13, 48 13, 51 21 Z" fill="#1E293B" />
          <line x1="40" y1="21" x2="40" y2="55" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="31" cy="32" r="3.5" fill="#1E293B" />
          <circle cx="49" cy="32" r="3.5" fill="#1E293B" />
          <circle cx="33" cy="44" r="3" fill="#1E293B" />
          <circle cx="47" cy="44" r="3" fill="#1E293B" />
          <path d="M34 15 L29 9 M46 15 L51 9" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'bunny-brown':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <ellipse cx="32" cy="18" rx="5.5" ry="14" fill="#B45309" />
          <ellipse cx="48" cy="18" rx="5.5" ry="14" fill="#B45309" />
          <ellipse cx="32" cy="19" rx="2.8" ry="9" fill="#FBCFE8" />
          <ellipse cx="48" cy="19" rx="2.8" ry="9" fill="#FBCFE8" />
          <circle cx="40" cy="40" r="17" fill="#D97706" />
          <circle cx="34" cy="37" r="2.5" fill="#0F172A" />
          <circle cx="46" cy="37" r="2.5" fill="#0F172A" />
          <ellipse cx="40" cy="43" rx="3" ry="2" fill="#FDA4AF" />
          <path d="M36 47 Q40 50 44 47" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'duck-yellow':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <ellipse cx="38" cy="42" rx="20" ry="14" fill="#FACC15" />
          <circle cx="49" cy="24" r="12" fill="#FDE047" />
          <polygon points="59,22 71,25 59,29" fill="#F97316" />
          <circle cx="52" cy="21" r="2.3" fill="#0F172A" />
          <path d="M28 40 Q38 35 44 42" stroke="#EAB308" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'butterfly-blue':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <ellipse cx="26" cy="25" rx="15" ry="12" fill="#1F6FEB" />
          <ellipse cx="54" cy="25" rx="15" ry="12" fill="#1F6FEB" />
          <ellipse cx="28" cy="42" rx="11" ry="9" fill="#3BB873" />
          <ellipse cx="52" cy="42" rx="11" ry="9" fill="#3BB873" />
          <rect x="37" y="16" width="6" height="34" rx="3" fill="#0A2A66" />
          <path d="M38 16 Q34 9 30 9 M42 16 Q46 9 50 9" stroke="#0A2A66" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'bee-gold':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <ellipse cx="33" cy="20" rx="10" ry="7" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <ellipse cx="47" cy="20" rx="10" ry="7" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="2" />
          <ellipse cx="40" cy="38" rx="20" ry="14" fill="#FACC15" stroke="#1E293B" strokeWidth="2" />
          <path d="M33 25 V51 M43 24 V52" stroke="#1E293B" strokeWidth="4" />
          <circle cx="52" cy="35" r="2.2" fill="#1E293B" />
        </svg>
      );

    case 'apple-red':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M40 17 C40 10 46 7 49 7" stroke="#78350F" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M40 16 C32 11 28 5 35 3 C40 3 41 10 40 16 Z" fill="#187A41" />
          <path d="M40 19 C25 16 17 27 19 41 C21 54 31 59 40 56 C49 59 59 54 61 41 C63 27 55 16 40 19 Z" fill="#EF4444" />
          <path d="M27 30 Q25 35 28 41" stroke="#FCA5A5" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'star-gold':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <polygon
            points="40,6 49,24 69,27 54,40 58,59 40,50 22,59 26,40 11,27 31,24"
            fill="#FACC15"
            stroke="#D97706"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="35" cy="32" r="2" fill="#78350F" />
          <circle cx="45" cy="32" r="2" fill="#78350F" />
          <path d="M36 38 Q40 41 44 38" stroke="#78350F" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'balloon-coral':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <path d="M40 45 Q37 54 42 61" stroke="#64748B" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <ellipse cx="40" cy="25" rx="17" ry="20" fill="#F97316" />
          <polygon points="36,44 44,44 40,49" fill="#EA580C" />
          <ellipse cx="33" cy="18" rx="4" ry="7" fill="#FDBA74" opacity="0.65" />
        </svg>
      );

    case 'boat-navy':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <polygon points="40,8 40,38 61,38" fill="#1F6FEB" />
          <polygon points="36,14 36,38 20,38" fill="#93C5FD" />
          <path d="M14 40 H66 L58 53 H22 Z" fill="#0A2A66" />
          <path d="M8 57 Q24 52 40 57 T72 57" stroke="#38BDF8" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      );

    case 'cupcake-pink':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <polygon points="22,35 58,35 52,56 28,56" fill="#F59E0B" />
          <path d="M18 35 C18 20, 62 20, 62 35 Z" fill="#F472B6" />
          <circle cx="40" cy="16" r="5" fill="#EF4444" />
          <circle cx="30" cy="29" r="2" fill="#FFFFFF" />
          <circle cx="42" cy="26" r="2" fill="#FDE047" />
          <circle cx="51" cy="30" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'crayon-purple':
      return (
        <svg width={size} height={size} viewBox="0 0 80 64" aria-hidden="true">
          <g transform="rotate(-20 40 32)">
            <rect x="26" y="18" width="28" height="36" rx="4" fill="#8B5CF6" />
            <polygon points="29,18 51,18 44,5 36,5" fill="#7C3AED" />
            <rect x="26" y="25" width="28" height="5" fill="#4C1D95" />
            <rect x="26" y="42" width="28" height="5" fill="#4C1D95" />
          </g>
        </svg>
      );
  }
};
