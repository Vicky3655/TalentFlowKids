import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { COLOR_TOKENS, STIMULATION_PROFILES, TYPE_SCALE } from '../data/designSystem';

export const DesignTokensSection: React.FC = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((curr) => (curr === key ? null : curr));
      }, 1500);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <section id="tokens" className="border-t border-slate-200 bg-[#F5F8FC]/60 py-16">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#4A5B78]">
              Foundations · One Palette, Three Temperaments
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10213F] md:text-3xl">
              Color Tokens &amp; Modular Type Scale
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4A5B78]">
            Click any color token to copy its hex value. All three age-banded apps inherit these variables.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Palette Grid */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 text-sm font-semibold text-[#10213F]">
              Blue, White &amp; Green System Palette
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {COLOR_TOKENS.map((token) => {
                const isCopied = copiedKey === token.hex;
                return (
                  <button
                    key={token.hex}
                    type="button"
                    onClick={() => handleCopy(token.hex, token.hex)}
                    className="group flex flex-col justify-between rounded-xl bg-white p-3.5 text-left border border-slate-200 transition-colors hover:border-[#1F6FEB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB]"
                  >
                    <div
                      className={`h-16 w-full rounded-lg ${token.border ? 'border border-slate-200' : ''}`}
                      style={{ backgroundColor: token.hex }}
                    />
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-semibold text-[#10213F]">{token.name}</div>
                        <div className="font-mono text-xs tabular-nums text-[#4A5B78]">
                          {token.hex}
                        </div>
                      </div>
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#4A5B78] transition-colors group-hover:bg-[#E3EEFF] group-hover:text-[#0A2A66]">
                        {isCopied ? <Check className="h-4 w-4 text-[#187A41]" /> : <Copy className="h-4 w-4" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Type Scale Specimen */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 text-sm font-semibold text-[#10213F]">
              Modular Type Scale · Ratio 1.25
            </h3>
            <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white px-5">
              {TYPE_SCALE.map((item) => (
                <div key={item.role} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:justify-between">
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#4A5B78]">
                      {item.role} · {item.fontFamily} · <span className="font-mono tabular-nums">{item.sizePx}px</span>
                    </div>
                    <div className="mt-0.5 text-xs text-[#4A5B78]/85">{item.note}</div>
                  </div>
                  <div
                    className="shrink-0 text-[#10213F]"
                    style={{
                      fontFamily:
                        item.fontFamily === 'Andika'
                          ? 'var(--font-toddler)'
                          : item.fontFamily.includes('Lexend')
                          ? 'var(--font-dyslexia)'
                          : 'var(--font-display)',
                      fontSize: `${Math.min(item.sizePx, 36)}px`,
                      fontWeight: item.weight,
                      color: item.role === 'Toddler Display' ? '#1F6FEB' : '#10213F',
                    }}
                  >
                    {item.sample}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stimulation Profile Matrix */}
        <div className="mt-12">
          <h3 className="mb-4 text-sm font-semibold text-[#10213F]">
            Sensory &amp; Stimulation Adaptation Rules
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {STIMULATION_PROFILES.map((profile) => (
              <div
                key={profile.id}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <div className="text-base font-bold text-[#10213F]">{profile.title}</div>
                <div className="mt-0.5 text-xs text-[#4A5B78]">{profile.audience}</div>
                <dl className="mt-4 divide-y divide-slate-100 text-xs">
                  <div className="flex justify-between py-2">
                    <dt className="text-[#4A5B78]">Contrast</dt>
                    <dd className="font-medium text-[#10213F]">{profile.contrast}</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#4A5B78]">Density</dt>
                    <dd className="font-medium text-[#10213F]">{profile.density}</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#4A5B78]">Motion</dt>
                    <dd className="font-medium text-[#10213F]">{profile.motion}</dd>
                  </div>
                  <div className="flex justify-between py-2">
                    <dt className="text-[#4A5B78]">Touch Targets</dt>
                    <dd className="font-mono font-medium tabular-nums text-[#10213F]">
                      {profile.targets}
                    </dd>
                  </div>
                  <div className="flex justify-between pt-2">
                    <dt className="text-[#4A5B78]">Sound</dt>
                    <dd className="font-medium text-[#10213F]">{profile.sound}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
