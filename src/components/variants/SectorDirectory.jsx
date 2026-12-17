const APPLICATIONS = [
  { app: 'Steer', title: 'Long Haul Transportation', desc: 'Low rolling resistance highway steer & trailer tires', size: '295/75R22.5' },
  { app: 'Drive', title: 'Regional Transportation', desc: 'Scrub-resistant sidewalls for frequent stop-and-go routes', size: '11R22.5' },
  { app: 'All-Position', title: 'Mixed Service', desc: 'Chip-and-cut resistant on/off highway all-position radials', size: '11R24.5' },
  { app: 'Earthmoving', title: 'Quarry, Mining & Construction', desc: 'High-traction loader, grader, and articulated dump tires', size: '23.5R25' },
  { app: 'Trailer', title: 'Heavy & Specialty Trailers', desc: 'All-steel trailer radials for cargo chassis and equipment', size: 'ST235/85R16' },
  { app: 'All-Position', title: 'Port & Terminal Logistics', desc: 'Reinforced industrial casings for container yard handling', size: '315/80R22.5' },
];

// Clean 2-column ruled specification directory for operating applications
export default function SectorDirectory({ onQuickFilterApp }) {
  return (
    <section id="sectors" className="bg-palegray/45 py-16 lg:py-24 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Find Tires by Application</h2>
          <p className="text-sm sm:text-base text-graphite mt-2">
            Select your operating environment to filter compatible tread compounds and ply ratings.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-palegray bg-white border-x">
          {APPLICATIONS.map((item, idx) => (
            <button
              key={item.title}
              type="button"
              onClick={() => onQuickFilterApp(item.app)}
              className={`group py-5 px-5 border-b border-palegray hover:bg-palegray/30 flex items-center justify-between gap-4 text-left transition-colors ${
                idx % 2 === 0 ? 'md:border-r' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className="w-10 h-10 bg-palegray/40 border border-palegray text-navy font-mono text-xs font-bold flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy group-hover:text-burnt transition-colors">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-graphite mt-0.5">{item.desc}</p>
                </div>
              </div>
              <span className="hidden sm:inline font-mono text-xs text-graphite tabular-nums shrink-0">{item.size}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
