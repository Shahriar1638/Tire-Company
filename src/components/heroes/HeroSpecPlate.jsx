import SmartImg from '../common/SmartImg.jsx';
import TireFinder from '../TireFinder.jsx';

// Engineering-led specification hero with technical reference plate + tabbed TireFinder
export default function HeroSpecPlate({ finderProps }) {
  return (
    <section className="bg-pagebg pt-10 pb-12 lg:pt-14 lg:pb-16 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-graphite">
              Commercial Tire Specification &amp; Procurement Platform
            </span>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight leading-tight">
              Commercial Tire Solutions for Global Businesses
            </h1>
            <p className="text-base sm:text-lg text-graphite max-w-2xl leading-relaxed">
              Technical specification catalogue for TBR, OTR, industrial, and special trailer radials. Verify load ratings, tread depths, and container capacities before requesting wholesale quotations.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#featured-models"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
              >
                Browse All Tires
              </a>
              <a
                href="#featured-models"
                className="inline-flex items-center justify-center px-6 py-3.5 border border-palegray bg-palegray/40 hover:bg-palegray text-navy text-sm font-semibold transition-colors"
              >
                Compare Specifications
              </a>
            </div>
          </div>

          {/* Technical Product Reference Plate */}
          <div className="lg:col-span-5 bg-palegray/30 border border-palegray overflow-hidden">
            <div className="px-4 py-2.5 bg-white border-b border-palegray flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-navy">SPEC REF · FD405 DRIVE</span>
              <span className="font-mono text-xs text-graphite">ECE R54</span>
            </div>
            <div className="p-6 bg-white flex items-center justify-center aspect-[16/10] border-b border-palegray">
              <SmartImg
                src="https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1000&q=85"
                fallback="https://placehold.co/800x500/E8EDF1/17283B?text=FD405+Drive+Spec"
                alt="Commercial drive tire specification reference view"
                className="w-full h-full object-cover"
              />
            </div>
            <dl className="grid grid-cols-3 divide-x divide-palegray bg-palegray/30">
              <div className="p-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-graphite">Size</dt>
                <dd className="font-mono text-xs font-semibold text-navy tabular-nums mt-0.5">11R22.5</dd>
              </div>
              <div className="p-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-graphite">Tread Depth</dt>
                <dd className="font-mono text-xs font-semibold text-navy tabular-nums mt-0.5">22.5 mm</dd>
              </div>
              <div className="p-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wider text-graphite">40&apos; HQ Load</dt>
                <dd className="font-mono text-xs font-semibold text-navy tabular-nums mt-0.5">220 pcs</dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Prominent Technical Smart Tire Finder */}
        <div className="border border-palegray border-t-2 border-t-navy bg-white">
          <TireFinder {...finderProps} />
        </div>
      </div>
    </section>
  );
}
