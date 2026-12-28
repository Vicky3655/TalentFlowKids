import React, { useMemo, useState } from 'react';
import { ArrowLeft, Download } from 'lucide-react';
import {
  ALL_PLATES,
  TemplateCategory,
  TemplateKind,
  TemplatePlateMeta,
  generateTokensCss,
} from '../data/designSystem';
import { DesignTokensSection } from './DesignTokensSection';
import { TemplateCard } from './TemplateCard';
import { TemplateLightbox } from './TemplateLightbox';
import { downloadTextFile } from '../utils/exportTemplate';
import { TalentFarmLogo } from './TalentFarmLogo';
import toddlerGardenMockup from '../assets/images/mockup_toddler_calm_garden_1796163052186.jpg';

type CategoryFilter = 'all' | TemplateCategory;
type KindFilter = 'all' | TemplateKind;

const CATEGORY_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: 'all', label: 'All Templates' },
  { id: 'foundation', label: 'Foundation & Auth' },
  { id: 'student-apps', label: 'Student Apps' },
  { id: 'safety', label: 'Safety & Accessibility' },
];

const KIND_OPTIONS: { id: KindFilter; label: string }[] = [
  { id: 'all', label: 'All Formats' },
  { id: 'vector', label: 'Vector Blueprints' },
  { id: 'mockup', label: 'UI Mockups' },
];

export const DesignSystemGallery: React.FC<{ onOpenToddlerApp: () => void }> = ({
  onOpenToddlerApp,
}) => {
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [kind, setKind] = useState<KindFilter>('all');
  const [selectedPlate, setSelectedPlate] = useState<TemplatePlateMeta | null>(null);
  const [tokensSaved, setTokensSaved] = useState(false);

  const filteredPlates = useMemo(() => {
    return ALL_PLATES.filter((plate) => {
      const catMatch = category === 'all' || plate.category === category;
      const kindMatch = kind === 'all' || plate.kind === kind;
      return catMatch && kindMatch;
    });
  }, [category, kind]);

  const handleDownloadTokens = () => {
    downloadTextFile('talent-farm-tokens.css', generateTokensCss(), 'text/css;charset=utf-8');
    setTokensSaved(true);
    window.setTimeout(() => setTokensSaved(false), 1800);
  };

  const jumpToFormat = (targetKind: KindFilter, sectionId: string) => {
    setKind(targetKind);
    setCategory('all');
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white text-[#10213F]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-8 px-6 py-4 md:px-10">
          <a
            href="#overview"
            className="inline-flex items-center whitespace-nowrap shrink-0"
            aria-label="Talent Farm home"
          >
            <TalentFarmLogo size="sm" />
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5B78]">
            <a href="#overview" className="hover:text-[#10213F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Overview
            </a>
            <a
              href="#templates"
              onClick={() => jumpToFormat('vector', 'templates')}
              className="hover:text-[#10213F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Blueprints
            </a>
            <a
              href="#templates"
              onClick={() => jumpToFormat('mockup', 'templates')}
              className="hover:text-[#10213F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Mockups
            </a>
            <a href="#tokens" className="hover:text-[#10213F] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0">
              Tokens
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenToddlerApp}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#1F6FEB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0A2A66] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Toddler App
            </button>
          </div>
        </div>
      </header>

      <main>
        <section id="overview" className="border-b border-slate-200 bg-white py-14 md:py-20">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-xs font-medium tracking-wide text-[#187A41]">
                  Design System · UX Workflows · Visual Template Archive
                </p>
                <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-[#10213F] md:text-5xl md:leading-[1.12]">
                  One blue, white, and green language across three ages of learning.
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#4A5B78]">
                  A minimalist edtech template library pairing crisp Swiss structure with gentle botanical illustrations.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadTokens}
                    className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0A2A66] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1F6FEB] whitespace-nowrap"
                  >
                    <Download className="h-4 w-4" />
                    {tokensSaved ? 'Saved CSS Tokens' : 'Download Tokens CSS'}
                  </button>
                  <a
                    href="#templates"
                    className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-5 text-sm font-semibold text-[#10213F] transition-colors hover:bg-[#F5F8FC] whitespace-nowrap"
                  >
                    Browse All 14 Templates
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setSelectedPlate(ALL_PLATES[0])}
                  className="group block h-full w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F8FC] text-left transition-colors hover:border-[#1F6FEB]"
                >
                  <div className="h-full min-h-[260px] w-full overflow-hidden bg-white p-3">
                    <img
                      src={toddlerGardenMockup}
                      alt="Talent Farm minimalist toddler calm garden template preview"
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-xl object-cover transition-transform duration-200 group-hover:scale-[1.015]"
                    />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="templates" className="py-16">
          <div className="mx-auto max-w-[1280px] px-6 md:px-10">
            <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#4A5B78]">
                  Template Gallery · Click Any Plate to Inspect or Export
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#10213F] md:text-3xl">
                  System Plates &amp; UX Workflow Mockups
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-[#F5F8FC] p-1">
                  {CATEGORY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCategory(opt.id)}
                      className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        category === opt.id
                          ? 'bg-white text-[#0A2A66] shadow-xs'
                          : 'text-[#4A5B78] hover:text-[#10213F]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-[#F5F8FC] p-1">
                  {KIND_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setKind(opt.id)}
                      className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                        kind === opt.id
                          ? 'bg-[#0A2A66] text-white'
                          : 'text-[#4A5B78] hover:text-[#10213F]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {filteredPlates.map((plate) => (
                <TemplateCard
                  key={plate.id}
                  plate={plate}
                  onInspect={(p) => setSelectedPlate(p)}
                />
              ))}
            </div>
          </div>
        </section>

        <DesignTokensSection />
      </main>

      <TemplateLightbox
        plate={selectedPlate}
        plates={filteredPlates.length > 0 ? filteredPlates : ALL_PLATES}
        onClose={() => setSelectedPlate(null)}
        onSelectPlate={(p) => setSelectedPlate(p)}
      />
    </div>
  );
};
