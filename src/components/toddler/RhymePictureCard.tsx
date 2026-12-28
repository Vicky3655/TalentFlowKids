import React, { useState } from 'react';
import { NurseryRhymeCard } from '../../data/nurseryRhymesBook';
import twinkleNightImg from '../../assets/images/rhyme_twinkle_night_1796679283993.jpg';
import pondFrogsImg from '../../assets/images/rhyme_pond_frogs_1796679285595.jpg';
import meadowLambImg from '../../assets/images/rhyme_meadow_lamb_1796679285920.jpg';
import spiderSunImg from '../../assets/images/rhyme_spider_sun_1796679286445.jpg';
import orchardCrittersImg from '../../assets/images/rhyme_orchard_critters_1796679286933.jpg';
import nurseryShelfImg from '../../assets/images/rhyme_nursery_shelf_1796679287316.jpg';

export const RHYME_GENERATED_IMAGES = {
  twinkleNight: twinkleNightImg,
  pondFrogs: pondFrogsImg,
  meadowLamb: meadowLambImg,
  spiderSun: spiderSunImg,
  orchardCritters: orchardCrittersImg,
  nurseryShelf: nurseryShelfImg,
} as const;

const PHOTO_BY_RHYME_ID: Record<string, { src: string; alt: string }> = {
  'hey-diddle-diddle': {
    src: RHYME_GENERATED_IMAGES.twinkleNight,
    alt: 'Smiling spotted cow jumping over a golden crescent moon under twinkling stars',
  },
  'twinkle-twinkle-little-star': {
    src: RHYME_GENERATED_IMAGES.twinkleNight,
    alt: 'Glowing golden stars and smiling crescent moon above calm green hills',
  },
  'brother-john': {
    src: RHYME_GENERATED_IMAGES.twinkleNight,
    alt: 'Calm blue starry sky over cozy sleeping cottages at dawn',
  },
  'hush-little-baby': {
    src: RHYME_GENERATED_IMAGES.twinkleNight,
    alt: 'Peaceful twilight moon and soft stars above rolling green meadow hills',
  },
  'five-green-and-speckled-frogs': {
    src: RHYME_GENERATED_IMAGES.pondFrogs,
    alt: 'Five cheerful green speckled frogs sitting on a mossy log by a clear blue pond',
  },
  'baa-baa-black-sheep': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Friendly black sheep and fluffy white lamb standing in a daisy meadow',
  },
  'mary-had-a-little-lamb': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Fluffy white lamb standing happily among white and blue meadow flowers',
  },
  'little-bo-peep': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Two little sheep grazing on sunny green meadow hills under white clouds',
  },
  'little-boy-blue': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Sheep standing peacefully in a green daisy meadow',
  },
  'mary-mary-quite-contrary': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Bright meadow garden filled with blooming daisies and blue flowers',
  },
  'lavendars-blue': {
    src: RHYME_GENERATED_IMAGES.meadowLamb,
    alt: 'Soft green hills covered in blooming blue and white meadow blossoms',
  },
  'itsy-bitsy-spider': {
    src: RHYME_GENERATED_IMAGES.spiderSun,
    alt: 'Friendly little spider climbing a waterspout as rain falls and a warm sun smiles',
  },
  'i-hear-thunder': {
    src: RHYME_GENERATED_IMAGES.spiderSun,
    alt: 'Soft blue raindrops falling from clouds next to a warm shining sun',
  },
  'rain-rain-go-away': {
    src: RHYME_GENERATED_IMAGES.spiderSun,
    alt: 'Gentle rain cloud with raindrops clearing as a smiling sun shines',
  },
  'little-miss-muffet': {
    src: RHYME_GENERATED_IMAGES.spiderSun,
    alt: 'Cute smiling little spider beside green garden leaves',
  },
  'apple-tree': {
    src: RHYME_GENERATED_IMAGES.orchardCritters,
    alt: 'Lush green apple tree filled with bright red apples and a woven basket below',
  },
  'five-little-ladybugs': {
    src: RHYME_GENERATED_IMAGES.orchardCritters,
    alt: 'Tiny red ladybugs resting on white blossoms in a green orchard tree',
  },
  'here-is-a-bunny': {
    src: RHYME_GENERATED_IMAGES.orchardCritters,
    alt: 'Friendly brown bunny with long ears peeking beside a tree trunk',
  },
  'little-bunny-foo-foo': {
    src: RHYME_GENERATED_IMAGES.orchardCritters,
    alt: 'Playful brown bunny hopping in a sunny green meadow',
  },
  'tisket-a-tasket': {
    src: RHYME_GENERATED_IMAGES.orchardCritters,
    alt: 'Woven picnic basket resting on fresh meadow grass among flowers',
  },
  'hickory-dickory-dock': {
    src: RHYME_GENERATED_IMAGES.nurseryShelf,
    alt: 'Friendly wooden grandfather clock with a cute little mouse peeking at its base',
  },
  'the-cookie-jar': {
    src: RHYME_GENERATED_IMAGES.nurseryShelf,
    alt: 'Blue ceramic cookie jar and plate of chocolate chip cookies on a sunlit table',
  },
  'three-blind-mice': {
    src: RHYME_GENERATED_IMAGES.nurseryShelf,
    alt: 'Cute tiny mouse peeking cheerfully in a sunlit nursery room',
  },
  'old-mother-hubbard': {
    src: RHYME_GENERATED_IMAGES.nurseryShelf,
    alt: 'Cozy sunlit nursery corner with wooden shelf, clock, and warm armchair',
  },
};

const StorybookFallbackScene: React.FC<{ card: NurseryRhymeCard }> = ({ card }) => {
  const { id, motif } = card;

  // Bespoke 4:3 picture-book SVG illustrations matched directly to each rhyme
  if (id === 'humpty-dumpty' || motif === 'wall') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#DBEAFE" />
        <circle cx="265" cy="48" r="24" fill="#FDE047" />
        <ellipse cx="78" cy="54" rx="34" ry="16" fill="#FFFFFF" />
        <ellipse cx="105" cy="50" rx="22" ry="14" fill="#FFFFFF" />
        {/* Brick wall */}
        <rect x="0" y="156" width="320" height="84" fill="#F97316" />
        <rect x="0" y="150" width="320" height="14" fill="#E2E8F0" />
        <path d="M0 184 H320 M0 212 H320 M64 164 V184 M160 164 V184 M256 164 V184 M112 184 V212 M208 184 V212" stroke="#C2410C" strokeWidth="3" />
        {/* Smiling Humpty Dumpty */}
        <ellipse cx="160" cy="112" rx="36" ry="44" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
        <rect x="134" y="128" width="52" height="20" rx="8" fill="#1F6FEB" />
        <circle cx="148" cy="102" r="4" fill="#1E293B" />
        <circle cx="172" cy="102" r="4" fill="#1E293B" />
        <path d="M148 115 Q160 125 172 115" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M126 116 L108 104 M194 116 L212 104" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
      </svg>
    );
  }

  if (id === 'jack-and-jill' || motif === 'water') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E0F2FE" />
        <path d="M0 240 Q160 70 320 240 Z" fill="#86EFAC" />
        <path d="M0 240 Q210 130 320 190 V240 Z" fill="#3BB873" />
        {/* Water pail */}
        <path d="M138 112 L144 150 H176 L182 112 Z" fill="#1F6FEB" stroke="#0A2A66" strokeWidth="3" />
        <path d="M140 112 Q160 84 180 112" fill="none" stroke="#0A2A66" strokeWidth="3.5" />
        <ellipse cx="160" cy="112" rx="22" ry="6" fill="#93C5FD" />
        {/* Water splashes */}
        <circle cx="122" cy="126" r="5" fill="#60A5FA" />
        <circle cx="198" cy="122" r="6" fill="#60A5FA" />
        <circle cx="110" cy="144" r="4" fill="#60A5FA" />
      </svg>
    );
  }

  if (id === 'peter-peter-pumpkin-eater' || motif === 'pumpkin') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#EFF6FF" />
        <rect x="0" y="175" width="320" height="65" fill="#BBF7D0" />
        <path d="M160 70 C160 52 178 46 184 54" stroke="#15803D" strokeWidth="8" fill="none" strokeLinecap="round" />
        <ellipse cx="160" cy="138" rx="70" ry="52" fill="#EA580C" />
        <ellipse cx="160" cy="138" rx="46" ry="52" fill="#F97316" />
        <ellipse cx="160" cy="138" rx="22" ry="52" fill="#FB923C" />
        {/* Cozy window inside pumpkin shell */}
        <rect x="142" y="114" width="36" height="44" rx="18" fill="#FEF08A" stroke="#7C2D12" strokeWidth="3" />
        <line x1="160" y1="114" x2="160" y2="158" stroke="#7C2D12" strokeWidth="2.5" />
        <line x1="142" y1="136" x2="178" y2="136" stroke="#7C2D12" strokeWidth="2.5" />
      </svg>
    );
  }

  if (id === 'jack-be-nimble' || motif === 'candle') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E3EEFF" />
        <rect x="0" y="190" width="320" height="50" fill="#CBD5E1" />
        {/* Brass candlestick & bright candle */}
        <ellipse cx="160" cy="196" rx="34" ry="8" fill="#F59E0B" />
        <rect x="152" y="168" width="16" height="28" fill="#FBBF24" />
        <rect x="144" y="102" width="32" height="68" rx="6" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2" />
        <path d="M160 66 C172 82 170 98 160 100 C150 98 148 82 160 66 Z" fill="#FB923C" />
        <path d="M160 76 C166 86 164 95 160 97 C156 95 154 86 160 76 Z" fill="#FDE047" />
        {/* Jump arc */}
        <path d="M62 170 Q160 18 258 170" fill="none" stroke="#1F6FEB" strokeWidth="4" strokeDasharray="8 8" strokeLinecap="round" />
        <circle cx="258" cy="170" r="8" fill="#187A41" />
      </svg>
    );
  }

  if (motif === 'jellyfish') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#BAE6FD" />
        <path d="M0 182 Q80 165 160 182 T320 182 V240 H0 Z" fill="#38BDF8" />
        <ellipse cx="160" cy="194" rx="88" ry="26" fill="#64748B" />
        {[95, 160, 225].map((x, idx) => (
          <g key={x} transform={`translate(${x}, ${idx === 1 ? 82 : 96})`}>
            <path d="M-24 14 C-24 -12 24 -12 24 14 Z" fill={idx === 1 ? '#1F6FEB' : '#3BB873'} />
            <circle cx="-8" cy="5" r="2.5" fill="#FFFFFF" />
            <circle cx="8" cy="5" r="2.5" fill="#FFFFFF" />
            <path d="M-12 16 Q-14 34 -8 44 M0 16 Q2 36 -2 46 M12 16 Q14 34 8 44" stroke={idx === 1 ? '#1F6FEB' : '#187A41'} strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    );
  }

  if (motif === 'turtle') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E0F2FE" />
        <ellipse cx="160" cy="196" rx="135" ry="28" fill="#60A5FA" opacity="0.45" />
        <ellipse cx="160" cy="182" rx="95" ry="18" fill="#94A3B8" />
        {/* Happy green turtle */}
        <path d="M88 156 C88 92 212 92 212 156 Z" fill="#187A41" />
        <circle cx="132" cy="134" r="14" fill="#3BB873" />
        <circle cx="164" cy="126" r="14" fill="#3BB873" />
        <circle cx="190" cy="142" r="10" fill="#3BB873" />
        <circle cx="232" cy="138" r="20" fill="#3BB873" />
        <circle cx="238" cy="133" r="3.5" fill="#0A2A66" />
        <path d="M226 144 Q234 150 242 144" stroke="#0A2A66" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="108" y="154" width="22" height="18" rx="8" fill="#3BB873" />
        <rect x="174" y="154" width="22" height="18" rx="8" fill="#3BB873" />
      </svg>
    );
  }

  if (motif === 'colors') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#F8FAFC" />
        {[
          { x: 62, y: 80, c: '#EF4444' },
          { x: 118, y: 66, c: '#F59E0B' },
          { x: 176, y: 66, c: '#3BB873' },
          { x: 234, y: 80, c: '#1F6FEB' },
          { x: 90, y: 148, c: '#EC4899' },
          { x: 160, y: 152, c: '#8B5CF6' },
          { x: 230, y: 148, c: '#92400E' },
        ].map((dot, idx) => (
          <g key={idx}>
            <circle cx={dot.x} cy={dot.y} r="28" fill={dot.c} />
            <circle cx={dot.x - 8} cy={dot.y - 8} r="7" fill="#FFFFFF" opacity="0.35" />
          </g>
        ))}
      </svg>
    );
  }

  if (motif === 'bee') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E3EEFF" />
        <path d="M0 190 Q160 155 320 190 V240 H0 Z" fill="#86EFAC" />
        <ellipse cx="136" cy="84" rx="28" ry="18" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
        <ellipse cx="182" cy="84" rx="28" ry="18" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
        <ellipse cx="160" cy="126" rx="54" ry="38" fill="#FACC15" stroke="#1E293B" strokeWidth="4" />
        <path d="M138 92 V160 M162 88 V164 M186 94 V158" stroke="#1E293B" strokeWidth="10" />
        <circle cx="114" cy="118" r="4.5" fill="#1E293B" />
        <path d="M108 130 Q116 138 124 130" stroke="#1E293B" strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (motif === 'monkey') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E3F6EA" />
        <path d="M0 44 Q160 72 320 44" stroke="#78350F" strokeWidth="18" fill="none" />
        <circle cx="80" cy="40" r="24" fill="#187A41" />
        <circle cx="240" cy="36" r="26" fill="#3BB873" />
        {/* Happy monkey face */}
        <circle cx="160" cy="118" r="36" fill="#92400E" />
        <circle cx="122" cy="114" r="14" fill="#92400E" />
        <circle cx="198" cy="114" r="14" fill="#92400E" />
        <ellipse cx="160" cy="126" rx="26" ry="20" fill="#FDE68A" />
        <circle cx="148" cy="112" r="4" fill="#1E293B" />
        <circle cx="172" cy="112" r="4" fill="#1E293B" />
        <path d="M148 130 Q160 140 172 130" stroke="#78350F" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* Friendly pond alligator below */}
        <rect x="64" y="188" width="192" height="30" rx="15" fill="#187A41" />
        <circle cx="222" cy="186" r="10" fill="#187A41" />
        <circle cx="224" cy="184" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }

  if (motif === 'glasses') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E3EEFF" />
        <circle cx="110" cy="120" r="44" fill="#FFFFFF" stroke="#0A2A66" strokeWidth="8" />
        <circle cx="210" cy="120" r="44" fill="#FFFFFF" stroke="#0A2A66" strokeWidth="8" />
        <path d="M154 116 Q160 108 166 116" stroke="#0A2A66" strokeWidth="8" fill="none" strokeLinecap="round" />
        <circle cx="96" cy="108" r="10" fill="#BAE6FD" />
        <circle cx="196" cy="108" r="10" fill="#BAE6FD" />
      </svg>
    );
  }

  if (motif === 'kittens') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#EFF6FF" />
        {[82, 160, 238].map((x, idx) => (
          <g key={x} transform={`translate(${x}, 110)`}>
            <polygon points="-24,-18 -14,-44 -2,-24" fill={idx === 1 ? '#F97316' : '#475569'} />
            <polygon points="24,-18 14,-44 2,-24" fill={idx === 1 ? '#F97316' : '#475569'} />
            <circle cx="0" cy="0" r="28" fill={idx === 1 ? '#FB923C' : idx === 0 ? '#64748B' : '#94A3B8'} />
            <circle cx="-9" cy="-4" r="3" fill="#0F172A" />
            <circle cx="9" cy="-4" r="3" fill="#0F172A" />
            <polygon points="-4,4 4,4 0,9" fill="#FDA4AF" />
            {/* Cozy red/blue/green mittens */}
            <rect x="-20" y="42" width="18" height="26" rx="9" fill={idx === 0 ? '#1F6FEB' : idx === 1 ? '#187A41' : '#EF4444'} />
            <rect x="4" y="42" width="18" height="26" rx="9" fill={idx === 0 ? '#1F6FEB' : idx === 1 ? '#187A41' : '#EF4444'} />
          </g>
        ))}
      </svg>
    );
  }

  if (motif === 'blackbird' || motif === 'bird') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#DBEAFE" />
        <rect x="0" y="166" width="320" height="74" fill="#94A3B8" />
        <rect x="0" y="160" width="320" height="12" fill="#CBD5E1" />
        {[110, 210].map((x, idx) => (
          <g key={x} transform={`translate(${x}, 126)`}>
            <ellipse cx="0" cy="6" rx="26" ry="20" fill="#1E293B" />
            <circle cx={idx === 0 ? 18 : -18} cy="-12" r="14" fill="#1E293B" />
            <polygon points={idx === 0 ? '30,-14 42,-10 30,-6' : '-30,-14 -42,-10 -30,-6'} fill="#F59E0B" />
            <circle cx={idx === 0 ? 22 : -22} cy="-15" r="2.5" fill="#FFFFFF" />
          </g>
        ))}
      </svg>
    );
  }

  if (motif === 'bridge') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E0F2FE" />
        <rect x="0" y="175" width="320" height="65" fill="#38BDF8" />
        <rect x="64" y="54" width="34" height="130" fill="#64748B" />
        <rect x="222" y="54" width="34" height="130" fill="#64748B" />
        <polygon points="60,54 81,28 102,54" fill="#187A41" />
        <polygon points="218,54 239,28 260,54" fill="#187A41" />
        <rect x="98" y="88" width="124" height="14" fill="#475569" />
        <rect x="20" y="142" width="280" height="16" fill="#0A2A66" />
      </svg>
    );
  }

  if (motif === 'bread' || motif === 'muffin' || motif === 'pie') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#FEF9C3" />
        <rect x="0" y="168" width="320" height="72" fill="#E3EEFF" />
        <ellipse cx="160" cy="176" rx="98" ry="18" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
        <path d="M90 156 C90 92 230 92 230 156 Z" fill="#D97706" />
        <path d="M160 100 V152 M122 128 H198" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" />
      </svg>
    );
  }

  if (motif === 'shoe' || motif === 'cane' || motif === 'feet' || motif === 'socks') {
    return (
      <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
        <rect width="320" height="240" fill="#E3F6EA" />
        <rect x="44" y="42" width="232" height="156" rx="28" fill="#FFFFFF" stroke="#B6E8CA" strokeWidth="4" />
        <text
          x="160"
          y="134"
          textAnchor="middle"
          fill="#187A41"
          fontFamily="var(--font-toddler)"
          fontSize="54"
          fontWeight="700"
        >
          1 · 2 · 3
        </text>
        <circle cx="90" cy="166" r="10" fill="#1F6FEB" />
        <circle cx="160" cy="166" r="10" fill="#3BB873" />
        <circle cx="230" cy="166" r="10" fill="#0A2A66" />
      </svg>
    );
  }

  // Default warm storybook hills & character motif
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" role="img" aria-label={card.title}>
      <rect width="320" height="240" fill="#E3EEFF" />
      <circle cx="256" cy="54" r="24" fill="#FDE047" />
      <path d="M0 176 Q100 132 200 166 T320 156 V240 H0 Z" fill="#3BB873" />
      <path d="M0 198 Q140 168 320 202 V240 H0 Z" fill="#187A41" />
      <rect x="92" y="72" width="136" height="92" rx="20" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="4" />
      <line x1="160" y1="74" x2="160" y2="162" stroke="#C7DCFF" strokeWidth="3" />
      <circle cx="126" cy="116" r="14" fill="#E3EEFF" />
      <circle cx="194" cy="116" r="14" fill="#E3F6EA" />
    </svg>
  );
};

interface RhymePictureCardProps {
  card: NurseryRhymeCard;
  size?: 'thumbnail' | 'banner' | 'grid-card';
}

export const RhymePictureCard: React.FC<RhymePictureCardProps> = ({
  card,
  size = 'thumbnail',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const photo = PHOTO_BY_RHYME_ID[card.id];

  const sizeClass =
    size === 'banner'
      ? 'aspect-4/3 w-full max-w-[360px] rounded-[24px]'
      : size === 'grid-card'
      ? 'aspect-4/3 w-full rounded-xl sm:h-[72px] sm:w-[96px] sm:aspect-auto'
      : 'h-[78px] w-[104px] rounded-[16px]';

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[#C7DCFF] bg-[#F5F8FC] ${sizeClass}`}
    >
      {photo && !imgFailed ? (
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <StorybookFallbackScene card={card} />
      )}
    </div>
  );
};
