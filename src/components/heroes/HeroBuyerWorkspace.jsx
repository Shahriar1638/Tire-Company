import TireFinder from '../TireFinder.jsx';

// Buyer-first hero placing the Smart Tire Finder workspace front-and-center
export default function HeroBuyerWorkspace({ onOpenBasket, finderProps }) {
  return (
    <section className="bg-palegray/45 pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl flex flex-col gap-3">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight leading-tight">
              Commercial Tire Solutions for Global Businesses
            </h1>
            <p className="text-base sm:text-lg text-graphite max-w-2xl leading-relaxed">
              Search verified TBR, OTR, industrial, and special trailer radials by category, exact tire size, or operating application—then build your container-load inquiry.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#featured-models"
              className="inline-flex items-center justify-center px-5 py-3 border border-palegray bg-white hover:bg-palegray/40 text-navy text-sm font-semibold transition-colors"
            >
              Browse All Tires
            </a>
            <button
              type="button"
              onClick={onOpenBasket}
              className="inline-flex items-center justify-center px-5 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
            >
              Request a Quote
            </button>
          </div>
        </div>

        {/* Primary Smart Tire Finder Workspace */}
        <div className="bg-white border-2 border-navy shadow-sm">
          <TireFinder {...finderProps} />
        </div>
      </div>
    </section>
  );
}
