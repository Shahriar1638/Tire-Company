const SIZES = [
  { size: '11R22.5', eyebrow: 'TBR · 22.5"', desc: 'Steer & trailer standard', models: 'FR610, FT105' },
  { size: '295/75R22.5', eyebrow: 'TBR · 22.5"', desc: 'Low-profile line-haul drive', models: 'FD405' },
  { size: '315/80R22.5', eyebrow: 'TBR · 22.5"', desc: 'Heavy regional & all-position', models: 'RR680' },
  { size: '23.5R25', eyebrow: 'OTR · 25"', desc: 'Loader & articulated dump', models: 'REM-2 (E3/L3)' },
  { size: 'ST235/85R16', eyebrow: 'ST Radial · 16"', desc: 'All-steel specialty trailer', models: 'RT500 ST' },
];

// Mock 6 Section 6: FIND TIRES BY SIZE (missing from Mock 5 build)
export default function FindBySize({ onQuickFilterSize, onBrowseAll }) {
  return (
    <section id="find-by-size" className="py-16 lg:py-24 bg-palegray/45 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Find Tires by Size</h2>
            <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
              Jump directly to common verified commercial tire sizes across highway TBR, earthmoving OTR, and specialty trailer radials.
            </p>
          </div>
          <button
            type="button"
            onClick={onBrowseAll}
            className="px-5 py-2.5 border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors self-start md:self-end"
          >
            Browse All Sizes
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border border-palegray divide-y sm:divide-y-0 sm:divide-x divide-palegray bg-white">
          {SIZES.map((s) => (
            <button key={s.size} type="button" onClick={() => onQuickFilterSize(s.size)} className="group text-left p-6 hover:bg-navy transition-colors flex flex-col justify-between">
              <div>
                <span className="font-mono text-xs text-graphite group-hover:text-white/75">{s.eyebrow}</span>
                <div className="font-mono text-xl font-semibold text-navy group-hover:text-white mt-2 tabular-nums">{s.size}</div>
                <p className="text-xs text-graphite group-hover:text-white/80 mt-1.5">{s.desc}</p>
              </div>
              <div className="mt-5 pt-3 border-t border-palegray group-hover:border-white/20 text-xs font-semibold text-navy group-hover:text-white">{s.models}</div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
