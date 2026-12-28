import React from 'react';
import { AwardTierId, RiddleVisualKind } from '../../data/riddlesBook';
import {
  FlatAppleIllustration,
  FlatFrogIllustration,
  FlatMoonIllustration,
} from './BotanicalIllustrations';
import { CountingSprite } from './CountingIllustrations';

export const RiddleVisual: React.FC<{ kind: RiddleVisualKind; size?: number }> = ({
  kind,
  size = 80,
}) => {
  switch (kind) {
    case 'frog':
      return <FlatFrogIllustration size={size} />;
    case 'apple':
      return <FlatAppleIllustration size={size} />;
    case 'moon':
      return (
        <div
          className="flex items-center justify-center rounded-2xl bg-[#0A2A66]"
          style={{ width: size, height: size }}
        >
          <FlatMoonIllustration size={Math.round(size * 0.8)} />
        </div>
      );
    case 'balloon':
      return <CountingSprite kind="balloon-coral" size={size} />;
    case 'fish':
      return <CountingSprite kind="fish-orange" size={size} />;
    case 'piano':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="8" y="18" width="68" height="48" rx="8" fill="#1E293B" />
          <rect x="13" y="34" width="11" height="27" rx="2" fill="#FFFFFF" />
          <rect x="25" y="34" width="11" height="27" rx="2" fill="#FFFFFF" />
          <rect x="37" y="34" width="11" height="27" rx="2" fill="#FFFFFF" />
          <rect x="49" y="34" width="11" height="27" rx="2" fill="#FFFFFF" />
          <rect x="61" y="34" width="10" height="27" rx="2" fill="#FFFFFF" />
          <rect x="20" y="34" width="7" height="16" rx="1.5" fill="#0F172A" />
          <rect x="32" y="34" width="7" height="16" rx="1.5" fill="#0F172A" />
          <rect x="56" y="34" width="7" height="16" rx="1.5" fill="#0F172A" />
          <path d="M22 25 H62" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'teapot':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M59 42 C72 38, 72 58, 58 56" fill="none" stroke="#1F6FEB" strokeWidth="5" strokeLinecap="round" />
          <path d="M25 46 L11 33 L16 28 L28 38 Z" fill="#1F6FEB" />
          <ellipse cx="42" cy="50" rx="20" ry="16" fill="#3B82F6" />
          <ellipse cx="42" cy="34" rx="14" ry="5" fill="#1D4ED8" />
          <circle cx="42" cy="27" r="4.5" fill="#1D4ED8" />
          <circle cx="48" cy="48" r="4" fill="#DBEAFE" opacity="0.7" />
        </svg>
      );
    case 'glove':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path
            d="M27 48 V24 C27 20 33 20 33 24 V38 V17 C33 13 39 13 39 17 V37 V19 C39 15 45 15 45 19 V39 V25 C45 21 51 21 51 25 V45 L58 37 C61 34 66 38 63 42 L51 58 C48 63 44 65 39 65 H32 C28 65 27 60 27 48 Z"
            fill="#F97316"
          />
          <rect x="26" y="61" width="26" height="9" rx="4" fill="#FBBF24" />
        </svg>
      );
    case 'kite':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <polygon points="44,10 66,34 44,58 22,34" fill="#1F6FEB" />
          <polygon points="44,10 66,34 44,34" fill="#FACC15" />
          <polygon points="44,34 22,34 44,58" fill="#3BB873" />
          <line x1="44" y1="10" x2="44" y2="58" stroke="#FFFFFF" strokeWidth="2" />
          <line x1="22" y1="34" x2="66" y2="34" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M44 58 Q36 67 44 73 Q51 77 45 81" fill="none" stroke="#F97316" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
    case 'egg':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <ellipse cx="42" cy="44" rx="22" ry="27" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M23 44 L31 38 L39 47 L48 37 L55 45 L62 41" fill="none" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="34" cy="29" rx="4" ry="7" fill="#FFFFFF" opacity="0.8" />
        </svg>
      );
    case 'traffic-light':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="39" y="66" width="6" height="12" fill="#475569" />
          <rect x="27" y="10" width="30" height="58" rx="9" fill="#1E293B" />
          <circle cx="42" cy="23" r="6.5" fill="#EF4444" />
          <circle cx="42" cy="39" r="6.5" fill="#FACC15" />
          <circle cx="42" cy="55" r="6.5" fill="#22C55E" />
        </svg>
      );
    case 'penguin':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <ellipse cx="33" cy="69" rx="7" ry="4" fill="#F97316" />
          <ellipse cx="51" cy="69" rx="7" ry="4" fill="#F97316" />
          <ellipse cx="42" cy="44" rx="21" ry="26" fill="#0F172A" />
          <ellipse cx="42" cy="47" rx="13" ry="19" fill="#FFFFFF" />
          <circle cx="36" cy="31" r="2.6" fill="#0F172A" />
          <circle cx="48" cy="31" r="2.6" fill="#0F172A" />
          <polygon points="38,35 46,35 42,41" fill="#F97316" />
          <path d="M22 42 Q14 52 21 57" fill="#0F172A" />
          <path d="M62 42 Q70 52 63 57" fill="#0F172A" />
        </svg>
      );
    case 'rainbow':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M12 58 A 30 30 0 0 1 72 58" fill="none" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
          <path d="M17 58 A 25 25 0 0 1 67 58" fill="none" stroke="#F97316" strokeWidth="5" strokeLinecap="round" />
          <path d="M22 58 A 20 20 0 0 1 62 58" fill="none" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
          <path d="M27 58 A 15 15 0 0 1 57 58" fill="none" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" />
          <path d="M32 58 A 10 10 0 0 1 52 58" fill="none" stroke="#1F6FEB" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="16" cy="61" rx="9" ry="6" fill="#E2E8F0" />
          <ellipse cx="68" cy="61" rx="9" ry="6" fill="#E2E8F0" />
        </svg>
      );
    case 'carrot':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M42 22 C36 12, 32 10, 35 7 C40 7, 42 15, 42 22 Z" fill="#187A41" />
          <path d="M42 22 C48 12, 52 10, 49 7 C44 7, 42 15, 42 22 Z" fill="#3BB873" />
          <path d="M29 24 Q42 19 55 24 L42 74 Z" fill="#F97316" />
          <path d="M34 36 H43 M38 48 H47" stroke="#C2410C" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'broccoli':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="35" y="43" width="14" height="28" rx="5" fill="#4ADE80" />
          <circle cx="29" cy="34" r="12" fill="#15803D" />
          <circle cx="55" cy="34" r="12" fill="#15803D" />
          <circle cx="42" cy="24" r="13" fill="#16A34A" />
          <circle cx="42" cy="36" r="11" fill="#22C55E" />
        </svg>
      );
    case 'turtle':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="22" y="55" width="9" height="12" rx="4" fill="#4ADE80" />
          <rect x="48" y="55" width="9" height="12" rx="4" fill="#4ADE80" />
          <circle cx="66" cy="45" r="8" fill="#4ADE80" />
          <circle cx="69" cy="43" r="1.8" fill="#0F172A" />
          <path d="M16 54 C16 28, 60 28, 60 54 Z" fill="#187A41" />
          <path d="M26 52 L34 38 L46 38 L52 52" fill="none" stroke="#86EFAC" strokeWidth="2.5" />
          <rect x="14" y="52" width="48" height="6" rx="3" fill="#FACC15" />
        </svg>
      );
    case 'rooster':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M35 16 C37 10, 42 10, 43 16 C46 11, 51 13, 49 19 Z" fill="#EF4444" />
          <ellipse cx="41" cy="46" rx="18" ry="16" fill="#F97316" />
          <circle cx="51" cy="29" r="11" fill="#FBBF24" />
          <polygon points="61,27 71,30 61,34" fill="#EA580C" />
          <circle cx="54" cy="27" r="2.2" fill="#0F172A" />
          <path d="M24 44 C14 34, 10 46, 22 50 Z" fill="#187A41" />
          <line x1="37" y1="62" x2="37" y2="72" stroke="#EA580C" strokeWidth="3" />
          <line x1="47" y1="62" x2="47" y2="72" stroke="#EA580C" strokeWidth="3" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M25 28 C25 20, 59 20, 59 28 C61 48, 48 68, 42 68 C36 68, 23 48, 25 28 Z" fill="#EF4444" />
          <path d="M27 25 L36 16 L42 23 L48 16 L57 25 L42 29 Z" fill="#187A41" />
          <circle cx="34" cy="39" r="1.8" fill="#FEF08A" />
          <circle cx="48" cy="39" r="1.8" fill="#FEF08A" />
          <circle cx="41" cy="49" r="1.8" fill="#FEF08A" />
          <circle cx="36" cy="56" r="1.6" fill="#FEF08A" />
          <circle cx="47" cy="56" r="1.6" fill="#FEF08A" />
        </svg>
      );
    case 'umbrella':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M14 44 C14 20, 70 20, 70 44 Z" fill="#1F6FEB" />
          <path d="M28 44 C28 24, 56 24, 56 44 Z" fill="#60A5FA" />
          <path d="M42 18 V63 C42 69 34 69 34 63" fill="none" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'cloud':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="32" cy="44" r="14" fill="#CBD5E1" />
          <circle cx="47" cy="37" r="16" fill="#E2E8F0" />
          <circle cx="57" cy="47" r="12" fill="#CBD5E1" />
          <rect x="28" y="45" width="33" height="14" rx="7" fill="#E2E8F0" />
        </svg>
      );
    case 'sunflower':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <line x1="42" y1="45" x2="42" y2="75" stroke="#187A41" strokeWidth="5" strokeLinecap="round" />
          <circle cx="42" cy="20" r="8" fill="#FACC15" />
          <circle cx="57" cy="28" r="8" fill="#FACC15" />
          <circle cx="57" cy="44" r="8" fill="#FACC15" />
          <circle cx="42" cy="52" r="8" fill="#FACC15" />
          <circle cx="27" cy="44" r="8" fill="#FACC15" />
          <circle cx="27" cy="28" r="8" fill="#FACC15" />
          <circle cx="42" cy="36" r="12" fill="#78350F" />
        </svg>
      );
    case 'clock':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="28" fill="#E0F2FE" stroke="#1F6FEB" strokeWidth="4" />
          <circle cx="42" cy="42" r="3" fill="#0F172A" />
          <line x1="42" y1="42" x2="42" y2="25" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="42" y1="42" x2="55" y2="42" stroke="#1F6FEB" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'cup':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M24 24 H60 L54 66 H30 Z" fill="#BFDBFE" stroke="#1F6FEB" strokeWidth="3" strokeLinejoin="round" />
          <path d="M27 38 H57 L54 64 H30 Z" fill="#60A5FA" opacity="0.65" />
        </svg>
      );
    case 'bread':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M20 34 C16 20, 68 20, 64 34 L62 62 H22 Z" fill="#D97706" />
          <path d="M25 36 C22 26, 62 26, 59 36 L58 58 H26 Z" fill="#FDE68A" />
        </svg>
      );
    case 'shoe':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M18 32 L34 32 L46 46 L68 48 C72 52, 70 60, 64 60 H18 Z" fill="#1F6FEB" />
          <rect x="16" y="58" width="54" height="6" rx="3" fill="#FFFFFF" stroke="#0A2A66" strokeWidth="2" />
        </svg>
      );
    case 'hat':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M24 52 C24 28, 60 28, 60 52 Z" fill="#187A41" />
          <ellipse cx="42" cy="54" rx="30" ry="7" fill="#15803D" />
          <rect x="25" y="45" width="34" height="6" rx="2" fill="#FACC15" />
        </svg>
      );
    case 'lamp':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <polygon points="24,42 60,42 52,20 32,20" fill="#FACC15" />
          <rect x="39" y="42" width="6" height="22" fill="#475569" />
          <rect x="28" y="64" width="28" height="7" rx="3.5" fill="#1E293B" />
        </svg>
      );
    case 'bell':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M22 54 C24 28, 60 28, 62 54 L66 60 H18 Z" fill="#FBBF24" />
          <circle cx="42" cy="64" r="5" fill="#D97706" />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M22 58 C20 30, 44 18, 64 20 C62 44, 48 62, 22 58 Z" fill="#22C55E" />
          <path d="M18 64 L54 28" stroke="#15803D" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'coin':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="28" fill="#FBBF24" stroke="#B45309" strokeWidth="3.5" />
          <circle cx="42" cy="42" r="20" fill="#FDE68A" />
          <path d="M42 29 V55 M36 35 C36 31, 48 31, 48 36 C48 41, 36 41, 36 47 C36 52, 48 52, 48 48" fill="none" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'letter-tile':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="12" y="14" width="60" height="56" rx="14" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="3.5" />
          <path d="M29 54 L42 26 L55 54 M34 45 H50" fill="none" stroke="#0A2A66" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'book':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M12 22 C24 18, 36 20, 42 26 C48 20, 60 18, 72 22 V64 C60 60, 48 62, 42 68 C36 62, 24 60, 12 64 Z" fill="#1F6FEB" />
          <path d="M16 25 C26 22, 36 24, 41 29 V63 C36 58, 26 57, 16 60 Z" fill="#FFFFFF" />
          <path d="M68 25 C58 22, 48 24, 43 29 V63 C48 58, 58 57, 68 60 Z" fill="#F8FAFC" />
          <line x1="22" y1="36" x2="35" y2="37" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="22" y1="45" x2="35" y2="46" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="49" y1="37" x2="62" y2="36" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'water':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M42 12 C42 12, 64 38, 64 52 C64 64.5, 54 74, 42 74 C30 74, 20 64.5, 20 52 C20 38, 42 12, 42 12 Z" fill="#3B82F6" />
          <path d="M32 52 C32 60, 38 65, 44 65" fill="none" stroke="#DBEAFE" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'fire':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M44 10 C54 24, 66 34, 64 52 C63 65, 54 74, 42 74 C29 74, 20 64, 20 51 C20 39, 28 31, 33 24 C34 31, 38 33, 40 28 C41 21, 42 15, 44 10 Z" fill="#F97316" />
          <path d="M43 38 C50 45, 54 52, 53 60 C52 67, 48 71, 42 71 C35 71, 31 66, 31 59 C31 51, 38 45, 43 38 Z" fill="#FACC15" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <polygon
            points="42,10 50,31 72,32 55,46 61,68 42,56 23,68 29,46 12,32 34,31"
            fill="#FACC15"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'music':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M32 58 V24 L62 17 V51" fill="none" stroke="#1F6FEB" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="60" r="10" fill="#3BB873" />
          <circle cx="54" cy="53" r="10" fill="#1F6FEB" />
        </svg>
      );
    case 'animal':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="22" cy="28" r="7" fill="#F97316" />
          <circle cx="35" cy="19" r="7" fill="#F97316" />
          <circle cx="49" cy="19" r="7" fill="#F97316" />
          <circle cx="62" cy="28" r="7" fill="#F97316" />
          <path d="M24 54 C24 38, 60 38, 60 54 C60 65, 51 70, 42 70 C33 70, 24 65, 24 54 Z" fill="#FB923C" />
        </svg>
      );
    case 'food':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="45" r="26" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="3.5" />
          <circle cx="42" cy="45" r="17" fill="#FFFFFF" />
          <circle cx="36" cy="42" r="5" fill="#F97316" />
          <circle cx="48" cy="41" r="4.5" fill="#22C55E" />
          <circle cx="42" cy="52" r="5" fill="#FACC15" />
        </svg>
      );
    case 'home':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <polygon points="42,12 12,38 72,38" fill="#187A41" />
          <rect x="20" y="38" width="44" height="32" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <rect x="35" y="48" width="14" height="22" rx="2" fill="#1F6FEB" />
        </svg>
      );
    case 'body':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="28" fill="#FDE0B6" stroke="#F59E0B" strokeWidth="3" />
          <circle cx="32" cy="36" r="3.5" fill="#1E293B" />
          <circle cx="52" cy="36" r="3.5" fill="#1E293B" />
          <circle cx="27" cy="46" r="4.5" fill="#FCA5A5" opacity="0.8" />
          <circle cx="57" cy="46" r="4.5" fill="#FCA5A5" opacity="0.8" />
          <path d="M32 51 Q42 60 52 51" fill="none" stroke="#9A3412" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'person':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="28" r="14" fill="#FDE0B6" stroke="#D97706" strokeWidth="2.5" />
          <path d="M18 70 C18 52, 66 52, 66 70 Z" fill="#187A41" />
          <circle cx="37" cy="27" r="2" fill="#1E293B" />
          <circle cx="47" cy="27" r="2" fill="#1E293B" />
          <path d="M37 33 Q42 38 47 33" fill="none" stroke="#9A3412" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'vehicle':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <path d="M16 46 L24 28 H56 L66 46 Z" fill="#60A5FA" />
          <rect x="10" y="42" width="64" height="18" rx="7" fill="#1F6FEB" />
          <circle cx="25" cy="62" r="8" fill="#1E293B" />
          <circle cx="25" cy="62" r="3.5" fill="#E2E8F0" />
          <circle cx="59" cy="62" r="8" fill="#1E293B" />
          <circle cx="59" cy="62" r="3.5" fill="#E2E8F0" />
        </svg>
      );
    case 'time':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <rect x="14" y="18" width="56" height="52" rx="10" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="3.5" />
          <rect x="14" y="18" width="56" height="16" rx="8" fill="#1F6FEB" />
          <circle cx="30" cy="47" r="4" fill="#3BB873" />
          <circle cx="42" cy="47" r="4" fill="#FACC15" />
          <circle cx="54" cy="47" r="4" fill="#F97316" />
          <circle cx="30" cy="59" r="4" fill="#94A3B8" />
          <circle cx="42" cy="59" r="4" fill="#94A3B8" />
        </svg>
      );
    case 'tool':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <polygon points="42,14 68,42 42,70 16,42" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="3.5" />
          <circle cx="42" cy="42" r="11" fill="#FACC15" />
        </svg>
      );
    case 'nature':
      return (
        <svg width={size} height={size} viewBox="0 0 84 84" aria-hidden="true">
          <circle cx="42" cy="42" r="28" fill="#3B82F6" />
          <path d="M24 34 C30 26, 40 28, 40 38 C40 46, 28 48, 24 34 Z" fill="#22C55E" />
          <path d="M46 42 C54 36, 62 42, 58 54 C52 60, 44 54, 46 42 Z" fill="#22C55E" />
          <path d="M28 56 C36 52, 42 58, 38 64 C32 66, 26 62, 28 56 Z" fill="#3BB873" />
        </svg>
      );
  }
};

export const RiddleAwardBadge: React.FC<{ tierId: AwardTierId; size?: number }> = ({
  tierId,
  size = 96,
}) => {
  if (tierId === 'golden-owl') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" />
        <polygon points="50,12 56,26 71,28 60,38 63,53 50,45 37,53 40,38 29,28 44,26" fill="#F59E0B" />
        <circle cx="41" cy="63" r="14" fill="#B45309" />
        <circle cx="59" cy="63" r="14" fill="#B45309" />
        <circle cx="41" cy="63" r="8" fill="#FFFFFF" />
        <circle cx="59" cy="63" r="8" fill="#FFFFFF" />
        <circle cx="41" cy="63" r="4" fill="#0F172A" />
        <circle cx="59" cy="63" r="4" fill="#0F172A" />
        <polygon points="46,72 54,72 50,79" fill="#F59E0B" />
      </svg>
    );
  }
  if (tierId === 'starlight-clover') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#E3F6EA" stroke="#187A41" strokeWidth="4" />
        <circle cx="50" cy="30" r="12" fill="#3BB873" />
        <circle cx="67" cy="46" r="12" fill="#3BB873" />
        <circle cx="33" cy="46" r="12" fill="#3BB873" />
        <circle cx="50" cy="62" r="12" fill="#3BB873" />
        <polygon points="50,35 53,43 61,44 55,49 57,57 50,53 43,57 45,49 39,44 47,43" fill="#FACC15" />
        <line x1="50" y1="68" x2="50" y2="85" stroke="#187A41" strokeWidth="4" strokeLinecap="round" />
      </svg>
    );
  }
  if (tierId === 'sunny-sprout') {
    return (
      <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="46" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="4" />
        <circle cx="50" cy="36" r="15" fill="#FACC15" />
        <path d="M50 78 V52" stroke="#187A41" strokeWidth="4" strokeLinecap="round" />
        <path d="M50 64 C35 64 31 52 38 46 C46 46 50 54 50 64 Z" fill="#3BB873" />
        <path d="M50 60 C65 60 69 48 62 42 C54 42 50 50 50 60 Z" fill="#187A41" />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#F5F8FC" stroke="#0A2A66" strokeWidth="4" />
      <rect x="28" y="34" width="44" height="34" rx="10" fill="#3BB873" />
      <path d="M35 34 C35 22 65 22 65 34" fill="none" stroke="#187A41" strokeWidth="4" />
      <circle cx="50" cy="51" r="8" fill="#FFFFFF" />
    </svg>
  );
};
