import SmartImg from '../common/SmartImg.jsx';
import TireFinder from '../TireFinder.jsx';

// Enterprise global-trade hero with export parameters panel + TireFinder bar below
export default function HeroTradeBrief({ onOpenBasket, finderProps }) {
  return (
    <>
      <section className="relative bg-navy text-white overflow-hidden border-b border-graphite">
        <SmartImg
          src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85"
          fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Global+Export+Supply"
          alt="International commercial freight fleet and heavy equipment staging yard"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 95%, transparent) 0%, color-mix(in srgb, var(--color-primary) 86%, transparent) 55%, color-mix(in srgb, var(--color-primary) 68%, transparent) 100%)',
          }}
          aria-hidden="true"
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-16 lg:pt-20 lg:pb-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 bg-graphite/90 border border-white/15">
              <span className="w-2 h-2 rounded-full bg-burnt" aria-hidden="true"></span>
              <span className="font-mono text-xs text-palegray uppercase tracking-wider">
                Global B2B Tire Trading &amp; Export Supply
              </span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Commercial Tire Solutions for Global Businesses
            </h1>
            <p className="text-base sm:text-lg text-palegray max-w-2xl leading-relaxed">
              Direct container-load TBR, OTR, industrial, and special trailer radials sourced from ISO-certified plants with full export documentation for regional distributors and commercial fleets.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#featured-models"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
              >
                Browse All Tires
              </a>
              <button
                type="button"
                onClick={onOpenBasket}
                className="inline-flex items-center justify-center px-6 py-3.5 border border-white/25 bg-graphite/85 hover:bg-graphite text-white text-sm font-semibold transition-colors"
              >
                Request Export Quotation
              </button>
            </div>
          </div>

          {/* Enterprise Logistics & Trade Readiness Panel */}
          <aside className="lg:col-span-5 bg-graphite/95 border border-white/15 p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-white/15 pb-3">
              <span className="font-display text-base font-bold text-white">Export Trade Parameters</span>
              <span className="font-mono text-xs text-palegray/75">B2B ONLY</span>
            </div>
            <dl className="grid grid-cols-2 gap-4">
              <div className="border-l-2 border-burnt pl-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Incoterms Supported</dt>
                <dd className="font-mono text-sm font-semibold text-white mt-0.5">FOB · CIF · CFR</dd>
              </div>
              <div className="border-l-2 border-white/25 pl-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Container Dispatch</dt>
                <dd className="font-mono text-sm font-semibold text-white mt-0.5">20ft &amp; 40ft HQ</dd>
              </div>
              <div className="border-l-2 border-white/25 pl-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Plant Standards</dt>
                <dd className="font-mono text-sm font-semibold text-white mt-0.5">ISO 9001 · ECE R54</dd>
              </div>
              <div className="border-l-2 border-white/25 pl-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Trade Corridors</dt>
                <dd className="font-mono text-sm font-semibold text-white mt-0.5">5 Global Regions</dd>
              </div>
            </dl>
            <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-3">
              <span className="text-xs text-palegray/80">Houston Export Desk</span>
              <span className="font-mono text-xs font-semibold text-white tabular-nums">+1 (713) 555-0194</span>
            </div>
          </aside>
        </div>
      </section>

      <section aria-label="Smart Tire Finder" className="bg-palegray/45 py-8 border-b border-palegray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-palegray border-t-2 border-t-navy shadow-sm">
            <TireFinder {...finderProps} />
          </div>
        </div>
      </section>
    </>
  );
}
