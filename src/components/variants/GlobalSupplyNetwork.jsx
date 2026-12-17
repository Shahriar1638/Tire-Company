import SmartImg from '../common/SmartImg.jsx';

const TRADE_CORRIDORS = [
  { code: 'REGION 01', name: 'North & Latin America', note: 'DOT-certified TBR & ST Radial container routes' },
  { code: 'REGION 02', name: 'Europe', note: 'ECE R54 & EU-compliant highway & port patterns' },
  { code: 'REGION 03', name: 'Middle East', note: 'Heat-resistant heavy-duty OTR & mixed-service SKUs' },
  { code: 'REGION 04', name: 'Africa', note: 'Reinforced casing TBR & mining earthmover allocations' },
  { code: 'REGION 05', name: 'Southeast Asia', note: 'Port terminal industrial & regional haulage supply' },
];

// Enterprise Global Supply & Logistics Network with 5-Region Trade Corridors Matrix
export default function GlobalSupplyNetwork({ onOpenBasket }) {
  return (
    <section id="global-supply" className="bg-navy text-white py-16 lg:py-24 border-b border-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-white/15">
              <SmartImg
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80"
                fallback="https://placehold.co/1200x750/17283B/FFFFFF?text=Global+Container+Logistics"
                alt="International maritime container terminal and freight logistics"
                className="w-full aspect-[16/10] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-mono text-xs text-palegray/80 uppercase tracking-wider">
              Maritime Freight &amp; Multi-Origin Allocation
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Global Supply &amp; Sourcing
            </h2>
            <p className="text-sm sm:text-base text-palegray leading-relaxed">
              Coordinated ocean freight, pre-shipment inspection, and multi-origin plant allocations serving regional tire importers and commercial fleet operators worldwide.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-graphite border border-white/15">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Export Terms</span>
                <p className="font-display text-base font-bold text-white mt-1">FOB · CIF · CFR</p>
              </div>
              <div className="p-4 bg-graphite border border-white/15">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-palegray/75">Documentation</span>
                <p className="font-display text-base font-bold text-white mt-1">CO · BL · Packing List</p>
              </div>
            </div>
            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenBasket}
                className="inline-flex items-center justify-center px-6 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
              >
                Request Supply Schedule
              </button>
            </div>
          </div>
        </div>

        {/* Trade Corridors Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-white/15 bg-graphite divide-y sm:divide-y-0 sm:divide-x divide-white/15">
          {TRADE_CORRIDORS.map((region) => (
            <div key={region.code} className="p-4 flex flex-col gap-1">
              <span className="font-mono text-[11px] text-palegray/75">{region.code}</span>
              <h3 className="font-display text-sm font-bold text-white">{region.name}</h3>
              <p className="text-xs text-palegray/80 mt-1 leading-relaxed">{region.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
