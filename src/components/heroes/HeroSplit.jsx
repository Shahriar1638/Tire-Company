import SmartImg from '../common/SmartImg.jsx';
import { SearchIcon } from '../common/icons.jsx';

const LABEL_CLASS = 'block text-xs font-semibold text-navy mb-1.5';
const SELECT_CLASS =
  'w-full border border-palegray bg-palegray/40 px-3.5 py-3 text-sm font-medium text-navy focus:outline-none focus:ring-2 focus:ring-navy focus:bg-white';

const PILLARS = [
  { title: 'Verified Spec Data', desc: 'Sourced from published data books' },
  { title: 'Inquiry-First RFQ', desc: 'Custom MOQ, Incoterms & freight' },
  { title: '4 Product Families', desc: 'TBR, OTR, Industrial & ST Radial' },
];

// Mock 1: HERO + INTERACTIVE TIRE FINDER (value prop left, finder card right)
export default function HeroSplit({ finder, onFinderChange, onSearch, onReset }) {
  return (
    <section className="relative bg-navy text-white border-b border-graphite">
      {/* Industrial Heavy Freight Background Image with Clean Solid Overlay */}
      <div className="absolute inset-0">
        <SmartImg
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1920&q=80"
          fallback="https://placehold.co/1920x900/17283B/FFFFFF?text=Commercial+Fleet+Logistics"
          alt="Commercial freight truck fleet on highway"
          className="w-full h-full object-cover object-center opacity-20"
        />
        {/* NOTE: Mock 1 authors bg-navy/85 here, but the Tailwind CDN cannot apply an alpha
            modifier to the plain hex var(--color-primary), so in the raw file this overlay
            renders transparent and the photo shows through. Replicated for a 1:1 raw look. */}
        <div className="absolute inset-0"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        {/* 12-Column Desktop Grid (Vertically centered row alignment) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left 7 Columns: Value Proposition */}
          <div className="lg:col-span-7 space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
              Commercial tire sourcing for global businesses
            </h1>

            <p className="text-base sm:text-lg text-palegray max-w-2xl leading-relaxed font-normal">
              Evaluate technical specifications for genuine Double Coin TBR, OTR, Industrial, and All-Steel ST Radial tires. Build your container or fleet inquiry basket and receive verified export quotations.
            </p>

            {/* Verified Operational Pillars (Clean hairline rules, 4px spacing) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
              {PILLARS.map((p) => (
                <div key={p.title}>
                  <div className="text-white font-semibold text-sm">{p.title}</div>
                  <div className="text-palegray/80 text-xs mt-1">{p.desc}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Interactive Tire Finder Widget */}
          <div className="lg:col-span-5">
            <div className="bg-white text-graphite border border-palegray p-6 sm:p-8">
              <div className="flex items-center justify-between border-b border-palegray pb-4 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-navy">Commercial Tire Finder</h2>
                  <p className="text-xs text-graphite mt-1">Filter catalog by family, size, or application</p>
                </div>
                <span className="px-2.5 py-1 bg-palegray text-navy text-xs font-semibold">SKU Lookup</span>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSearch();
                }}
                className="space-y-4"
              >
                <div>
                  <label htmlFor="finder-category" className={LABEL_CLASS}>
                    1. Product Family
                  </label>
                  <select id="finder-category" value={finder.category} onChange={(e) => onFinderChange('category', e.target.value)} className={SELECT_CLASS}>
                    <option value="all">All Product Families</option>
                    <option value="TBR">Truck &amp; Bus Radial (TBR)</option>
                    <option value="OTR">Off-the-Road (OTR)</option>
                    <option value="Industrial">Industrial &amp; Port</option>
                    <option value="ST">All-Steel ST Radial</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-size" className={LABEL_CLASS}>
                    2. Tire Size
                  </label>
                  <select id="finder-size" value={finder.size} onChange={(e) => onFinderChange('size', e.target.value)} className={SELECT_CLASS}>
                    <option value="all">All Available Sizes</option>
                    <option value="11R22.5">11R22.5 (TBR Standard)</option>
                    <option value="295/75R22.5">295/75R22.5 (Low Profile)</option>
                    <option value="315/80R22.5">315/80R22.5 (Heavy Regional)</option>
                    <option value="23.5R25">23.5R25 (OTR Loader / ADT)</option>
                    <option value="29.5R25">29.5R25 (OTR Earthmover)</option>
                    <option value="ST235/85R16">ST235/85R16 (Specialty Trailer)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="finder-application" className={LABEL_CLASS}>
                    3. Axle / Service Application
                  </label>
                  <select id="finder-application" value={finder.application} onChange={(e) => onFinderChange('application', e.target.value)} className={SELECT_CLASS}>
                    <option value="all">All Applications</option>
                    <option value="Steer">Steer / Long Haul</option>
                    <option value="Drive">Drive / Regional</option>
                    <option value="Trailer">Trailer / All-Position</option>
                    <option value="Earthmoving">Earthmoving / Quarry / Mining</option>
                    <option value="Port">Port &amp; Material Handling</option>
                  </select>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                  >
                    <SearchIcon className="w-4 h-4" />
                    Find Matching Tires
                  </button>
                  <button
                    type="button"
                    onClick={onReset}
                    className="px-4 py-3 border border-palegray hover:bg-palegray/60 text-navy font-medium text-sm transition-colors"
                  >
                    Reset
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
