import React, { useRef, useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { TemplatePlateMeta } from '../data/designSystem';
import {
  downloadImageUrl,
  downloadPngFromSvgElement,
  downloadSvgFromElement,
} from '../utils/exportTemplate';
import { VectorPlateRenderer } from './plates/VectorPlateRenderer';

interface TemplateCardProps {
  plate: TemplatePlateMeta;
  onInspect: (plate: TemplatePlateMeta) => void;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({ plate, onInspect }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [downloading, setDownloading] = useState<'png' | 'svg' | null>(null);
  const [imgError, setImgError] = useState(false);

  const handlePngDownload = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (plate.kind === 'mockup' && plate.imageSrc) {
      downloadImageUrl(plate.imageSrc, `${plate.id}.jpg`);
      return;
    }
    if (!svgRef.current) return;
    setDownloading('png');
    try {
      await downloadPngFromSvgElement(svgRef.current, `${plate.id}.png`);
    } finally {
      setDownloading(null);
    }
  };

  const handleSvgDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!svgRef.current) return;
    setDownloading('svg');
    try {
      downloadSvgFromElement(svgRef.current, `${plate.id}.svg`);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors duration-150 hover:border-[#1F6FEB]">
      {/* Visual Preview Surface */}
      <button
        type="button"
        onClick={() => onInspect(plate)}
        className="relative block w-full cursor-pointer overflow-hidden border-b border-slate-200 bg-[#F5F8FC] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1F6FEB]"
        aria-label={`Inspect ${plate.title}`}
      >
        <div className="aspect-[16/10] w-full overflow-hidden bg-white">
          {plate.kind === 'vector' ? (
            <VectorPlateRenderer
              plateId={plate.id}
              svgRef={svgRef}
              className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
            />
          ) : plate.imageSrc && !imgError ? (
            <img
              src={plate.imageSrc}
              alt={plate.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.01]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#E3EEFF]/50 p-6 text-center">
              <span className="font-mono text-xs font-medium text-[#0A2A66]">{plate.code}</span>
              <span className="mt-1 text-sm font-semibold text-[#10213F]">{plate.title}</span>
            </div>
          )}
        </div>
      </button>

      {/* Card Body & Actions */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5 md:p-6">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#4A5B78]">
            <span className="font-mono font-medium tabular-nums text-[#0A2A66]">{plate.code}</span>
            <span aria-hidden="true">·</span>
            <span>{plate.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{plate.kind === 'vector' ? 'Vector Blueprint' : 'UI Mockup'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{plate.dimensions}</span>
          </div>

          <h3 className="mt-2 text-lg font-bold tracking-tight text-[#10213F]">
            <button
              type="button"
              onClick={() => onInspect(plate)}
              className="text-left hover:text-[#1F6FEB] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F6FEB]"
            >
              {plate.title}
            </button>
          </h3>

          <p className="mt-1.5 text-sm leading-relaxed text-[#4A5B78]">{plate.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => onInspect(plate)}
            className="inline-flex h-10 items-center gap-1.5 text-xs font-semibold text-[#0A2A66] transition-colors hover:text-[#1F6FEB] whitespace-nowrap shrink-0"
          >
            <Eye className="h-3.5 w-3.5" />
            Inspect plate
          </button>

          <div className="flex items-center gap-2 shrink-0">
            {plate.kind === 'vector' && (
              <button
                type="button"
                onClick={handleSvgDownload}
                disabled={downloading !== null}
                className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-[#10213F] transition-colors hover:border-[#1F6FEB] hover:bg-[#F5F8FC] whitespace-nowrap shrink-0 disabled:opacity-50"
              >
                <Download className="h-3.5 w-3.5" />
                SVG
              </button>
            )}
            <button
              type="button"
              onClick={handlePngDownload}
              disabled={downloading !== null}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#1F6FEB] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#0A2A66] whitespace-nowrap shrink-0 disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              {downloading === 'png'
                ? 'Saving…'
                : plate.kind === 'vector'
                ? 'PNG'
                : 'Image'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
