import React from 'react';
import { SvgPlateProps } from './VectorPlatesA';

const FONT_DISPLAY = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_BODY = '"DM Sans", -apple-system, BlinkMacSystemFont, sans-serif';
const FONT_TODDLER = '"Andika", "Plus Jakarta Sans", sans-serif';
const FONT_DYSLEXIA = '"Lexend", "DM Sans", sans-serif';
const FONT_MONO = '"JetBrains Mono", monospace';

export const SecondaryMentorshipHubPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  const projects = [
    {
      title: 'Solar Rover Telemetry Log',
      discipline: 'Robotics · Grade 9',
      status: 'Mentor approved',
      statusBg: '#E3F6EA',
      statusFg: '#187A41',
      thumbBg: '#E3EEFF',
      updated: 'Updated 2d ago',
      x: 64,
      y: 410,
    },
    {
      title: 'Coastal Ecology Poetry Set',
      discipline: 'Humanities · Anthology',
      status: 'Mentor approved',
      statusBg: '#E3F6EA',
      statusFg: '#187A41',
      thumbBg: '#E3F6EA',
      updated: 'Updated 5d ago',
      x: 564,
      y: 410,
    },
    {
      title: 'Urban Heat Island Data Story',
      discipline: 'Data Science · Draft v3',
      status: 'In mentor review',
      statusBg: '#E3EEFF',
      statusFg: '#0A2A66',
      thumbBg: '#E3F6EA',
      updated: 'Session Thu 4 PM',
      x: 64,
      y: 668,
    },
    {
      title: 'Low-Cost Water Filter Prototype',
      discipline: 'Design Engineering · Lab',
      status: 'Draft in progress',
      statusBg: '#F5F8FC',
      statusFg: '#4A5B78',
      thumbBg: '#E3EEFF',
      updated: '3 checkpoints left',
      x: 564,
      y: 668,
    },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Secondary portfolio and mentorship hub desktop layout with mentor session banner, project grid, and feedback panel"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      {/* Header */}
      <text x="64" y="80" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="39" fontWeight="700">
        Ada’s studio · Portfolio & mentorship hub
      </text>
      <text x="64" y="114" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="19">
        Secondary 12+ · Editorial grid on white, deep navy session framing, and explicit green mentor sign-off.
      </text>

      {/* Primary Action */}
      <rect x="1318" y="56" width="218" height="48" rx="12" fill="#1F6FEB" />
      <text x="1427" y="86" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="600">
        + Add to portfolio
      </text>

      {/* Deep Navy Mentor Session Banner */}
      <rect x="64" y="156" width="976" height="184" rx="20" fill="#0A2A66" />
      <text x="98" y="198" fill="#B6CBEF" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="700" letterSpacing="1.4">
        NEXT MENTOR SESSION · DR. MAYA LIN
      </text>
      <text x="98" y="244" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="700">
        Thursday · 4:00 PM
      </text>
      <text x="98" y="280" fill="#E3EEFF" fontFamily={FONT_BODY} fontSize="18">
        Agenda: Critique Urban Heat Island data story charts & finalize portfolio reflection
      </text>
      <rect x="826" y="220" width="180" height="48" rx="12" fill="#FFFFFF" />
      <text x="916" y="250" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="700">
        Open session notes
      </text>

      {/* Portfolio Grid Section Label */}
      <text x="64" y="384" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="22" fontWeight="700">
        Selected artifacts
      </text>
      <text x="272" y="384" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
        4 projects · 2 mentor-approved · 1 in review
      </text>

      {/* 2x2 Project Cards */}
      {projects.map((p) => (
        <g key={p.title} transform={`translate(${p.x}, ${p.y})`}>
          <rect width="476" height="232" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="18" y="18" width="440" height="92" rx="12" fill={p.thumbBg} />
          {/* Minimalist line-art visual placeholder inside thumbnail */}
          <line x1="42" y1="78" x2="176" y2="78" stroke="#1F6FEB" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          <line x1="42" y1="54" x2="120" y2="54" stroke="#0A2A66" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <circle cx="412" cy="64" r="20" fill="#FFFFFF" opacity="0.7" />
          <path d="M404 64 L410 70 L422 58" fill="none" stroke="#187A41" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

          <text x="20" y="146" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">
            {p.title}
          </text>
          <text x="20" y="174" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="15">
            {p.discipline} · {p.updated}
          </text>
          <rect x="20" y="188" width="152" height="28" rx="8" fill={p.statusBg} />
          <text x="96" y="207" textAnchor="middle" fill={p.statusFg} fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="600">
            {p.status}
          </text>
        </g>
      ))}

      {/* Right Rail: Mentor Notes & Reflection Log */}
      <rect x="1072" y="156" width="464" height="744" rx="22" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="1104" y="206" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="22" fontWeight="700">
        Mentorship critique log
      </text>
      <text x="1104" y="236" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="15">
        Qualitative review · No arbitrary points or leaderboards
      </text>
      <line x1="1104" y1="260" x2="1504" y2="260" stroke="#CBD5E1" strokeWidth="1" />

      {/* Note 1 */}
      <rect x="1104" y="284" width="400" height="164" rx="14" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
      <text x="1124" y="316" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="700">
        APPROVED · ROBOTICS LOG
      </text>
      <text x="1124" y="346" fill="#10213F" fontFamily={FONT_BODY} fontSize="16">
        “Clear calibration tables and sensor error
      </text>
      <text x="1124" y="370" fill="#10213F" fontFamily={FONT_BODY} fontSize="16">
        notes. Ready for term showcase.”
      </text>
      <text x="1124" y="422" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="14">
        Dr. Maya Lin · Nov 24
      </text>

      {/* Note 2 */}
      <rect x="1104" y="472" width="400" height="176" rx="14" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="1.5" />
      <text x="1124" y="504" fill="#1F6FEB" fontFamily={FONT_DISPLAY} fontSize="13" fontWeight="700">
        IN REVIEW · DATA STORY
      </text>
      <text x="1124" y="534" fill="#10213F" fontFamily={FONT_BODY} fontSize="16">
        “Label the baseline temperature line on
      </text>
      <text x="1124" y="558" fill="#10213F" fontFamily={FONT_BODY} fontSize="16">
        Chart 2 before Thursday’s walkthrough.”
      </text>
      <rect x="1124" y="584" width="166" height="42" rx="10" fill="#1F6FEB" />
      <text x="1207" y="610" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="14" fontWeight="600">
        Reply to mentor
      </text>

      {/* Growth Milestones */}
      <text x="1104" y="694" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
        Term readiness
      </text>
      <text x="1104" y="730" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Mentor-approved artifacts
      </text>
      <text x="1504" y="730" textAnchor="end" fill="#10213F" fontFamily={FONT_MONO} fontSize="16" fontWeight="500">
        2 / 4
      </text>
      <rect x="1104" y="746" width="400" height="12" rx="6" fill="#E2E8F0" />
      <rect x="1104" y="746" width="200" height="12" rx="6" fill="#187A41" />

      <text x="1104" y="806" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="16">
        Reflection prompts completed
      </text>
      <text x="1504" y="806" textAnchor="end" fill="#10213F" fontFamily={FONT_MONO} fontSize="16" fontWeight="500">
        3 / 4
      </text>
      <rect x="1104" y="822" width="400" height="12" rx="6" fill="#E2E8F0" />
      <rect x="1104" y="822" width="300" height="12" rx="6" fill="#1F6FEB" />
    </svg>
  );
};

export const StimulationProfilesPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  const specs = [
    {
      title: 'Calm',
      sub: 'Toddlers and sensory-sensitive learners',
      x: 64,
      rows: [
        ['Contrast', 'Soft, 4.5:1 minimum'],
        ['Density', 'One action per screen'],
        ['Motion', 'None'],
        ['Targets', '72px'],
        ['Sound', 'Off by default'],
      ],
    },
    {
      title: 'Balanced',
      sub: 'Most primary learners',
      x: 566,
      rows: [
        ['Contrast', '4.5:1 minimum'],
        ['Density', '3 to 5 items'],
        ['Motion', '200ms ease'],
        ['Targets', '48px'],
        ['Sound', 'Soft tap cue'],
      ],
    },
    {
      title: 'Focus',
      sub: 'Older learners, deep work',
      x: 1068,
      rows: [
        ['Contrast', '7:1 or higher'],
        ['Density', 'Tight, no decoration'],
        ['Motion', 'None'],
        ['Targets', '44px'],
        ['Sound', 'Off'],
      ],
    },
  ];

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Stimulation profiles comparison across Calm, Balanced, and Focus sensory presets"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="82" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Stimulation profiles
      </text>
      <text x="64" y="116" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        One screen, three intensities. The same tokens drive all three apps, so a child can move between them without a jolt.
      </text>

      {specs.map((col, idx) => (
        <g key={col.title} transform={`translate(${col.x}, 154)`}>
          <rect width="468" height="670" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <text x="28" y="48" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="700">
            {col.title}
          </text>
          <text x="28" y="78" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
            {col.sub}
          </text>

          {/* Preview Canvas */}
          {idx === 0 && (
            <g transform="translate(0, 102)">
              <rect width="468" height="270" fill="#E3EEFF" />
              <text x="234" y="64" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="30" fontWeight="700">
                Find the letter A
              </text>
              <rect x="92" y="96" width="128" height="128" rx="24" fill="#FFFFFF" />
              <text x="156" y="182" textAnchor="middle" fill="#10213F" fontFamily={FONT_TODDLER} fontSize="64" fontWeight="700">
                B
              </text>
              <rect x="248" y="96" width="128" height="128" rx="24" fill="#FFFFFF" />
              <text x="312" y="182" textAnchor="middle" fill="#10213F" fontFamily={FONT_TODDLER} fontSize="64" fontWeight="700">
                A
              </text>
            </g>
          )}

          {idx === 1 && (
            <g transform="translate(0, 102)">
              <rect width="468" height="270" fill="#F5F8FC" />
              <text x="234" y="54" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="26" fontWeight="700">
                Find the letter A
              </text>
              {['C', 'A', 'B'].map((ch, i) => (
                <g key={ch}>
                  <rect x={64 + i * 118} y="80" width="102" height="96" rx="18" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x={115 + i * 118} y="144" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="42" fontWeight="700">
                    {ch}
                  </text>
                </g>
              ))}
              <rect x="152" y="198" width="164" height="48" rx="12" fill="#1F6FEB" />
              <text x="234" y="229" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
                Check
              </text>
            </g>
          )}

          {idx === 2 && (
            <g transform="translate(0, 102)">
              <rect width="468" height="270" fill="#0A2A66" />
              {/* Progress Bar */}
              <rect x="76" y="24" width="316" height="8" rx="4" fill="#1E3A8A" />
              <rect x="76" y="24" width="174" height="8" rx="4" fill="#3BB873" />
              <text x="234" y="72" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="700">
                Find the letter A
              </text>
              {['B', 'A', 'C'].map((ch, i) => (
                <g key={ch}>
                  <rect x={68 + i * 116} y="96" width="100" height="74" rx="14" fill="#10213F" stroke="#E3EEFF" strokeWidth="1.5" />
                  <text x={118 + i * 116} y="146" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="700">
                    {ch}
                  </text>
                </g>
              ))}
              <rect x="144" y="198" width="180" height="48" rx="12" fill="#3BB873" />
              <text x="234" y="229" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
                Submit answer
              </text>
            </g>
          )}

          {/* Specification Table */}
          {col.rows.map(([label, val], rIdx) => {
            const ry = 418 + rIdx * 50;
            return (
              <g key={label}>
                <text x="28" y={ry} fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
                  {label}
                </text>
                <text x="440" y={ry} textAnchor="end" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="17" fontWeight="600">
                  {val}
                </text>
                {rIdx < 4 && <line x1="28" y1={ry + 18} x2="440" y2={ry + 18} stroke="#E2E8F0" strokeWidth="1" />}
              </g>
            );
          })}
        </g>
      ))}

      {/* Control Rule Banner */}
      <rect x="64" y="866" width="1472" height="68" rx="16" fill="#E3F6EA" stroke="#BDE8CD" strokeWidth="1.5" />
      <text x="96" y="907" fill="#10213F" fontFamily={FONT_BODY} fontSize="19">
        <tspan fontWeight="700">Control.</tspan> A parent or mentor sets the profile per child. The app may suggest a switch after repeated stuck attempts, but never changes it silently.
      </text>
    </svg>
  );
};

export const ToddlerActivitiesPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Toddler Calm Garden Activities: Interactive Video, Guided Letter Tracing, and Counting Garden with gentle flat illustrations"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="80" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Toddler activities
      </text>
      <text x="64" y="114" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        Calm profile. Interactive video, guided letter tracing, and counting garden—one clear job per screen.
      </text>

      {/* Screen 1: Interactive Video */}
      <g transform="translate(64, 152)">
        <rect width="456" height="786" rx="34" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="2.5" />
        <rect x="30" y="34" width="146" height="36" rx="18" fill="#FFFFFF" />
        <text x="103" y="58" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="600">
          Garden 3 of 5
        </text>

        {/* Video Frame */}
        <rect x="30" y="96" width="396" height="364" rx="26" fill="#0A2A66" />
        <circle cx="228" cy="222" r="56" fill="none" stroke="#3BB873" strokeWidth="5" strokeDasharray="10 8" />
        {/* Gentle Flat Green Apple Illustration */}
        <path d="M228 190 C228 178 238 174 242 174" fill="none" stroke="#E3F6EA" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M228 190 C216 184 212 174 220 170 C228 170 230 180 228 190 Z" fill="#E3F6EA" />
        <path
          d="M228 194 C210 190 198 204 200 224 C202 244 216 254 228 250 C240 254 254 244 256 224 C258 204 246 190 228 194 Z"
          fill="#3BB873"
        />

        <rect x="30" y="388" width="396" height="72" rx="0" fill="#10213F" />
        <text x="228" y="432" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="700">
          Tap the green apple
        </text>

        {/* Potted Sprout Gentle Illustration */}
        <g transform="translate(178, 496)">
          <circle cx="50" cy="54" r="46" fill="#FFFFFF" />
          <polygon points="32,68 68,68 62,92 38,92" fill="#1F6FEB" opacity="0.85" />
          <path d="M50 68 V44" stroke="#187A41" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M50 54 C36 52 32 40 38 34 C46 36 50 44 50 54 Z" fill="#3BB873" />
          <path d="M50 50 C64 48 68 36 62 30 C54 32 50 40 50 50 Z" fill="#187A41" />
        </g>

        <text x="228" y="646" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          Video stops and waits for one gentle tap.
        </text>
        <text x="228" y="674" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          No timeline bar, no autoplay of the next clip.
        </text>
      </g>

      {/* Screen 2: Letter Tracing */}
      <g transform="translate(572, 152)">
        <rect width="456" height="786" rx="34" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="2.5" />
        <rect x="30" y="34" width="154" height="36" rx="18" fill="#FFFFFF" />
        <text x="107" y="58" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="600">
          Letter tracing
        </text>

        <text x="228" y="138" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="700">
          Trace the letter A
        </text>

        {/* Big Letter A Path */}
        <path
          d="M126 576 L228 232 L330 576 M160 468 H296"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="44"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Active Green Traced Segment */}
        <path d="M126 576 L168 434" fill="none" stroke="#3BB873" strokeWidth="36" strokeLinecap="round" />

        {/* Waypoints 1, 2, 3 */}
        <circle cx="228" cy="212" r="20" fill="#0A2A66" />
        <text x="228" y="219" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="700">2</text>

        <circle cx="168" cy="434" r="20" fill="#0A2A66" />
        <text x="168" y="441" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="700">3</text>

        <circle cx="126" cy="576" r="20" fill="#0A2A66" />
        <text x="126" y="583" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="700">1</text>

        {/* 72px Action Buttons */}
        <rect x="30" y="676" width="136" height="72" rx="22" fill="#FFFFFF" stroke="#1F6FEB" strokeWidth="2.5" />
        <text x="98" y="720" textAnchor="middle" fill="#0A2A66" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">
          Again
        </text>
        <rect x="184" y="676" width="242" height="72" rx="22" fill="#187A41" />
        <text x="305" y="720" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="20" fontWeight="700">
          Next letter
        </text>
      </g>

      {/* Screen 3: Counting Garden */}
      <g transform="translate(1080, 152)">
        <rect width="456" height="786" rx="34" fill="#E3EEFF" stroke="#1F6FEB" strokeWidth="2.5" />
        <rect x="30" y="34" width="176" height="36" rx="18" fill="#FFFFFF" />
        <text x="118" y="58" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="16" fontWeight="600">
          Counting garden
        </text>

        <text x="228" y="138" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="34" fontWeight="700">
          How many flowers?
        </text>

        {/* White Flower Box */}
        <rect x="30" y="176" width="396" height="226" rx="28" fill="#FFFFFF" />
        {[114, 228, 342].map((fx, i) => (
          <g key={fx}>
            <line x1={fx} y1="264" x2={fx} y2="364" stroke="#187A41" strokeWidth="6" strokeLinecap="round" />
            <path d={`M${fx} 328 C${fx - 22} 324 ${fx - 26} 308 ${fx - 12} 304 C${fx - 4} 304 ${fx} 316 ${fx} 328 Z`} fill="#3BB873" />
            <circle cx={fx} cy="242" r="26" fill={i === 1 ? '#3BB873' : '#1F6FEB'} />
            <circle cx={fx} cy="242" r="9" fill="#FFFFFF" />
          </g>
        ))}

        {/* Number Choices 2, 3, 4 */}
        {[
          { num: '2', x: 30, selected: false },
          { num: '3', x: 170, selected: true },
          { num: '4', x: 310, selected: false },
        ].map((btn) => (
          <g key={btn.num}>
            <rect
              x={btn.x}
              y="430"
              width="116"
              height="108"
              rx="24"
              fill={btn.selected ? '#E3F6EA' : '#FFFFFF'}
              stroke={btn.selected ? '#187A41' : '#1F6FEB'}
              strokeWidth="3.5"
            />
            <text
              x={btn.x + 58}
              y="502"
              textAnchor="middle"
              fill={btn.selected ? '#187A41' : '#10213F'}
              fontFamily={FONT_TODDLER}
              fontSize="48"
              fontWeight="700"
            >
              {btn.num}
            </text>
          </g>
        ))}

        {/* Garden Dots */}
        <circle cx="136" cy="582" r="14" fill="#3BB873" />
        <circle cx="182" cy="582" r="14" fill="#3BB873" />
        <circle cx="228" cy="582" r="14" fill="#3BB873" />
        <circle cx="274" cy="582" r="14" fill="#FFFFFF" />
        <circle cx="320" cy="582" r="14" fill="#FFFFFF" />

        <text x="228" y="654" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          Tap each flower to hear it counted.
        </text>
        <text x="228" y="682" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          A wrong answer glows softly and lets
        </text>
        <text x="228" y="710" textAnchor="middle" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          you try again without penalty.
        </text>
      </g>
    </svg>
  );
};

export const AccessibilityCalmToolsPlate: React.FC<SvgPlateProps> = ({ svgRef, className }) => {
  return (
    <svg
      ref={svgRef}
      viewBox="0 0 1600 1000"
      className={className}
      role="img"
      aria-label="Accessibility and calm-down tools: Dyslexia-friendly reading, Focus mode, and Calm-down breathing overlay"
    >
      <rect width="1600" height="1000" fill="#FFFFFF" />

      <text x="64" y="82" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="38" fontWeight="700">
        Accessibility and calm-down tools
      </text>
      <text x="64" y="116" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="20">
        Available in every app, set once by a parent and adjustable by the learner.
      </text>

      {/* Panel 1: Dyslexia-friendly reading */}
      <g transform="translate(64, 154)">
        <rect width="468" height="670" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="28" y="48" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="700">
          Dyslexia-friendly reading
        </text>
        <text x="28" y="78" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          Lexend, wide spacing, reading ruler
        </text>

        <rect x="0" y="102" width="468" height="410" fill="#F5F8FC" />
        <text x="32" y="216" fill="#10213F" fontFamily={FONT_DYSLEXIA} fontSize="24" fontWeight="400" letterSpacing="0.8">
          Plants need sunlight,
        </text>
        {/* Reading Ruler Highlight */}
        <rect x="20" y="256" width="428" height="58" rx="12" fill="#E3F6EA" />
        <text x="32" y="293" fill="#10213F" fontFamily={FONT_DYSLEXIA} fontSize="24" fontWeight="500" letterSpacing="0.8">
          water and good soil
        </text>
        <text x="32" y="370" fill="#10213F" fontFamily={FONT_DYSLEXIA} fontSize="24" fontWeight="400" letterSpacing="0.8">
          to grow tall and strong.
        </text>

        {/* Bottom Feature Labels */}
        <rect x="28" y="544" width="118" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="87" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Lexend font</text>

        <rect x="158" y="544" width="132" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="224" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Wider spacing</text>

        <rect x="302" y="544" width="132" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="368" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Reading ruler</text>

        <rect x="28" y="596" width="118" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="87" y="621" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Left aligned</text>
      </g>

      {/* Panel 2: Focus mode */}
      <g transform="translate(566, 154)">
        <rect width="468" height="670" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="28" y="48" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="700">
          Focus mode
        </text>
        <text x="28" y="78" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          One task, everything else fades away
        </text>

        <rect x="0" y="102" width="468" height="410" fill="#0A2A66" />
        <text x="234" y="152" textAnchor="middle" fill="#B6CBEF" fontFamily={FONT_BODY} fontSize="16">
          Navigation hidden · Timer off
        </text>
        <text x="234" y="246" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="54" fontWeight="700">
          7 + 5 = ?
        </text>

        <rect x="92" y="286" width="284" height="76" rx="16" fill="#10213F" stroke="#B6CBEF" strokeWidth="2" />

        <rect x="92" y="392" width="132" height="58" rx="14" fill="none" stroke="#B6CBEF" strokeWidth="2" />
        <text x="158" y="427" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="600">
          Pause
        </text>
        <rect x="244" y="392" width="132" height="58" rx="14" fill="#3BB873" />
        <text x="310" y="427" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="18" fontWeight="700">
          Submit
        </text>

        <rect x="28" y="544" width="128" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="92" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Hide menus</text>

        <rect x="168" y="544" width="112" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="224" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">No timers</text>

        <rect x="292" y="544" width="122" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="353" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Mute sound</text>
      </g>

      {/* Panel 3: Calm-down tool */}
      <g transform="translate(1068, 154)">
        <rect width="468" height="670" rx="22" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="28" y="48" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="24" fontWeight="700">
          Calm-down tool
        </text>
        <text x="28" y="78" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
          Offered gently, never forced
        </text>

        <rect x="0" y="102" width="468" height="410" fill="#E3EEFF" />
        <circle cx="234" cy="240" r="96" fill="#FFFFFF" />
        <circle cx="234" cy="240" r="64" fill="#D4F0E0" />
        <circle cx="234" cy="240" r="38" fill="#3BB873" />

        <text x="234" y="388" textAnchor="middle" fill="#10213F" fontFamily={FONT_DISPLAY} fontSize="28" fontWeight="700">
          Breathe in… and out
        </text>
        <rect x="122" y="418" width="224" height="58" rx="16" fill="#187A41" />
        <text x="234" y="454" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_DISPLAY} fontSize="19" fontWeight="700">
          I am ready
        </text>

        <rect x="28" y="544" width="160" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="108" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">After 3 stuck tries</text>

        <rect x="200" y="544" width="132" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="266" y="569" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Fast tapping</text>

        <rect x="28" y="596" width="128" height="38" rx="10" fill="#F5F8FC" stroke="#CBD5E1" strokeWidth="1.5" />
        <text x="92" y="621" textAnchor="middle" fill="#10213F" fontFamily={FONT_BODY} fontSize="14" fontWeight="600">Child taps it</text>
      </g>

      {/* Global Switches Strip */}
      <text x="380" y="892" fill="#4A5B78" fontFamily={FONT_BODY} fontSize="17">
        Global switches
      </text>
      {[
        { label: 'Reduce motion', x: 526, w: 146 },
        { label: 'Sound off', x: 686, w: 112 },
        { label: 'Captions on', x: 812, w: 132 },
        { label: 'Text size M', x: 958, w: 124 },
        { label: 'High contrast', x: 1096, w: 142 },
      ].map((sw) => (
        <g key={sw.label}>
          <rect x={sw.x} y="866" width={sw.w} height="40" rx="10" fill="#E3F6EA" />
          <text x={sw.x + sw.w / 2} y="892" textAnchor="middle" fill="#187A41" fontFamily={FONT_DISPLAY} fontSize="15" fontWeight="600">
            {sw.label}
          </text>
        </g>
      ))}
    </svg>
  );
};
