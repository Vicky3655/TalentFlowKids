import React from 'react';

interface TalentFarmLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 24, textClass: 'text-lg', gapClass: 'gap-2' },
  md: { icon: 30, textClass: 'text-2xl', gapClass: 'gap-2.5' },
  lg: { icon: 38, textClass: 'text-3xl md:text-4xl', gapClass: 'gap-3' },
};

export const TalentFarmLogo: React.FC<TalentFarmLogoProps> = ({
  size = 'md',
  className = '',
}) => {
  const dims = SIZE_MAP[size];

  return (
    <span
      className={`inline-flex items-center ${dims.gapClass} select-none whitespace-nowrap shrink-0 ${className}`}
    >
      {/* Royal Blue Bookmark Ribbon Outline matching reference brand mark */}
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8.5 7.5C8.5 5.84315 9.84315 4.5 11.5 4.5H24.5C26.1569 4.5 27.5 5.84315 27.5 7.5V29.8C27.5 30.7224 26.4472 31.2496 25.7093 30.6961L18.6 25.3642C18.2444 25.0975 17.7556 25.0975 17.4 25.3642L10.2907 30.6961C9.55284 31.2496 8.5 30.7224 8.5 29.8V7.5Z"
          stroke="#1F6FEB"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <span
        className={`${dims.textClass} font-bold tracking-tight leading-none`}
        style={{ fontFamily: 'var(--font-display)' }}
      >
        <span className="text-[#1F6FEB]">Talent</span>{' '}
        <span className="text-[#187A41]">Farm</span>
      </span>
    </span>
  );
};
