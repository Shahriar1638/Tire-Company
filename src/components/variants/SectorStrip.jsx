const SECTORS = [
  { index: '01', tag: 'TBR', title: 'Long Haul', desc: 'Highway steer, drive, and trailer line-haul mileage.', app: 'Steer' },
  { index: '02', tag: 'TBR', title: 'Regional', desc: 'High-scrub regional delivery and urban transit fleets.', app: 'Drive' },
  { index: '03', tag: 'TBR / ST', title: 'Mixed Service', desc: 'On/off-highway vocational trucks and specialty trailers.', app: 'Trailer' },
  { index: '04', tag: 'OTR', title: 'Construction', desc: 'Wheel loaders, motor graders, and site earthmovers.', app: 'Earthmoving' },
  { index: '05', tag: 'OTR / IND', title: 'Mining & Port', desc: 'Quarry E4/L5 haulage and container terminal equipment.', app: 'Earthmoving' },
];

// Mock 4 Section 3C alternative: clean editorial 5-column sector strip
export default function SectorStrip({ onQuickFilterApp }) {
  return (
    <section id="sectors" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs text-graphite uppercase tracking-wider">03 / Operating Duty Cycles</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">Browse by Industry Sector</h2>
          </div>
          <p className="text-sm text-graphite max-w-md">
            Select your operational environment to narrow down verified tread designs and casing constructions.
          </p>
        </div>

        {/* Clean Editorial 5-Column Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-palegray">
          {SECTORS.map((s) => (
            <button
              key={s.index}
              type="button"
              onClick={() => onQuickFilterApp(s.app)}
              className="text-left group border-r border-b border-palegray p-6 bg-white hover:bg-navy hover:text-white transition-colors flex flex-col justify-between min-h-48 border-t-2 border-t-transparent hover:border-t-burnt"
            >
              <div className="flex items-center justify-between w-full font-mono text-xs text-graphite group-hover:text-palegray/70">
                <span>{s.index}</span>
                <span>{s.tag}</span>
              </div>
              <div className="mt-6">
                <h3 className="text-base font-bold text-navy group-hover:text-white">{s.title}</h3>
                <p className="text-xs text-graphite group-hover:text-palegray/85 mt-1.5 leading-relaxed">{s.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
