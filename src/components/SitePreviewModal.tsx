import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Monitor, Smartphone, X } from 'lucide-react';

export interface PreviewProject {
  index: string;
  name: string;
  url: string;
  displayUrl: string;
}

interface SitePreviewModalProps {
  project: PreviewProject | null;
  onClose: () => void;
}

const DESKTOP_WIDTH = 1280;

export function SitePreviewModal({ project, onClose }: SitePreviewModalProps) {
  const [viewMode, setViewMode] = useState<'desktop' | 'responsive'>('desktop');
  const [isLoading, setIsLoading] = useState(true);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const scalerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!project) return;
    setIsLoading(true);
    setViewMode('desktop');

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  useEffect(() => {
    if (!project) return;
    const stageEl = stageRef.current;
    const scalerEl = scalerRef.current;
    if (!stageEl || !scalerEl) return;

    const updateScale = () => {
      const stageWidth = stageEl.clientWidth;
      const stageHeight = stageEl.clientHeight;
      if (!stageWidth || !stageHeight) return;

      if (viewMode === 'desktop') {
        const scale = Math.min(1, stageWidth / DESKTOP_WIDTH);
        const logicalHeight = Math.max(480, Math.round(stageHeight / scale));
        scalerEl.style.width = stageWidth >= DESKTOP_WIDTH ? '100%' : `${DESKTOP_WIDTH}px`;
        scalerEl.style.height = `${logicalHeight}px`;
        scalerEl.style.transform = scale < 1 ? `scale(${scale})` : 'none';
        scalerEl.style.transformOrigin = 'top left';
      } else {
        scalerEl.style.width = '100%';
        scalerEl.style.height = '100%';
        scalerEl.style.transform = 'none';
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(stageEl);
    window.addEventListener('resize', updateScale);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, [project, viewMode]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#09080D]/92 backdrop-blur-md p-2 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="site-preview-title"
      onClick={onClose}
    >
      <div
        className="w-full h-full max-w-7xl mx-auto flex flex-col bg-[#120E1B] border border-[#4C1D95]/65 rounded-sm overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Control Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-3 sm:px-6 py-3 bg-[#0D0A14] border-b border-[#4C1D95]/50 shrink-0">
          <div className="min-w-0 flex-1">
            <h2
              id="site-preview-title"
              className="font-display text-lg sm:text-2xl font-semibold text-[#FAF6EC] truncate"
            >
              {project.name}
            </h2>
            <p className="text-xs text-[#FAF6EC]/60 truncate">{project.displayUrl}</p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* PC vs Mobile View Switcher */}
            <div
              role="group"
              aria-label="Preview viewport mode"
              className="flex items-center gap-1 p-1 bg-[#1B122B] border border-[#4C1D95]/50 rounded-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode('desktop')}
                className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'desktop'
                    ? 'bg-[#F5D76E] text-[#09080D]'
                    : 'text-[#FAF6EC]/75 hover:text-[#FAF6EC]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" aria-hidden="true" />
                <span>PC View</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('responsive')}
                className={`min-h-[34px] inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'responsive'
                    ? 'bg-[#F5D76E] text-[#09080D]'
                    : 'text-[#FAF6EC]/75 hover:text-[#FAF6EC]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mobile</span>
              </button>
            </div>

            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-[#27104E] hover:bg-[#3B1775] text-[#F5D76E] text-xs font-semibold border border-[#4C1D95]/70 rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Open Tab</span>
              <span className="sm:hidden">Open</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close website preview"
              className="min-h-[40px] min-w-[40px] inline-flex items-center justify-center text-[#FAF6EC]/75 hover:text-[#F5D76E] hover:bg-[#27104E]/60 rounded-sm transition-colors duration-150 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Light-Isolated Scaled Viewport Stage */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full overflow-hidden preview-frame-light"
        >
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#09080D] text-[#FAF6EC] gap-3">
              <div className="w-8 h-8 rounded-full border-2 border-[#4C1D95] border-t-[#F5D76E] animate-spin" />
              <p className="text-xs sm:text-sm text-[#FAF6EC]/75">
                Loading {project.name} in PC proportions...
              </p>
            </div>
          )}

          <div ref={scalerRef} className="w-full h-full preview-frame-light">
            <iframe
              key={`${project.url}-${viewMode}`}
              src={project.url}
              title={`Live preview of ${project.name}`}
              onLoad={() => setIsLoading(false)}
              className="w-full h-full border-0 preview-frame-light"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
