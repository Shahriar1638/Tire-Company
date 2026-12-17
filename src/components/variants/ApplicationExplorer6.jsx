import { useState } from 'react';
import SmartImg from '../common/SmartImg.jsx';

// Mock 6 APPLICATIONS data (verbatim)
const APPLICATIONS = [
  {
    title: 'Long Haul Transportation',
    family: 'TBR',
    desc: 'Built for sustained highway speeds and even wear across interstate corridors. Supports steer, drive, and free-rolling trailer axle positions for commercial line-haul fleets.',
    models: 'FR610, FD405, FT105',
    sizes: '11R22.5, 295/75R22.5',
    filterApp: 'Steer',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Sustained highway corridors and line-haul freight',
  },
  {
    title: 'Regional Transportation',
    family: 'TBR',
    desc: 'Reinforced sidewalls and scrub-resistant compounds designed for frequent cornering, curbing, and regional delivery fleets.',
    models: 'RR680, FD405',
    sizes: '315/80R22.5, 295/75R22.5',
    filterApp: 'Regional',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
    blurb: 'High-scrub distribution and urban delivery routes',
  },
  {
    title: 'Mixed Service',
    family: 'TBR / ST',
    desc: 'Heavy all-steel casings transitioning between paved roads, staging yards, and specialty heavy equipment trailer haulage.',
    models: 'RR680, RT500 ST, FT105',
    sizes: '315/80R22.5, ST235/85R16',
    filterApp: 'Trailer',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80',
    blurb: 'On/off-highway vocational trucks and heavy trailers',
  },
  {
    title: 'Construction',
    family: 'OTR',
    desc: 'Cut- and chip-resistant radial tires with self-cleaning tread blocks for wheel loaders, motor graders, and civil site machinery.',
    models: 'REM-2 (E3/L3)',
    sizes: '23.5R25',
    filterApp: 'Earthmoving',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Wheel loaders, graders, and civil site equipment',
  },
  {
    title: 'Mining & Earthmoving',
    family: 'OTR',
    desc: 'Heavy-duty earthmover casings built for abrasive rock and severe quarry haulage under verified TRA service classifications (E4 / L5).',
    models: 'REM-2, REM-9 (E4), REM-12 (L5)',
    sizes: '23.5R25 & regional OTR',
    filterApp: 'Earthmoving',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Quarry haulage and severe abrasive terrain (E4 / L5)',
  },
  {
    title: 'Material Handling',
    family: 'Industrial',
    desc: 'Dedicated industrial and port-terminal fitments verified per supplier documentation and destination-market availability.',
    models: 'Confirmed per supplier spec',
    sizes: 'Request via RFQ',
    filterApp: 'all',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
    blurb: 'Container ports, yards, and industrial terminal vehicles',
  },
];

// Mock 6 Section 4 alternative: FIND TIRES BY APPLICATION (6 selectors)
export default function ApplicationExplorer6({ onQuickFilterApp }) {
  const [index, setIndex] = useState(0);
  const app = APPLICATIONS[index];

  const btnClass = (idx) =>
    idx === index
      ? 'app-btn w-full text-left p-5 bg-navy text-white border-l-4 border-l-burnt transition-colors'
      : 'app-btn w-full text-left p-5 bg-white hover:bg-palegray/40 text-navy border-l-4 border-l-transparent transition-colors';

  return (
    <section id="applications" className="py-16 lg:py-24 bg-palegray/45 border-y border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Find Tires by Application</h2>
          <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
            Select an operating environment to view recommended product families, representative models, and matching catalog filters.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border border-palegray bg-white">
          {/* Left 5 Cols: 6 Application Selectors */}
          <div className="lg:col-span-5 divide-y divide-palegray border-b lg:border-b-0 lg:border-r border-palegray">
            {APPLICATIONS.map((a, idx) => (
              <button key={a.title} type="button" id={`app-btn-${idx}`} onClick={() => setIndex(idx)} className={btnClass(idx)}>
                <div className="flex items-center justify-between">
                  <span className="font-display text-lg font-bold">{a.title}</span>
                  <span className={`font-mono text-xs ${idx === index ? 'opacity-80' : 'text-graphite'}`}>{a.family}</span>
                </div>
                <p className={`text-xs mt-1 ${idx === index ? 'text-white/80' : 'text-graphite'}`}>{a.blurb}</p>
              </button>
            ))}
          </div>

          {/* Right 7 Cols: Dynamic Operational View */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="h-64 sm:h-80 w-full bg-navy overflow-hidden">
              <SmartImg
                id="app-detail-img"
                src={app.image}
                fallback="https://placehold.co/900x500/17283B/FFFFFF?text=Application+View"
                alt={`${app.title} commercial trucks`}
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between bg-white">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 id="app-detail-title" className="font-display text-2xl font-bold text-navy">
                    {app.title}
                  </h3>
                  <span id="app-detail-family" className="px-2.5 py-1 bg-palegray font-mono text-xs font-semibold text-navy">
                    {app.family}
                  </span>
                </div>
                <p id="app-detail-desc" className="text-sm text-graphite mt-3 leading-relaxed">
                  {app.desc}
                </p>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-palegray text-xs">
                  <div>
                    <dt className="text-graphite">Representative models</dt>
                    <dd id="app-detail-models" className="font-mono font-semibold text-navy mt-1">
                      {app.models}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-graphite">Common export sizes</dt>
                    <dd id="app-detail-sizes" className="font-mono font-semibold text-navy mt-1 tabular-nums">
                      {app.sizes}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-5 border-t border-palegray flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-graphite">Verify final fitment with manufacturer specifications.</span>
                <button
                  type="button"
                  id="app-detail-cta"
                  onClick={() => onQuickFilterApp(app.filterApp)}
                  className="px-5 py-2.5 bg-navy hover:bg-graphite text-white text-xs font-semibold transition-colors"
                >
                  Filter Matching Tires
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
