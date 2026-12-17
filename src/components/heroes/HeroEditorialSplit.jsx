import SmartImg from '../common/SmartImg.jsx';
import TireFinder from '../TireFinder.jsx';

// Asymmetrical 5/7 editorial industrial hero + Smart Tire Finder bar below
export default function HeroEditorialSplit({ finderProps }) {
  return (
    <>
      <section className="bg-navy text-white border-b border-graphite">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 px-4 sm:px-6 lg:px-10 py-14 lg:py-24 flex flex-col justify-between gap-8">
            <div className="flex flex-col gap-5">
              <span className="font-mono text-xs uppercase tracking-wider text-palegray/80">
                International Commercial Tire Supply
              </span>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                Commercial Tire Solutions for Global Businesses
              </h1>
              <p className="text-base sm:text-lg text-palegray leading-relaxed">
                Built for long-haul freight, heavy mining, port terminals, and regional distribution fleets with direct container-load sourcing.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#featured-models"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
              >
                Browse All Tires
              </a>
              <a
                href="#global-supply"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-white/25 bg-graphite hover:bg-white/10 text-white text-sm font-semibold transition-colors"
              >
                Global Supply
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[280px] lg:min-h-[500px] overflow-hidden border-t lg:border-t-0 lg:border-l border-graphite">
            <SmartImg
              src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1600&q=85"
              fallback="https://placehold.co/1200x800/17283B/FFFFFF?text=Commercial+Fleet+Supply"
              alt="Commercial freight fleet and heavy industrial equipment"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      <section aria-label="Smart Tire Finder" className="bg-palegray/45 py-10 border-b border-palegray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-palegray border-t-2 border-t-navy">
            <TireFinder {...finderProps} />
          </div>
        </div>
      </section>
    </>
  );
}
