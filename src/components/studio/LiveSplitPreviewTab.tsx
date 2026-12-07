// Tab 4: Live Split Preview with Desktop (1440px), Mobile (390px), EN LTR / AR RTL, and Lens controls.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Columns2,
  ExternalLink,
  Monitor,
  RefreshCw,
  Smartphone,
} from 'lucide-react';
import { buildLensUrl } from '../../utils/urlLens';
import { usePortfolioConfig } from '../../context/PortfolioConfigContext';

interface LiveSplitPreviewTabProps {
  isAr: boolean;
  initialPreviewPath?: string;
  initialPreviewLang?: 'en' | 'ar';
}

type ViewportMode = 'desktop' | 'mobile' | 'split';

export const LiveSplitPreviewTab: React.FC<LiveSplitPreviewTabProps> = ({
  isAr,
  initialPreviewPath,
  initialPreviewLang,
}) => {
  const { config, allLenses } = usePortfolioConfig();

  const [viewportMode, setViewportMode] = useState<ViewportMode>('split');
  const [previewLang, setPreviewLang] = useState<'en' | 'ar'>(
    initialPreviewLang || (isAr ? 'ar' : 'en')
  );
  const [selectedRoute, setSelectedRoute] = useState<string>(initialPreviewPath || 'flagship');
  const [clientTestName, setClientTestName] = useState<string>('');
  const [reloadNonce, setReloadNonce] = useState<number>(1);

  const stageRef = useRef<HTMLDivElement>(null);
  const desktopFrameRef = useRef<HTMLIFrameElement>(null);
  const mobileFrameRef = useRef<HTMLIFrameElement>(null);
  const [stageSize, setStageSize] = useState<{ width: number; height: number }>({
    width: 1200,
    height: 760,
  });

  useEffect(() => {
    if (initialPreviewPath) {
      setSelectedRoute(initialPreviewPath);
    }
  }, [initialPreviewPath]);

  useEffect(() => {
    if (initialPreviewLang) {
      setPreviewLang(initialPreviewLang);
    }
  }, [initialPreviewLang]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      setStageSize({
        width: Math.max(360, Math.floor(rect.width)),
        height: Math.max(480, Math.floor(rect.height)),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Build deterministic iframe URL with explicit /en or /ar prefix + ?preview=1
  const previewSrc = useMemo(() => {
    const baseBuilt = buildLensUrl(selectedRoute, previewLang, {
      forClient: clientTestName.trim() ? clientTestName.trim() : undefined,
      explicitEnPrefix: previewLang === 'en',
      preservePreviewParam: false,
    });
    const sep = baseBuilt.includes('?') ? '&' : '?';
    return `${baseBuilt}${sep}preview=1&_r=${reloadNonce}`;
  }, [selectedRoute, previewLang, clientTestName, reloadNonce]);

  const publicOpenHref = useMemo(
    () =>
      buildLensUrl(selectedRoute, previewLang, {
        forClient: clientTestName.trim() ? clientTestName.trim() : undefined,
        explicitEnPrefix: previewLang === 'en',
        preservePreviewParam: false,
      }),
    [selectedRoute, previewLang, clientTestName]
  );

  // Push live unsaved Studio config updates into active preview iframes
  const syncIframeConfig = () => {
    const msg = { type: 'PORTFOLIO_STUDIO_CONFIG_SYNC', config };
    try {
      desktopFrameRef.current?.contentWindow?.postMessage(msg, window.location.origin);
      mobileFrameRef.current?.contentWindow?.postMessage(msg, window.location.origin);
    } catch {}
  };

  useEffect(() => {
    syncIframeConfig();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config]);

  // Compute responsive CSS scale factors so 1440px Desktop & 390px Mobile fit cleanly side-by-side
  const availableHeight = Math.max(420, stageSize.height - 44);
  const mobileScale = Math.min(1, availableHeight / 844);
  const scaledMobileWidth = Math.round(390 * mobileScale);
  const scaledMobileHeight = Math.round(844 * mobileScale);

  const desktopAvailableWidth =
    viewportMode === 'split'
      ? Math.max(420, stageSize.width - scaledMobileWidth - 56)
      : Math.max(420, stageSize.width - 32);

  const desktopScale = Math.min(1, desktopAvailableWidth / 1440);
  const scaledDesktopWidth = Math.round(1440 * desktopScale);
  const unscaledDesktopHeight = Math.max(900, Math.round(availableHeight / desktopScale));

  return (
    <div className="h-full flex flex-col min-h-0 bg-zinc-950">
      {/* Preview Control Bar */}
      <div className="px-5 py-3 bg-zinc-900/90 border-b border-zinc-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        {/* Viewport Mode Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setViewportMode('split')}
              className={`min-h-[34px] px-3 py-1 rounded-md inline-flex items-center gap-1.5 transition-colors ${
                viewportMode === 'split'
                  ? 'bg-cyan-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>{isAr ? 'مزدوج (1440 + 390)' : 'Split (1440 + 390)'}</span>
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('desktop')}
              className={`min-h-[34px] px-3 py-1 rounded-md inline-flex items-center gap-1.5 transition-colors ${
                viewportMode === 'desktop'
                  ? 'bg-cyan-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop 1440px</span>
            </button>
            <button
              type="button"
              onClick={() => setViewportMode('mobile')}
              className={`min-h-[34px] px-3 py-1 rounded-md inline-flex items-center gap-1.5 transition-colors ${
                viewportMode === 'mobile'
                  ? 'bg-cyan-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile 390px</span>
            </button>
          </div>

          {/* EN LTR vs AR RTL Toggle */}
          <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-0.5 text-xs font-mono">
            <button
              type="button"
              onClick={() => setPreviewLang('en')}
              className={`min-h-[34px] px-3 py-1 rounded-md transition-colors ${
                previewLang === 'en'
                  ? 'bg-emerald-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              EN LTR
            </button>
            <button
              type="button"
              onClick={() => setPreviewLang('ar')}
              className={`min-h-[34px] px-3 py-1 rounded-md transition-colors ${
                previewLang === 'ar'
                  ? 'bg-emerald-400 text-zinc-950 font-semibold'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              AR RTL
            </button>
          </div>
        </div>

        {/* Lens Selector & Client Greeting Input */}
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={selectedRoute}
            onChange={(e) => setSelectedRoute(e.target.value)}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 font-mono focus:outline-none focus:border-cyan-400"
          >
            {allLenses.map((lens) => (
              <option key={lens.id} value={lens.id}>
                {lens.path} — {isAr ? lens.labelAr : lens.labelEn}
              </option>
            ))}
            {selectedRoute.includes('/s/') && (
              <option value={selectedRoute}>Custom Deal-Room ({selectedRoute})</option>
            )}
          </select>

          <input
            type="text"
            value={clientTestName}
            onChange={(e) => setClientTestName(e.target.value)}
            placeholder={isAr ? 'تجربة ?for=اسم_العميل' : 'Test ?for=ClientName'}
            className="w-40 min-h-[36px] px-2.5 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-cyan-400"
          />

          <button
            type="button"
            onClick={() => setReloadNonce((n) => n + 1)}
            title={isAr ? 'تحديث المعاينة' : 'Reload preview'}
            className="min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950 text-zinc-300 hover:text-white transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>

          <a
            href={publicOpenHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-zinc-800 bg-zinc-950 text-xs text-cyan-300 hover:border-cyan-500/50 transition-colors"
          >
            <span dir="ltr" className="font-mono max-w-[180px] truncate">
              {publicOpenHref}
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      {/* Live Scaled Viewport Stage (forced dir="ltr" so CSS scale transform-origin never flips in RTL) */}
      <div
        ref={stageRef}
        dir="ltr"
        className="flex-1 min-h-0 overflow-auto p-4 flex items-start justify-center gap-5 bg-zinc-950"
      >
        {/* Desktop 1440px Frame */}
        {(viewportMode === 'desktop' || viewportMode === 'split') && (
          <div className="flex flex-col items-center shrink-0">
            <div className="w-full flex items-center justify-between px-2 pb-1.5 text-[11px] font-mono tabular-nums text-zinc-400">
              <span>Desktop · 1440 × 900</span>
              <span>{Math.round(desktopScale * 100)}% scale</span>
            </div>
            <div
              style={{
                width: `${scaledDesktopWidth}px`,
                height: `${availableHeight}px`,
              }}
              className="rounded-xl border border-zinc-800 bg-zinc-900 overflow-hidden relative"
            >
              <iframe
                ref={desktopFrameRef}
                title="Desktop Portfolio Preview"
                src={previewSrc}
                onLoad={syncIframeConfig}
                style={{
                  width: '1440px',
                  height: `${unscaledDesktopHeight}px`,
                  transform: `scale(${desktopScale})`,
                  transformOrigin: 'top left',
                  border: '0',
                }}
              />
            </div>
          </div>
        )}

        {/* Mobile 390x844 Frame */}
        {(viewportMode === 'mobile' || viewportMode === 'split') && (
          <div className="flex flex-col items-center shrink-0">
            <div className="w-full flex items-center justify-between px-2 pb-1.5 text-[11px] font-mono tabular-nums text-zinc-400">
              <span>Mobile · 390 × 844</span>
              <span>{Math.round(mobileScale * 100)}%</span>
            </div>
            <div
              style={{
                width: `${scaledMobileWidth}px`,
                height: `${scaledMobileHeight}px`,
              }}
              className="rounded-2xl border border-zinc-700 bg-zinc-900 overflow-hidden relative"
            >
              <iframe
                ref={mobileFrameRef}
                title="Mobile Portfolio Preview"
                src={previewSrc}
                onLoad={syncIframeConfig}
                style={{
                  width: '390px',
                  height: '844px',
                  transform: `scale(${mobileScale})`,
                  transformOrigin: 'top left',
                  border: '0',
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
