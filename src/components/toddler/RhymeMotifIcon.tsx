import React from 'react';
import {
  Apple,
  Baby,
  Bell,
  Bird,
  BookOpen,
  Clock,
  CloudRain,
  Cookie,
  Crown,
  Flower2,
  Footprints,
  Glasses,
  Hand,
  Moon,
  Palette,
  ShoppingBasket,
  Sparkles,
  Star,
} from 'lucide-react';
import { RhymeCategory } from '../../data/nurseryRhymesBook';

interface RhymeMotifIconProps {
  motif: string;
  category: RhymeCategory;
  size?: number;
}

export const RhymeMotifIcon: React.FC<RhymeMotifIconProps> = ({
  motif,
  category,
  size = 48,
}) => {
  const palette =
    category === 'counting-songs'
      ? { bg: '#E3F6EA', fg: '#187A41', ring: '#B6E8CA' }
      : category === 'fingerplays'
      ? { bg: '#E3EEFF', fg: '#1F6FEB', ring: '#C7DCFF' }
      : category === 'movement-games'
      ? { bg: '#EBF4FF', fg: '#0A2A66', ring: '#BFD6FF' }
      : { bg: '#F5F8FC', fg: '#1F6FEB', ring: '#D5E4FA' };

  const renderGlyph = () => {
    const iconProps = { size: Math.round(size * 0.5), strokeWidth: 2.2 };

    switch (motif) {
      case 'clock':
        return <Clock {...iconProps} />;
      case 'moon':
        return <Moon {...iconProps} />;
      case 'star':
        return <Star {...iconProps} />;
      case 'rain':
        return <CloudRain {...iconProps} />;
      case 'flower':
      case 'lavender':
        return <Flower2 {...iconProps} />;
      case 'bell':
        return <Bell {...iconProps} />;
      case 'apple':
        return <Apple {...iconProps} />;
      case 'crown':
        return <Crown {...iconProps} />;
      case 'basket':
        return <ShoppingBasket {...iconProps} />;
      case 'bird':
      case 'blackbird':
        return <Bird {...iconProps} />;
      case 'baby':
        return <Baby {...iconProps} />;
      case 'hands':
      case 'thumbkin':
        return <Hand {...iconProps} />;
      case 'glasses':
        return <Glasses {...iconProps} />;
      case 'colors':
        return <Palette {...iconProps} />;
      case 'feet':
        return <Footprints {...iconProps} />;
      case 'cookie':
        return <Cookie {...iconProps} />;
      case 'frog':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="16" cy="20" rx="9" ry="7" fill={palette.fg} />
            <circle cx="11" cy="12" r="3.5" fill={palette.fg} />
            <circle cx="21" cy="12" r="3.5" fill={palette.fg} />
            <circle cx="11" cy="12" r="1.4" fill="#FFFFFF" />
            <circle cx="21" cy="12" r="1.4" fill="#FFFFFF" />
            <path d="M12 19 Q16 22 20 19" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'spider':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <line x1="16" y1="3" x2="16" y2="11" stroke={palette.fg} strokeWidth="2" />
            <circle cx="16" cy="17" r="5" fill={palette.fg} />
            <path d="M11 15 L6 12 M11 18 L5 18 M11 20 L7 24" stroke={palette.fg} strokeWidth="2" strokeLinecap="round" />
            <path d="M21 15 L26 12 M21 18 L27 18 M21 20 L25 24" stroke={palette.fg} strokeWidth="2" strokeLinecap="round" />
          </svg>
        );
      case 'bunny':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="12" cy="10" rx="2.6" ry="7" fill={palette.fg} />
            <ellipse cx="20" cy="10" rx="2.6" ry="7" fill={palette.fg} />
            <circle cx="16" cy="20" r="7" fill={palette.fg} />
            <circle cx="13.5" cy="19" r="1.2" fill="#FFFFFF" />
            <circle cx="18.5" cy="19" r="1.2" fill="#FFFFFF" />
          </svg>
        );
      case 'ladybug':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="17" r="8" fill={palette.fg} />
            <circle cx="16" cy="9" r="3.5" fill="#0A2A66" />
            <line x1="16" y1="11" x2="16" y2="25" stroke="#FFFFFF" strokeWidth="1.6" />
            <circle cx="12.5" cy="16" r="1.5" fill="#FFFFFF" />
            <circle cx="19.5" cy="16" r="1.5" fill="#FFFFFF" />
            <circle cx="13" cy="21" r="1.5" fill="#FFFFFF" />
            <circle cx="19" cy="21" r="1.5" fill="#FFFFFF" />
          </svg>
        );
      case 'turtle':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <path d="M7 20 C7 12, 23 12, 23 20 Z" fill={palette.fg} />
            <circle cx="25" cy="18" r="3" fill={palette.fg} />
            <rect x="9" y="20" width="3" height="4" rx="1.5" fill={palette.fg} />
            <rect x="18" y="20" width="3" height="4" rx="1.5" fill={palette.fg} />
          </svg>
        );
      case 'bee':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <ellipse cx="13" cy="11" rx="4" ry="3" fill="#FFFFFF" stroke={palette.fg} strokeWidth="1.8" />
            <ellipse cx="19" cy="11" rx="4" ry="3" fill="#FFFFFF" stroke={palette.fg} strokeWidth="1.8" />
            <ellipse cx="16" cy="19" rx="8" ry="5.5" fill={palette.fg} />
            <line x1="13" y1="14" x2="13" y2="24" stroke="#FFFFFF" strokeWidth="2" />
            <line x1="18" y1="14" x2="18" y2="24" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
        );
      case 'jellyfish':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <path d="M8 16 C8 9, 24 9, 24 16 Z" fill={palette.fg} />
            <path d="M11 17 Q10 22 12 26 M16 17 Q17 22 15 27 M21 17 Q22 22 20 26" stroke={palette.fg} strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'sheep':
      case 'lamb':
        return (
          <svg width={size * 0.56} height={size * 0.56} viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="13" cy="15" r="5" fill={palette.fg} />
            <circle cx="19" cy="14" r="5" fill={palette.fg} />
            <circle cx="16" cy="19" r="5.5" fill={palette.fg} />
            <circle cx="22" cy="17" r="3.5" fill="#0A2A66" />
          </svg>
        );
      case 'monkey':
      case 'bear':
      case 'kittens':
      case 'dog':
      case 'fox':
      case 'mice':
      case 'piggy':
      case 'groundhog':
      case 'ears':
        return <Sparkles {...iconProps} />;
      default:
        return <BookOpen {...iconProps} />;
    }
  };

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-2xl border"
      style={{
        width: size,
        height: size,
        backgroundColor: palette.bg,
        color: palette.fg,
        borderColor: palette.ring,
      }}
      aria-hidden="true"
    >
      {renderGlyph()}
    </span>
  );
};
