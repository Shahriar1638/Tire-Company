const CARDS = [
  { index: '01', title: 'Long Haul', desc: 'Highway steer, drive & trailer line-haul efficiency.', app: 'Steer' },
  { index: '02', title: 'Regional', desc: 'High-scrub urban & regional distribution routes.', app: 'Drive' },
  { index: '03', title: 'Mixed Service', desc: 'On/off-highway vocational trucks & refuse fleets.', app: 'Trailer' },
  { index: '04', title: 'Construction', desc: 'Earthmovers, graders, loaders & site haulage.', app: 'Earthmoving' },
  { index: '05', title: 'Mining & Port', desc: 'Cut-resistant E4/L5 compounds & container handlers.', app: 'Earthmoving' },
];

// Mock 1 Section 3C alternative: INDUSTRY SECTOR CARDS (navy-filled cards)
export default function SectorCardsNavy({ onQuickFilterApp }) {
  return (
    <section id="sectors" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <span className="text-xs font-semibold text-graphite">Operational Environments</span>
          <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">Browse by Industry Sector</h2>
          <p className="text-sm text-graphite mt-1 max-w-2xl">
            Match tire construction, tread depth, and load/speed ratings to your fleet or equipment duty cycle.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CARDS.map((c) => (
            <div
              key={c.index}
              onClick={() => onQuickFilterApp(c.app)}
              className="cursor-pointer group bg-navy text-white p-6 hover:bg-graphite transition-colors flex flex-col justify-between min-h-44"
            >
              <div className="w-8 h-8 bg-white/10 flex items-center justify-center text-palegray font-semibold text-xs tabular-nums">{c.index}</div>
              <div>
                <h3 className="text-base font-bold">{c.title}</h3>
                <p className="text-xs text-palegray/80 mt-1">{c.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
