import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Download, Maximize2, Minimize2, X } from 'lucide-react';
import { TemplatePlateMeta } from '../data/designSystem';
import {
  downloadImageUrl,
  downloadPngFromSvgElement,
  downloadSvgFromElement,
} from '../utils/exportTemplate';
import { VectorPlateRenderer } from './plates/VectorPlateRenderer';

interface TemplateLightboxProps {
  plate: TemplatePlateMeta | null;
  plates: TemplatePlateMeta[];
  onClose: () => void;
  onSelectPlate: (plate: TemplatePlateMeta) => void;
}

export const TemplateLightbox: React.FC<TemplateLightboxProps> = ({
  plate,
  plates,
  onClose,
  onSelectPlate,
}) => {
  const [zoomActual, setZoomActual] = useState(false);
  const [exporting, setExporting] = useState<'png' | 'svg' | null>(null);
  const [imgError, setImgError] = useState(false);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    setZoomActual(false);
    setImgError(false);
  }, [plate?.id]);

  useEffect(() => {
    if (!plate) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = plates.findIndex((p) => p.id === plate.id);
        if (idx >= 0 && idx < plates.length - 1) onSelectPlate(plates[idx + 1]);
      } else if (e.key === 'ArrowLeft') {
        const idx = plates.findIndex((p) => p.id === plate.id);
        if (idx > 0) onSelectPlate(plates[idx - 1]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [plate, plates, onClose, onSelectPlate]);

  if (!plate) return null;

  const currentIndex = plates.findIndex((p) => p.id === plate.id);
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < plates.length - 1;

  const handleDownloadPng = async () => {
    if (plate.kind === 'mockup' && plate.imageSrc) {
      downloadImageUrl(plate.imageSrc, `${plate.id}.jpg`);
      return;
    }
    if (!svgRef.current) return;
    setExporting('png');
    try {
      await downloadPngFromSvgElement(svgRef.current, `${plate.id}.png`);
    } finally {
      setExporting(null);
    }
  };

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    setExporting('svg');
    try {
      downloadSvgFromElement(svgRef.current, `${plate.id}.svg`);
    } finally {
      setExporting(null);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#10213F]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={plate.title}
      onClick={onClose}
    >
      {/* Top Toolbar */}
      <div
        className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-white px-5 py-3.5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-[#4A5B78]">
            <span className="font-mono font-medium tabular-nums">{plate.code}</span>
            <span aria-hidden="true">·</span>
            <span>{plate.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{plate.kind === 'vector' ? 'Vector Blueprint' : 'Minimalist UI Mockup'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{plate.dimensions}</span>
          </div>
          <h2 className="truncate text-lg font-bold text-[#10213F]">{plate.title}</h2>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setZoomActual((v) => !v)}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-[#10213F] transition-colors hover:bg-[#F5F8FC] whitespace-nowrap shrink-0"
          >
            {zoomActual ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {zoomActual ? 'Fit screen' : '100% view'}
          </button>

          {plate.kind === 'vector' && (
            <button
              type="button"
              onClick={handleDownloadSvg}
              disabled={exporting !== null}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#1F6FEB] bg-white px-3.5 text-xs font-semibold text-[#0A2A66] transition-colors hover:bg-[#E3EEFF] whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              Download SVG
            </button>
          )}

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={exporting !== null}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1F6FEB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#0A2A66] whitespace-nowrap shrink-0 disabled:opacity-50"
          >
            <Download className="h-3.5 w-3.5" />
            {exporting === 'png'
              ? 'Rendering PNG…'
              : plate.kind === 'vector'
              ? 'Download PNG'
              : 'Download Image'}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close inspector"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#10213F] transition-colors hover:bg-[#F5F8FC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Main Preview Stage */}
      <div
        className="relative flex-1 overflow-auto p-4 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className={`mx-auto rounded-2xl border border-slate-200 bg-white shadow-xl overflow-hidden ${
            zoomActual ? 'w-[1440px] max-w-none' : 'w-full max-w-[1160px]'
          }`}
        >
          {plate.kind === 'vector' ? (
            <VectorPlateRenderer plateId={plate.id} svgRef={svgRef} className="block w-full h-auto" />
          ) : plate.imageSrc && !imgError ? (
            <img
              src={plate.imageSrc}
              alt={plate.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="block w-full h-auto object-cover"
            />
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center bg-[#F5F8FC] p-8 text-center">
              <p className="text-base font-semibold text-[#10213F]">{plate.title}</p>
              <p className="mt-1 text-sm text-[#4A5B78]">{plate.subtitle}</p>
            </div>
          )}
        </div>

        {/* Rationale & Navigation Strip */}
        <div className="mx-auto mt-5 flex max-w-[1160px] flex-col gap-4 rounded-xl border border-slate-200 bg-white p-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm leading-relaxed text-[#10213F]">{plate.rationale}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#4A5B78]">
              <span>Key specs:</span>
              {plate.keyTokens.map((tok, i) => (
                <React.Fragment key={tok}>
                  {i > 0 && <span aria-hidden="true">·</span>}
                  <span className="font-medium text-[#0A2A66]">{tok}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              disabled={!hasPrev}
              onClick={() => hasPrev && onSelectPlate(plates[currentIndex - 1])}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-[#10213F] transition-colors hover:bg-[#F5F8FC] disabled:opacity-40 whitespace-nowrap"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </button>
            <button
              type="button"
              disabled={!hasNext}
              onClick={() => hasNext && onSelectPlate(plates[currentIndex + 1])}
              className="inline-flex h-10 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3.5 text-xs font-medium text-[#10213F] transition-colors hover:bg-[#F5F8FC] disabled:opacity-40 whitespace-nowrap"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
