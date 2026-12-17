const PREVIEW_MODELS = [
  { model: 'FR610', sub: 'TBR · Steer' },
  { model: 'FD405', sub: 'TBR · Drive' },
  { model: 'REM-2', sub: 'OTR · E3/L3' },
];

// Mock 6 preset-comparison table rows (cells exactly as authored in Mock 6)
const ROWS = [
  { label: 'Sample Size', cells: ['11R22.5', '295/75R22.5', '23.5R25'], strong: true },
  { label: 'Load / Speed', cells: ['144/142 L', '144/141 L', '195A2 / 185B'] },
  { label: 'Load Range', cells: ['G', 'G', 'Not provided'] },
  { label: 'Tread Depth', cells: ['19.5/32 in', '26/32 in', 'Not provided'] },
  { label: 'Measuring Rim', cells: ['8.25', '9.00', '19.50/2.5'] },
];

// Mock 6 Section 7: COMPARE TIRE MODELS (preview section missing from Mock 5 build)
export default function ComparePreviewSection({ onPresetCompare }) {
  return (
    <section id="compare-models" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left 4 Cols: Comparison Introduction & CTA */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Compare Tire Models</h2>
            <p className="text-sm sm:text-base text-graphite mt-3 leading-relaxed">
              Evaluate up to four models or size-specific SKUs side-by-side. All verified measurements preserve source units, and missing attributes display explicitly as "Not provided".
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={onPresetCompare} className="px-6 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors">
                Compare Tires
              </button>
              <a href="#featured-models" className="px-5 py-3 border border-navy text-navy hover:bg-navy hover:text-white text-sm font-semibold transition-colors">
                Select Models
              </a>
            </div>
          </div>

          {/* Right 8 Cols: Technical Specification Preview Table */}
          <div className="lg:col-span-8 border border-palegray overflow-x-auto bg-white">
            <table className="w-full text-left text-xs border-collapse tabular-nums">
              <thead>
                <tr className="bg-palegray/60 border-b border-palegray text-navy">
                  <th className="p-3.5 font-semibold">Specification</th>
                  {PREVIEW_MODELS.map((m) => (
                    <th key={m.model} className="p-3.5 border-l border-palegray">
                      <div className="font-display text-sm font-bold text-navy">{m.model}</div>
                      <div className="font-mono text-graphite font-normal">{m.sub}</div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-palegray">
                {ROWS.map((row) => (
                  <tr key={row.label}>
                    <th className="p-3.5 font-semibold text-navy bg-palegray/20">{row.label}</th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={PREVIEW_MODELS[i].model}
                        className={`p-3.5 border-l border-palegray font-mono ${cell === 'Not provided' ? 'italic text-graphite/70' : 'text-navy'} ${row.strong && cell !== 'Not provided' ? 'font-semibold' : ''}`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
