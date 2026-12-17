import { TIRE_MODELS } from '../data/catalog.js';

// STICKY BOTTOM COMPARE TRAY
export default function CompareTray({ compareIds, onToggleCompare, onClearCompare, onOpenCompare }) {
  if (!compareIds.length) return null;

  return (
    <div id="compare-tray" className="fixed bottom-0 inset-x-0 z-40 bg-navy text-white border-t border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-semibold text-palegray">
            Compare (<span id="compare-count">{compareIds.length}</span>/4):
          </span>
          <div id="compare-chips" className="flex flex-wrap items-center gap-2">
            {compareIds.map((id) => {
              const m = TIRE_MODELS.find((item) => item.id === id);
              if (!m) return null;
              return (
                <span key={id} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-graphite border border-white/15 font-mono text-xs">
                  <span>{m.model}</span>
                  <button type="button" onClick={() => onToggleCompare(id)} className="text-palegray hover:text-white">
                    &times;
                  </button>
                </span>
              );
            })}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onClearCompare} className="text-xs text-palegray hover:text-white underline">
            Clear
          </button>
          <button type="button" onClick={onOpenCompare} className="px-4 py-2 bg-burnt hover:bg-burnt-hover text-white text-xs font-semibold transition-colors">
            Compare selected
          </button>
        </div>
      </div>
    </div>
  );
}
