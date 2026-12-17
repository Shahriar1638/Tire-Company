import { useMemo } from 'react';
import { TIRE_MODELS } from '../../data/catalog.js';
import SmartImg from '../common/SmartImg.jsx';

// Adapted from Mock 3 (Stitch): 60/40 hero with embedded finder card + live status.
// Token adaptations: light-inverse-surface -> navy, light-primary -> burnt,
// outline-variant -> palegray, rounded-* dropped (sharp edges), Material Symbols -> inline SVG.
// Option labels are Mock 3's; values map to our canonical filter values where Mock 3's
// Stitch-era values (e.g. "Long-Haul Highway", "ST Radial") have no match in the catalogue data.
const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Categories (TBR, OTR, Industrial, ST)' },
  { value: 'TBR', label: 'TBR — Truck & Bus Radial' },
  { value: 'OTR', label: 'OTR — Off-The-Road & Mining' },
  { value: 'Industrial', label: 'Industrial & Port Terminal' },
  { value: 'ST', label: 'ST Radial — Heavy Trailer' },
];

const SIZE_OPTIONS = ['295/80R22.5', '11R22.5', '315/80R22.5', '17.5R25', '23.5R25', '10.00-20', 'ST235/80R16'];

const APPLICATION_OPTIONS = [
  { value: 'all', label: 'All Duty Applications' },
  { value: 'Steer', label: 'Long-Haul Highway' },
  { value: 'Drive', label: 'Regional & Mixed Service' },
  { value: 'Earthmoving', label: 'Quarry & Mining' },
  { value: 'Earthmoving', label: 'Port & Terminal' },
  { value: 'Trailer', label: 'Heavy Trailer' },
];

const STATS = [
  { value: '20ft / 40ft', label: 'FCL mixed-SKU loading' },
  { value: '180+', label: 'Verified commercial SKUs' },
  { value: '48 hrs', label: 'Proforma quote turnaround' },
];

const LABEL_CLASS = 'block text-[11px] font-semibold text-graphite uppercase tracking-wider mb-1.5';
const SELECT_CLASS =
  'w-full min-h-[44px] border border-palegray bg-palegray/25 text-graphite text-sm py-2.5 px-3 transition-colors hover:border-navy focus:outline-none focus:border-navy focus:ring-2 focus:ring-navy/20 focus:bg-white';

export default function HeroMock3({ finder, onFinderFieldLive, onSearch }) {
  // Mock 3 live status: count updates as selects change (no submit needed)
  const matchCount = useMemo(
    () =>
      TIRE_MODELS.filter((m) => {
        const matchCat = finder.category === 'all' || m.category === finder.category;
        const matchSize = finder.size === 'all' || m.size === finder.size;
        const matchApp = finder.application === 'all' || m.application === finder.application;
        return matchCat && matchSize && matchApp;
      }).length,
    [finder.category, finder.size, finder.application],
  );

  return (
    <section className="relative bg-navy text-white border-b border-palegray overflow-hidden">
      <SmartImg
        src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85"
        fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Commercial+Fleet+Transport"
        alt="Commercial freight semi-truck at an industrial container port terminal"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-navy/90"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 7 Columns: Value Headline & Export Readiness */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3 py-1 bg-burnt text-white border border-white/25">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span className="font-mono text-[11px] uppercase">ISO 9001 • DOT • ECE R54 • GCC CERTIFIED</span>
            </div>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Commercial tire sourcing for global businesses
            </h1>

            <p className="text-base sm:text-lg text-palegray max-w-prose leading-relaxed">
              Direct factory-to-port container supply for fleet operators, mining contractors, and regional wholesalers. Verified casing specs, mixed-size 40ft HQ loading, and complete export documentation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15 max-w-xl">
              {STATS.map((s) => (
                <div key={s.label}>
                  <span className="font-mono text-xl font-semibold text-burnt tabular-nums block">{s.value}</span>
                  <span className="text-sm text-palegray">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Embedded Interactive Tire Finder Card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-graphite border border-palegray p-6 sm:p-8 flex flex-col gap-4">
              <div className="border-b border-palegray pb-4 flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-navy">Tire Finder</h2>
                  <p className="text-sm text-graphite">Filter verified models by spec and duty</p>
                </div>
                <svg className="w-6 h-6 text-burnt shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                </svg>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearch();
                }}
                className="flex flex-col gap-4"
              >
                <div>
                  <label htmlFor="filter-category" className={LABEL_CLASS}>
                    Category
                  </label>
                  <select id="filter-category" value={finder.category} onChange={(e) => onFinderFieldLive('category', e.target.value)} className={SELECT_CLASS}>
                    {CATEGORY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-size" className={LABEL_CLASS}>
                    Tire Size
                  </label>
                  <select id="filter-size" value={finder.size} onChange={(e) => onFinderFieldLive('size', e.target.value)} className={`${SELECT_CLASS} font-mono`}>
                    <option value="all">All Verified Sizes</option>
                    {SIZE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="filter-application" className={LABEL_CLASS}>
                    Application
                  </label>
                  <select id="filter-application" value={finder.application} onChange={(e) => onFinderFieldLive('application', e.target.value)} className={SELECT_CLASS}>
                    {APPLICATION_OPTIONS.map((o, i) => (
                      <option key={`${o.value}-${i}`} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    type="submit"
                    className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-6 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.554.917 1.096v1.044a2.25 2.25 0 01-.659 1.591l-5.432 5.432a2.25 2.25 0 00-.659 1.591v2.927a2.25 2.25 0 01-1.244 2.013l-2.069.977a.75.75 0 01-1.06-.657v-6.13a2.25 2.25 0 00-.659-1.591L3.786 6.54A2.25 2.25 0 013.126 4.948V4.75c0-.542.384-1.006.917-1.096A48.32 48.32 0 0112 3z" />
                    </svg>
                    <span>Find Matching Tires</span>
                  </button>
                  <p id="finder-live-status" aria-live="polite" className="font-mono text-xs text-graphite text-center tabular-nums">
                    Showing {matchCount} verified {matchCount === 1 ? 'model' : 'models'} ready for export
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
