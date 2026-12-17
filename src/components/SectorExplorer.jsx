import { SECTORS, SECTOR_BUTTONS } from '../data/catalog.js';
import SmartImg from './common/SmartImg.jsx';

// SECTION 3C: INTERACTIVE DUTY-CYCLE SECTOR EXPLORER (REPLACES 5 IDENTICAL BOXES)
export default function SectorExplorer({ sectorIndex, onSelectSector, onQuickFilterApp }) {
  const sector = SECTORS[sectorIndex] || SECTORS[0];

  const sectorBtnClass = (idx) =>
    idx === sectorIndex
      ? 'sector-btn w-full text-left p-5 sm:p-6 bg-navy text-white border-l-4 border-l-burnt transition-colors'
      : 'sector-btn w-full text-left p-5 sm:p-6 bg-white hover:bg-palegray/30 text-navy border-l-4 border-l-transparent transition-colors';

  return (
    <section id="sectors" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Match tires to your operating sector</h2>
          <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
            Select a duty cycle to see recommended commercial tire lines, service classifications, and matching models.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-palegray">
          {/* Left 5 Cols: Sector Selector List */}
          <div className="lg:col-span-5 divide-y divide-palegray border-b lg:border-b-0 lg:border-r border-palegray bg-white">
            {SECTOR_BUTTONS.map((btn, idx) => (
              <button key={btn.label} type="button" id={`sector-btn-${idx}`} onClick={() => onSelectSector(idx)} className={sectorBtnClass(idx)}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold">{btn.label}</span>
                  <span className={`font-mono text-xs ${idx === sectorIndex ? 'opacity-80' : 'text-graphite'}`}>{btn.tag}</span>
                </div>
                <p className={`text-xs mt-1 ${idx === sectorIndex ? 'text-palegray/85' : 'text-graphite'}`}>{btn.blurb}</p>
              </button>
            ))}
          </div>

          {/* Right 7 Cols: Dynamic Operational Detail Panel */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-palegray/20">
            <div className="h-64 sm:h-72 w-full bg-navy overflow-hidden">
              <SmartImg
                id="sector-detail-img"
                src={sector.image}
                fallback="https://placehold.co/900x500/17283B/FFFFFF?text=Commercial+Sector"
                alt={`${sector.title} commercial freight transport`}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 id="sector-detail-title" className="font-display text-2xl font-bold text-navy">
                    {sector.title}
                  </h3>
                  <span id="sector-detail-family" className="px-2.5 py-1 bg-palegray font-mono text-xs font-semibold text-navy">
                    {sector.family}
                  </span>
                </div>
                <p id="sector-detail-desc" className="text-sm text-graphite mt-3 leading-relaxed">
                  {sector.desc}
                </p>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-palegray text-xs">
                  <div>
                    <span className="text-graphite block">Representative models</span>
                    <span id="sector-detail-models" className="font-mono font-semibold text-navy mt-1 block">
                      {sector.models}
                    </span>
                  </div>
                  <div>
                    <span className="text-graphite block">Common container sizes</span>
                    <span id="sector-detail-sizes" className="font-mono font-semibold text-navy mt-1 block">
                      {sector.sizes}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-palegray flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-graphite">Confirm final fitment and inflation pressure with technical specs.</span>
                <button
                  type="button"
                  id="sector-detail-cta"
                  onClick={() => onQuickFilterApp(sector.filterApp)}
                  className="px-5 py-2.5 bg-navy hover:bg-graphite text-white text-xs font-semibold transition-colors"
                >
                  Filter matching models
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
