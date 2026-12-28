import React from 'react';

export const SeedlingAvatar: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
    <circle cx="32" cy="32" r="32" fill="#1F6FEB" />
    <path d="M32 45 V24" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M32 34 C22 34 18 25 22 19 C29 19 32 26 32 34 Z" fill="#3BB873" />
    <path d="M32 30 C42 30 46 21 42 15 C35 15 32 22 32 30 Z" fill="#E3F6EA" />
  </svg>
);

export const FlatAppleIllustration: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <path d="M48 25 C48 16 56 12 60 12" fill="none" stroke="#E3F6EA" strokeWidth="4" strokeLinecap="round" />
    <path d="M48 24 C38 18 34 10 42 7 C48 7 50 16 48 24 Z" fill="#E3F6EA" />
    <path
      d="M48 27 C30 23 18 36 20 55 C22 74 36 84 48 80 C60 84 74 74 76 55 C78 36 66 23 48 27 Z"
      fill="#3BB873"
    />
    <path d="M32 42 C30 48 30 54 33 60" fill="none" stroke="#E3F6EA" strokeWidth="3.5" strokeLinecap="round" />
  </svg>
);

export const FlatFlowerIllustration: React.FC<{
  petalColor?: string;
  counted?: boolean;
  indexNumber?: number;
}> = ({ petalColor = '#1F6FEB', counted = false, indexNumber }) => (
  <svg width="88" height="128" viewBox="0 0 88 128" aria-hidden="true">
    <line x1="44" y1="48" x2="44" y2="114" stroke="#187A41" strokeWidth="6" strokeLinecap="round" />
    <path d="M44 92 C24 88 20 74 32 70 C40 70 44 82 44 92 Z" fill="#3BB873" />
    <path d="M44 82 C64 78 68 64 56 60 C48 60 44 72 44 82 Z" fill="#187A41" />
    {counted && (
      <circle cx="44" cy="36" r="32" fill="#E3F6EA" stroke="#187A41" strokeWidth="2.5" />
    )}
    <circle cx="44" cy="20" r="12" fill={petalColor} />
    <circle cx="60" cy="36" r="12" fill={petalColor} />
    <circle cx="44" cy="52" r="12" fill={petalColor} />
    <circle cx="28" cy="36" r="12" fill={petalColor} />
    <circle cx="44" cy="36" r="12" fill="#FFFFFF" stroke="#0A2A66" strokeWidth="2" />
    {counted && indexNumber !== undefined && (
      <text
        x="44"
        y="42"
        textAnchor="middle"
        fill="#0A2A66"
        fontFamily="var(--font-toddler)"
        fontSize="16"
        fontWeight="700"
      >
        {indexNumber}
      </text>
    )}
  </svg>
);

export const FlatWateringCanIllustration: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <rect x="26" y="38" width="38" height="32" rx="10" fill="#3BB873" />
    <path d="M26 48 C14 48 14 64 26 64" fill="none" stroke="#E3F6EA" strokeWidth="5" strokeLinecap="round" />
    <path d="M32 38 C32 24 58 24 58 38" fill="none" stroke="#E3F6EA" strokeWidth="5" strokeLinecap="round" />
    <path d="M64 52 L80 36 L85 41 L64 62 Z" fill="#E3F6EA" />
    <circle cx="85" cy="48" r="3" fill="#E3EEFF" />
    <circle cx="88" cy="57" r="3" fill="#E3EEFF" />
  </svg>
);

export const FlatButterflyIllustration: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <ellipse cx="32" cy="38" rx="18" ry="15" fill="#1F6FEB" />
    <ellipse cx="64" cy="38" rx="18" ry="15" fill="#1F6FEB" />
    <ellipse cx="35" cy="58" rx="13" ry="11" fill="#3BB873" />
    <ellipse cx="61" cy="58" rx="13" ry="11" fill="#3BB873" />
    <rect x="45" y="28" width="6" height="40" rx="3" fill="#FFFFFF" />
    <path d="M46 28 C42 20 38 18 35 18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M50 28 C54 20 58 18 61 18" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const FlatFrogIllustration: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    {/* Lily pad */}
    <ellipse cx="48" cy="74" rx="34" ry="10" fill="#187A41" />
    {/* Frog body */}
    <ellipse cx="48" cy="56" rx="22" ry="17" fill="#3BB873" />
    <ellipse cx="48" cy="60" rx="13" ry="10" fill="#E3F6EA" />
    {/* Eyes */}
    <circle cx="36" cy="38" r="8" fill="#3BB873" />
    <circle cx="60" cy="38" r="8" fill="#3BB873" />
    <circle cx="36" cy="38" r="4.5" fill="#FFFFFF" />
    <circle cx="60" cy="38" r="4.5" fill="#FFFFFF" />
    <circle cx="36" cy="38" r="2.2" fill="#0A2A66" />
    <circle cx="60" cy="38" r="2.2" fill="#0A2A66" />
    {/* Friendly smile */}
    <path d="M41 50 Q48 55 55 50" fill="none" stroke="#0A2A66" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const FlatMoonIllustration: React.FC<{ size?: number }> = ({ size = 96 }) => (
  <svg width={size} height={size} viewBox="0 0 96 96" aria-hidden="true">
    <path
      d="M58 20 C41 20 28 33 28 50 C28 67 41 80 58 80 C65 80 71 78 76 74 C63 73 53 63 53 50 C53 37 63 27 76 26 C71 22 65 20 58 20 Z"
      fill="#FFFFFF"
    />
    <circle cx="24" cy="28" r="3" fill="#E3F6EA" />
    <circle cx="72" cy="40" r="2.5" fill="#E3EEFF" />
    <circle cx="30" cy="70" r="2" fill="#E3F6EA" />
  </svg>
);

export const MeadowPlantIcon: React.FC<{ stage: number; grown: boolean }> = ({ stage, grown }) => {
  if (!grown) {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="18" fill="#FFFFFF" stroke="#C7DCFF" strokeWidth="2.5" />
        <ellipse cx="21" cy="23" rx="6" ry="4" fill="#C7DCFF" />
      </svg>
    );
  }
  if (stage === 1) {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="18" fill="#E3F6EA" stroke="#187A41" strokeWidth="2.5" />
        <path d="M21 30 V19" stroke="#187A41" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M21 22 C14 21 12 15 16 13 C20 13 21 17 21 22 Z" fill="#3BB873" />
      </svg>
    );
  }
  if (stage === 2) {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="18" fill="#E3F6EA" stroke="#187A41" strokeWidth="2.5" />
        <path d="M21 31 V16" stroke="#187A41" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M21 23 C14 22 12 16 16 14 C20 14 21 18 21 23 Z" fill="#3BB873" />
        <path d="M21 20 C28 19 30 13 26 11 C22 11 21 15 21 20 Z" fill="#187A41" />
      </svg>
    );
  }
  if (stage === 3) {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="18" fill="#E3F6EA" stroke="#187A41" strokeWidth="2.5" />
        <line x1="21" y1="20" x2="21" y2="33" stroke="#187A41" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="21" cy="12" r="4" fill="#1F6FEB" />
        <circle cx="26" cy="17" r="4" fill="#1F6FEB" />
        <circle cx="16" cy="17" r="4" fill="#1F6FEB" />
        <circle cx="21" cy="17" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }
  if (stage === 4) {
    return (
      <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
        <circle cx="21" cy="21" r="18" fill="#E3F6EA" stroke="#187A41" strokeWidth="2.5" />
        <line x1="21" y1="19" x2="21" y2="33" stroke="#187A41" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="21" cy="11" r="4.5" fill="#3BB873" />
        <circle cx="27" cy="16" r="4.5" fill="#3BB873" />
        <circle cx="15" cy="16" r="4.5" fill="#3BB873" />
        <circle cx="21" cy="21" r="4.5" fill="#3BB873" />
        <circle cx="21" cy="16" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg width="42" height="42" viewBox="0 0 42 42" aria-hidden="true">
      <circle cx="21" cy="21" r="18" fill="#187A41" stroke="#0A2A66" strokeWidth="2.5" />
      <path d="M21 12 C16 11 13 16 14 22 C15 27 18 29 21 28 C24 29 27 27 28 22 C29 16 26 11 21 12 Z" fill="#3BB873" />
      <path d="M21 12 C21 9 23 8 25 8" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
};
