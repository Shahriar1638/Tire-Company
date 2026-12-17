import SmartImg from '../common/SmartImg.jsx';

const LABEL_CLASS = 'block text-xs font-semibold text-navy mb-1.5';
const SELECT_CLASS =
  'w-full h-11 border border-palegray bg-palegray/25 px-3 text-sm font-medium text-navy focus:bg-white focus:border-navy';

// Mock 6 Variant 2: CINEMATIC FULL-WIDTH INDUSTRIAL HERO + overlapping Smart Tire Finder
export default function HeroCinematic({ onOpenBasket, finder, onFinderChange, onSearch, onReset }) {
  return (
    <section id="hero-variant-2" className="relative bg-navy text-white">
      <div className="relative min-h-[500px] lg:min-h-[560px] flex flex-col justify-between overflow-hidden">
        <SmartImg
          id="hero-bg-img"
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85"
          fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Commercial+Fleet+Transport"
          alt="Commercial freight truck operating on highway corridor"
          className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 94%, transparent) 0%, color-mix(in srgb, var(--color-primary) 78%, transparent) 48%, color-mix(in srgb, var(--color-primary) 22%, transparent) 100%)',
          }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-24 lg:pt-20 lg:pb-28 flex-1 flex items-center">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-white/80 uppercase tracking-wider mb-3">Global Commercial Tire Supplier</p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-tight text-white leading-[1.06]">
              Commercial Tire Solutions for Global Businesses
            </h1>
            <p className="text-base text-white/85 mt-5 max-w-xl leading-relaxed">
              Authentic commercial tires sourced for international importers, distributors, fleets, and heavy-equipment operators on an inquiry-first wholesale model.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href="#featured-models" className="inline-flex items-center justify-center px-6 py-3.5 bg-burnt text-white text-sm font-semibold transition-colors">
                Browse All Tires
              </a>
              <button
                type="button"
                onClick={onOpenBasket}
                className="inline-flex items-center justify-center px-6 py-3.5 bg-navy/80 hover:bg-navy border border-white/35 text-white text-sm font-semibold transition-colors"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Horizontal Smart Tire Finder Panel */}
      <div className="bg-white text-graphite pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative z-20 -mt-14 bg-white border border-navy/25 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-palegray">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-burnt"></span>
                <span className="text-sm font-bold text-navy">Smart Tire Finder</span>
              </div>
              <button type="button" onClick={onReset} className="text-xs font-semibold text-navy hover:underline">
                Reset filters
              </button>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch();
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
            >
              <div className="lg:col-span-3">
                <label htmlFor="finder-category" className={LABEL_CLASS}>
                  Category
                </label>
                <select id="finder-category" value={finder.category} onChange={(e) => onFinderChange('category', e.target.value)} className={SELECT_CLASS}>
                  <option value="all">All categories</option>
                  <option value="TBR">TBR Tires</option>
                  <option value="OTR">OTR Tires</option>
                  <option value="Industrial">Industrial Tires</option>
                  <option value="ST">ST Radial Tires</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label htmlFor="finder-size" className={LABEL_CLASS}>
                  Tire Size
                </label>
                <select
                  id="finder-size"
                  value={finder.size}
                  onChange={(e) => onFinderChange('size', e.target.value)}
                  className="w-full h-11 border border-palegray bg-palegray/25 px-3 font-mono text-sm text-navy focus:bg-white focus:border-navy"
                >
                  <option value="all">All sizes</option>
                  <option value="11R22.5">11R22.5</option>
                  <option value="295/75R22.5">295/75R22.5</option>
                  <option value="315/80R22.5">315/80R22.5</option>
                  <option value="23.5R25">23.5R25</option>
                  <option value="ST235/85R16">ST235/85R16</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <label htmlFor="finder-application" className={LABEL_CLASS}>
                  Application
                </label>
                <select id="finder-application" value={finder.application} onChange={(e) => onFinderChange('application', e.target.value)} className={SELECT_CLASS}>
                  <option value="all">All applications</option>
                  <option value="Steer">Steer</option>
                  <option value="Drive">Drive</option>
                  <option value="Trailer">Trailer</option>
                  <option value="Regional">Regional / All-position</option>
                  <option value="Earthmoving">Earthmoving / Quarry</option>
                </select>
              </div>

              <div className="lg:col-span-3">
                <button type="submit" className="w-full h-11 bg-burnt text-white text-sm font-semibold transition-colors">
                  Find Tires
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
