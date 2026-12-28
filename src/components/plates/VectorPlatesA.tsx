import React from 'react';

export interface SvgPlateProps {
  svgRef?: React.Ref<SVGSVGElement>;
  className?: string;
}

const FONT_DISPLAY = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_BODY = '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_TODDLER = '"Andika", "Plus Jakarta Sans", sans-serif';
const FONT_MONO = '"JetBrains Mono", monospace';

export const DesignSystemPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  const swatches = [
    { name: 'Blue 900', hex: '#0A2A66', bg: '#0A2A66', fg: '#FFFFFF', border: false },
    { name: 'Blue 600', hex: '#1F6FEB', bg: '#1F6FEB', fg: '#FFFFFF', border: false },
    { name: 'Blue 100', hex: '#E3EEFF', bg: '#E3EEFF', fg: '#10213F', border: false },
    { name: 'Green 700', hex: '#187A41', bg: '#187A41', fg: '#FFFFFF', border: false },
    { name: 'Green 500', hex: '#3BB873', bg: '#3BB873', fg: '#FFFFFF', border: false },
    { name: 'Green 100', hex: '#E3F6EA', bg: '#E3F6EA', fg: '#10213F', border: false },
    { name: 'Ink', hex: '#10213F', bg: '#10213F', fg: '#FFFFFF', border: false },
    { name: 'Slate', hex: '#4A5B78', bg: '#4A5B78', fg: '#FFFFFF', border: false },
    { name: 'Mist', hex: '#F5F8FC', bg: '#F5F8FC', fg: '#10213F', border: true },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Talent Farm Design System color palette, 1.25 typography scale, and three interface temperaments"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      {/* Brand Header */}
      <circle cx="92" cy="84" r="30" fill="#1F6FEB" />
      <path d="M92 98 V74" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M92 84 C83 84 78 76 80 69 C87 69 92 75 92 84 Z" fill="#3BB873" />
      <path d="M92 80 C101 80 106 72 104 65 C97 65 92 71 92 80 Z" fill="#E3F6EA" />

      <text x="142" y="84" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Talent Farm
      </text>
      <text x="142" y="114" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="19" fontWeight="400">
        Design system · one palette, three temperaments
      </text>

      {/* Palette Section */}
      <text x="64" y="182" fill="#4A5B78" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="700" letterSpacing="1.6">
        PALETTE
      </text>

      {swatches.map((swatch, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const x = 64 + col * 232;
        const y = 204 + row * 136;
        return (
          <g key={swatch.name}>
            <rect
              x={x}
              y={y}
              width="214"
              height="118"
              rx="14"
              fill={swatch.bg}
              stroke={swatch.border ? '#CBD5E1' : 'none'}
              strokeWidth={swatch.border ? 1.5 : 0}
            />
            <text x={x + 18} y={y + 74} fill={swatch.fg} fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="600">
              {swatch.name}
            </text>
            <text x={x + 18} y={y + 98} fill={swatch.fg} fontFamily={FONT_MONO} fontSize="15" opacity="0.9">
              {swatch.hex}
            </text>
          </g>
        );
      })}

      {/* Type Scale Section */}
      <text x="816" y="182" fill="#4A5B78" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="700" letterSpacing="1.6">
        TYPE SCALE · RATIO 1.25
      </text>

      <text x="816" y="302" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Toddler · Andika 72
      </text>
      <text x="1028" y="308" fill="#1F6FEB" fontFamily={FONT_TODDLER} fontSize="72" fontWeight="700">
        Aa 123
      </text>
      <line x1="816" y1="336" x2="1536" y2="336" stroke="#E2E8F0" strokeWidth="1.5" />

      <text x="816" y="396" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Secondary · 39
      </text>
      <text x="1028" y="400" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="39" fontWeight="700">
        Portfolio
      </text>
      <line x1="816" y1="426" x2="1536" y2="426" stroke="#E2E8F0" strokeWidth="1.5" />

      <text x="816" y="476" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Primary H1 · 31
      </text>
      <text x="1028" y="480" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="31" fontWeight="700">
        Skill tree
      </text>
      <line x1="816" y1="504" x2="1536" y2="504" stroke="#E2E8F0" strokeWidth="1.5" />

      <text x="816" y="550" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Title · 25
      </text>
      <text x="1028" y="553" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="25" fontWeight="600">
        Fractions, level 4
      </text>
      <line x1="816" y1="576" x2="1536" y2="576" stroke="#E2E8F0" strokeWidth="1.5" />

      <text x="816" y="618" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Body 16 · Caption 12
      </text>
      <text x="1028" y="618" fill="#10213F" fontFamily={FONT_BODY} fontSize="17" fontWeight="400">
        Keep going, you are close.
      </text>
      <text x="1256" y="618" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="14" fontWeight="400">
        Updated today
      </text>

      {/* Three Temperament Cards */}
      <g transform="translate(64, 710)">
        <rect width="468" height="224" rx="22" fill="#E3EEFF" stroke="#C7DCFF" strokeWidth="1.5" />
        <text x="32" y="54" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="23" fontWeight="700">
          Toddler · low-stimulation
        </text>
        <text x="32" y="96" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          Blue 100 canvas, flat colour, 28px radii, one
        </text>
        <text x="32" y="124" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          action per screen, no autoplay sound,
        </text>
        <text x="32" y="152" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          72px targets with gentle botanical visuals.
        </text>
        <text x="32" y="194" fill="#187A41" fontFamily={FONT_MONO} fontSize="14" fontWeight="500">
          CALM PROFILE · AGES 2–5
        </text>
      </g>

      <g transform="translate(566, 710)">
        <rect width="468" height="224" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="32" y="54" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="23" fontWeight="700">
          Primary · structured
        </text>
        <text x="32" y="96" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          Skill-tree nodes: green mastered, blue
        </text>
        <text x="32" y="124" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          current, grey locked. Clear progression
        </text>
        <text x="32" y="152" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          levels with 48px touch targets.
        </text>
        <text x="32" y="194" fill="#1F6FEB" fontFamily={FONT_MONO} fontSize="14" fontWeight="500">
          BALANCED PROFILE · AGES 6–11
        </text>
      </g>

      <g transform="translate(1068, 710)">
        <rect width="468" height="224" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="32" y="54" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="23" fontWeight="700">
          Secondary · portfolio hub
        </text>
        <text x="32" y="96" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          Editorial grid on crisp white, Ink text,
        </text>
        <text x="32" y="124" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          deep navy mentor session header, and
        </text>
        <text x="32" y="152" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          green marks mentor-approved work.
        </text>
        <text x="32" y="194" fill="#0A2A66" fontFamily={FONT_MONO} fontSize="14" fontWeight="500">
          FOCUS PROFILE · AGES 12+
        </text>
      </g>
    </svg>
  );
};

export const SharedAuthHubPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Shared Auth Hub wireframe showing Welcome, Parent Sign In, and Child Profile Selector"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="84" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Shared auth hub
      </text>
      <text x="64" y="118" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        One parent-owned Talent Farm ID. Children pick a profile and never handle passwords.
      </text>

      {/* Step Titles */}
      <text x="116" y="178" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="700">
        1 · Welcome
      </text>
      <text x="606" y="178" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="700">
        2 · Parent sign in
      </text>
      <text x="1096" y="178" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="700">
        3 · Who is learning?
      </text>

      {/* Frame 1: Welcome */}
      <g transform="translate(116, 204)">
        <rect width="388" height="650" rx="30" fill="#F5F8FC" stroke="#1F6FEB" strokeWidth="3" />
        <circle cx="194" cy="186" r="50" fill="#1F6FEB" />
        <path d="M194 210 V172" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M194 188 C180 188 172 176 176 164 C188 164 194 174 194 188 Z" fill="#3BB873" />
        <path d="M194 182 C208 182 216 170 212 158 C200 158 194 168 194 182 Z" fill="#E3F6EA" />

        <text x="194" y="294" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="700">
          Talent Farm
        </text>
        <text x="194" y="324" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
          Calm learning for every stage
        </text>

        <rect x="36" y="406" width="316" height="60" rx="14" fill="#1F6FEB" />
        <text x="194" y="443" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="600">
          Sign in
        </text>

        <rect x="36" y="484" width="316" height="60" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" />
        <text x="194" y="521" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Create family account
        </text>

        <text x="194" y="586" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="15">
          Children: ask a parent to sign in first.
        </text>
      </g>
      <text x="116" y="892" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Single entry for all three apps. Deep links
      </text>
      <text x="116" y="916" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        always return here.
      </text>

      {/* Arrow 1 -> 2 */}
      <path d="M524 528 H576 M566 518 L576 528 L566 538" fill="none" stroke="#187A41" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame 2: Parent sign in */}
      <g transform="translate(606, 204)">
        <rect width="388" height="650" rx="30" fill="#F5F8FC" stroke="#1F6FEB" strokeWidth="3" />
        <text x="36" y="76" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="27" fontWeight="700">
          Parent sign in
        </text>

        <rect x="36" y="114" width="316" height="64" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="56" y="152" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          Email
        </text>

        <rect x="36" y="196" width="316" height="64" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="56" y="234" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="18">
          Password
        </text>

        <rect x="36" y="282" width="316" height="62" rx="14" fill="#1F6FEB" />
        <text x="194" y="320" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="600">
          Continue
        </text>

        <text x="194" y="384" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
          or
        </text>

        <rect x="36" y="410" width="316" height="58" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" />
        <text x="194" y="446" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Use a passkey
        </text>

        <rect x="36" y="484" width="316" height="58" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" />
        <text x="194" y="520" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Continue with Google
        </text>

        <text x="194" y="582" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="600" textDecoration="underline">
          Forgot password?
        </text>
      </g>
      <text x="606" y="892" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Passkey first, email as fallback. Session stays
      </text>
      <text x="606" y="916" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        on the family device.
      </text>

      {/* Arrow 2 -> 3 */}
      <path d="M1014 528 H1066 M1056 518 L1066 528 L1056 538" fill="none" stroke="#187A41" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />

      {/* Frame 3: Who is learning? */}
      <g transform="translate(1096, 204)">
        <rect width="388" height="650" rx="30" fill="#F5F8FC" stroke="#1F6FEB" strokeWidth="3" />
        <text x="36" y="76" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="27" fontWeight="700">
          Who is learning?
        </text>

        {/* Mia */}
        <rect x="36" y="114" width="316" height="96" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="80" cy="162" r="26" fill="#3BB873" />
        <text x="80" y="169" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">M</text>
        <text x="122" y="168" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="600">Mia · 3</text>
        <rect x="224" y="144" width="108" height="34" rx="10" fill="#E3EEFF" />
        <text x="278" y="166" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="600">Toddler app</text>

        {/* Leo */}
        <rect x="36" y="226" width="316" height="96" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="80" cy="274" r="26" fill="#1F6FEB" />
        <text x="80" y="281" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">L</text>
        <text x="122" y="280" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="600">Leo · 8</text>
        <rect x="224" y="256" width="108" height="34" rx="10" fill="#E3F6EA" />
        <text x="278" y="278" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="600">Primary app</text>

        {/* Ada */}
        <rect x="36" y="338" width="316" height="96" rx="16" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <circle cx="80" cy="386" r="26" fill="#0A2A66" />
        <text x="80" y="393" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">A</text>
        <text x="122" y="392" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="600">Ada · 14</text>
        <rect x="216" y="366" width="116" height="40" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1" />
        <text x="274" y="391" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="600">Secondary</text>

        {/* Add Child */}
        <rect x="36" y="454" width="316" height="62" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" strokeDasharray="7 5" />
        <text x="194" y="492" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          + Add child
        </text>

        {/* Parent Area Locked */}
        <rect x="36" y="544" width="316" height="62" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" />
        <text x="194" y="582" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Parent area (locked)
        </text>
      </g>
      <text x="1096" y="892" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Routes by age band: 2–5 Toddler, 6–11
      </text>
      <text x="1096" y="916" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Primary, 12+ Secondary. Parents can override.
      </text>
    </svg>
  );
};

export const ParentGatedSettingsPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  const steps = [
    { num: '1', title: 'Hold the corner gear', bg: '#E3EEFF', desc1: 'A tap does nothing. A', desc2: 'filling ring shows progress.', badge: '#1F6FEB' },
    { num: '2', title: 'Adult check', bg: '#F5F8FC', desc1: 'PIN, face or fingerprint.', desc2: 'Three misses lock for 60s.', badge: '#1F6FEB' },
    { num: '3', title: 'Settings', bg: '#F5F8FC', desc1: 'Screen time, content level,', desc2: 'profiles. Billing asks again.', badge: '#1F6FEB' },
    { num: '4', title: 'Confirm change', bg: '#F5F8FC', desc1: 'Explicit Save, plus a 10', desc2: 'second Undo window.', badge: '#1F6FEB' },
    { num: '5', title: 'Auto re-lock', bg: '#E3F6EA', desc1: 'Locks after 5 minutes idle', desc2: 'or when the app switches.', badge: '#187A41' },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Parent-gated settings 5-step flow from hold gesture to adult verification and auto re-lock"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="88" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Parent-gated settings
      </text>
      <text x="64" y="124" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        From the toddler app to a protected settings screen and back, with no accidental exits.
      </text>

      {steps.map((step, i) => {
        const x = 64 + i * 304;
        return (
          <g key={step.num}>
            <circle cx={x + 22} cy="214" r="22" fill={step.badge} />
            <text x={x + 22} y="221" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
              {step.num}
            </text>
            <text x={x} y="274" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="21" fontWeight="700">
              {step.title}
            </text>

            <rect x={x} y="298" width="248" height="252" rx="22" fill={step.bg} stroke="#CBD5E1" strokeWidth="1.5" />

            {/* Arrow to next */}
            {i < 4 && (
              <path
                d={`M${x + 262} 424 H${x + 292} M${x + 284} 416 L${x + 292} 424 L${x + 284} 432`}
                fill="none"
                stroke="#187A41"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            <text x={x} y="592" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
              {step.desc1}
            </text>
            <text x={x} y="618" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
              {step.desc2}
            </text>
          </g>
        );
      })}

      {/* Step 1 Inner: Circular Progress */}
      <circle cx="188" cy="400" r="40" fill="none" stroke="#CBD5E1" strokeWidth="7" />
      <path d="M188 360 A40 40 0 1 1 153 420" fill="none" stroke="#187A41" strokeWidth="7" strokeLinecap="round" />
      <text x="188" y="492" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
        Hold 3 seconds
      </text>

      {/* Step 2 Inner: PIN Keypad */}
      <circle cx="436" cy="364" r="12" fill="#1F6FEB" />
      <circle cx="472" cy="364" r="12" fill="#1F6FEB" />
      <circle cx="508" cy="364" r="12" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2.5" />
      <circle cx="544" cy="364" r="12" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2.5" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2].map((c) => (
          <rect
            key={`${r}-${c}`}
            x={424 + c * 52}
            y={400 + r * 42}
            width="40"
            height="30"
            rx="8"
            fill="#E2E8F0"
          />
        ))
      )}

      {/* Step 3 Inner: Settings Rows */}
      <rect x="698" y="344" width="196" height="22" rx="11" fill="#E2E8F0" />
      <rect x="698" y="382" width="196" height="22" rx="11" fill="#E2E8F0" />
      <rect x="698" y="420" width="196" height="22" rx="11" fill="#E2E8F0" />
      <text x="700" y="486" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="700">
        Billing
      </text>
      <text x="892" y="486" textAnchor="end" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="600">
        Re-verify
      </text>

      {/* Step 4 Inner: Confirm Change */}
      <text x="1100" y="366" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
        Daily limit
      </text>
      <text x="1100" y="418" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="27" fontWeight="700">
        45 → 30 min
      </text>
      <rect x="1008" y="460" width="84" height="36" rx="10" fill="#1F6FEB" />
      <text x="1050" y="483" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="600">
        Save
      </text>
      <rect x="1108" y="460" width="84" height="36" rx="10" fill="#E2E8F0" />
      <text x="1150" y="483" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="600">
        Undo
      </text>

      {/* Step 5 Inner: Auto Re-Lock */}
      <text x="1404" y="410" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="700">
        Back to Mia's app
      </text>
      <text x="1404" y="446" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="600">
        Parent area locked
      </text>

      {/* Bottom Gate Rule Banner */}
      <rect x="64" y="728" width="1472" height="72" rx="16" fill="#E3F6EA" stroke="#BDE8CD" strokeWidth="1.5" />
      <text x="96" y="771" fill="#10213F" fontFamily={FONT_BODY} fontSize="19">
        <tspan fontWeight="700">Gate rule.</tspan> Every exit from the child space (settings, purchases, external links, sign-out) passes the adult check. The PIN is never shown on child screens.
      </text>
    </svg>
  );
};

export const StudentDashboardsPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Student dashboards for Mia (Toddler), Leo (Primary Skill Tree), and Ada (Secondary Studio)"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="80" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Student dashboards
      </text>
      <text x="64" y="114" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        Toddler home, primary skill tree, and secondary portfolio hub sharing one design grammar.
      </text>

      {/* 1. Toddler Dashboard: Mia */}
      <g transform="translate(64, 152)">
        <rect width="456" height="786" rx="34" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="2.5" />
        {/* Gentle Seedling Avatar */}
        <circle cx="72" cy="72" r="32" fill="#1F6FEB" />
        <path d="M72 86 V62" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M72 72 C62 72 58 62 62 56 C70 56 72 64 72 72 Z" fill="#3BB873" />
        <path d="M72 68 C82 68 86 58 82 52 C74 52 72 60 72 68 Z" fill="#E3F6EA" />

        <text x="122" y="84" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="32" fontWeight="700">
          Hi, Mia!
        </text>

        {/* Watch Card */}
        <rect x="30" y="134" width="396" height="164" rx="28" fill="#1F6FEB" />
        <circle cx="136" cy="216" r="30" fill="#FFFFFF" />
        <polygon points="128,203 150,216 128,229" fill="#1F6FEB" />
        <text x="184" y="226" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="700">
          Watch
        </text>

        {/* A Trace Card */}
        <rect x="30" y="320" width="396" height="164" rx="28" fill="#187A41" />
        <text x="132" y="424" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_TODDLER} fontSize="66" fontWeight="700">
          A
        </text>
        <text x="186" y="414" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="700">
          Trace
        </text>

        {/* 1 2 3 Card */}
        <rect x="30" y="506" width="396" height="164" rx="28" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="3" />
        {/* Gentle Flower Accents */}
        <circle cx="96" cy="564" r="10" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="2" />
        <line x1="96" y1="574" x2="96" y2="594" stroke="#187A41" strokeWidth="2.5" />
        <circle cx="360" cy="564" r="10" fill="#E3F6EA" stroke="#3BB873" strokeWidth="2" />
        <line x1="360" y1="574" x2="360" y2="594" stroke="#187A41" strokeWidth="2.5" />
        <text x="228" y="604" textAnchor="middle" fill="#10213F" fontFamily={FONT_TODDLER} fontSize="46" fontWeight="700">
          1  2  3
        </text>

        {/* Garden Dots & Hold Gear */}
        <circle cx="48" cy="726" r="15" fill="#3BB873" />
        <circle cx="88" cy="726" r="15" fill="#3BB873" />
        <circle cx="128" cy="726" r="15" fill="#3BB873" />
        <circle cx="168" cy="726" r="15" fill="#FFFFFF" />
        <circle cx="208" cy="726" r="15" fill="#FFFFFF" />
        <circle cx="394" cy="726" r="28" fill="none" stroke="#10213F" strokeWidth="3" />
        <circle cx="394" cy="726" r="9" fill="none" stroke="#10213F" strokeWidth="2.5" />
      </g>

      {/* 2. Primary Dashboard: Leo */}
      <g transform="translate(572, 152)">
        <rect width="456" height="786" rx="34" fill="#F5F8FC" stroke="#1F6FEB" strokeWidth="2.5" />
        <text x="34" y="68" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="700">
          Hi, Leo
        </text>
        <rect x="292" y="40" width="132" height="36" rx="18" fill="#E3F6EA" stroke="#BDE8CD" strokeWidth="1.5" />
        <text x="358" y="64" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="600">
          5-day streak
        </text>

        <text x="34" y="114" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="22" fontWeight="600">
          Fractions · Level 4
        </text>

        {/* Skill Tree Path */}
        <line x1="168" y1="224" x2="278" y2="314" stroke="#B6CBEF" strokeWidth="6" strokeLinecap="round" />
        <line x1="278" y1="314" x2="150" y2="414" stroke="#B6CBEF" strokeWidth="6" strokeLinecap="round" />
        <line x1="150" y1="414" x2="278" y2="508" stroke="#B6CBEF" strokeWidth="6" strokeLinecap="round" />
        <line x1="278" y1="508" x2="116" y2="574" stroke="#B6CBEF" strokeWidth="6" strokeLinecap="round" />

        {/* Node 5: Locked */}
        <circle cx="168" cy="224" r="28" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
        <text x="214" y="230" fill="#4A5B78" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Mixed numbers
        </text>

        {/* Node 4: Active Current */}
        <circle cx="278" cy="314" r="36" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="3.5" />
        <circle cx="278" cy="314" r="24" fill="#1F6FEB" />
        <text x="328" y="320" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
          Add fractions
        </text>

        {/* Node 3: Mastered */}
        <circle cx="150" cy="414" r="28" fill="#187A41" />
        <path d="M140 414 L147 421 L161 407" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="194" y="420" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Compare
        </text>

        {/* Node 2: Mastered */}
        <circle cx="278" cy="508" r="28" fill="#187A41" />
        <path d="M268 508 L275 515 L289 501" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="320" y="514" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Quarters
        </text>

        {/* Node 1: Mastered */}
        <circle cx="116" cy="574" r="28" fill="#187A41" />
        <path d="M106 574 L113 581 L127 567" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <text x="158" y="580" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Halves
        </text>

        {/* Progress Bar */}
        <text x="34" y="654" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          62% to Level 5
        </text>
        <rect x="34" y="670" width="388" height="14" rx="7" fill="#E2E8F0" />
        <rect x="34" y="670" width="242" height="14" rx="7" fill="#187A41" />

        <rect x="34" y="704" width="388" height="58" rx="16" fill="#1F6FEB" />
        <text x="228" y="740" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="600">
          Continue: Add fractions
        </text>
      </g>

      {/* 3. Secondary Dashboard: Ada */}
      <g transform="translate(1080, 152)">
        <rect width="456" height="786" rx="34" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2.5" />
        <text x="34" y="68" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="700">
          Ada’s studio
        </text>
        <text x="34" y="100" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          4 projects · 2 mentor-approved
        </text>

        {/* Next Mentor Session Card */}
        <rect x="30" y="124" width="396" height="184" rx="22" fill="#0A2A66" />
        <text x="54" y="160" fill="#B6CBEF" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="700" letterSpacing="1">
          NEXT MENTOR SESSION
        </text>
        <text x="54" y="198" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="700">
          Thu · 4:00 PM
        </text>
        <text x="54" y="228" fill="#E3EEFF" fontFamily={FONT_BODY} fontSize="17">
          Review: data story draft
        </text>
        <rect x="54" y="248" width="136" height="40" rx="12" fill="#FFFFFF" />
        <text x="122" y="274" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="700">
          Open notes
        </text>

        {/* 2x2 Project Grid */}
        {[
          { title: 'Robotics log', status: 'Approved', thumb: '#E3EEFF', pillBg: '#E3F6EA', pillFg: '#187A41', x: 30, y: 332 },
          { title: 'Poetry set', status: 'Approved', thumb: '#E3F6EA', pillBg: '#E3F6EA', pillFg: '#187A41', x: 236, y: 332 },
          { title: 'Data story', status: 'In review', thumb: '#E3F6EA', pillBg: '#E3EEFF', pillFg: '#0A2A66', x: 30, y: 516 },
          { title: 'Prototype', status: 'Draft', thumb: '#E3EEFF', pillBg: '#F5F8FC', pillFg: '#4A5B78', x: 236, y: 516 },
        ].map((card) => (
          <g key={card.title} transform={`translate(${card.x}, ${card.y})`}>
            <rect width="190" height="168" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="10" y="10" width="170" height="80" rx="12" fill={card.thumb} />
            <text x="16" y="118" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="700">
              {card.title}
            </text>
            <rect x="16" y="130" width="96" height="26" rx="8" fill={card.pillBg} />
            <text x="64" y="148" textAnchor="middle" fill={card.pillFg} fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="600">
              {card.status}
            </text>
          </g>
        ))}

        {/* Add to Portfolio */}
        <rect x="30" y="704" width="396" height="58" rx="16" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2" />
        <text x="228" y="740" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="600">
          Add to portfolio
        </text>
      </g>
    </svg>
  );
};
