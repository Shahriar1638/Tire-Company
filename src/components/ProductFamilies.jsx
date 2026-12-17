import SmartImg from './common/SmartImg.jsx';

const SPECIALIST_FAMILIES = [
  {
    cat: 'OTR',
    eyebrow: 'OTR / E3, E4, L5',
    title: 'Off-the-Road',
    desc: 'Loaders, graders, articulated dump trucks, and quarry haulage.',
    cta: 'Filter OTR models',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=700&q=80',
    fallback: 'https://placehold.co/500x400/E8EDF1/17283B?text=OTR+Earthmover',
    alt: 'Heavy off-the-road earthmoving machinery',
  },
  {
    cat: 'Industrial',
    eyebrow: 'Industrial / Port',
    title: 'Industrial',
    desc: 'Reach stackers and yard equipment verified per market supply.',
    cta: 'Filter Industrial',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80',
    fallback: 'https://placehold.co/500x400/E8EDF1/17283B?text=Industrial+Port',
    alt: 'Container port material handling terminal',
  },
  {
    cat: 'ST',
    eyebrow: 'All-Steel ST',
    title: 'Specialty Trailer',
    desc: 'All-steel casings cataloged separately from truck and bus lines.',
    cta: 'Filter ST Radial',
    image: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?auto=format&fit=crop&w=700&q=80',
    fallback: 'https://placehold.co/500x400/E8EDF1/17283B?text=All-Steel+ST+Radial',
    alt: 'Commercial heavy radial tire sidewall closeup',
  },
];

const AXLE_SHORTCUTS = [
  { label: 'Steer axles', onClick: (p) => p.onQuickFilterApp('Steer') },
  { label: 'Drive axles', onClick: (p) => p.onQuickFilterApp('Drive') },
  { label: 'Trailer axles', onClick: (p) => p.onQuickFilterApp('Trailer') },
  { label: 'All-position', onClick: (p) => p.onQuickFilterCategory('TBR') },
];

// SECTION 3A: ASYMMETRIC PRODUCT FAMILIES (FLAGSHIP TBR LEAD + 3 SPECIALIST FAMILIES)
export default function ProductFamilies(props) {
  const { onQuickFilterCategory, onQuickFilterApp, onResetFinder } = props;

  return (
    <section id="categories" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Commercial tire families</h2>
            <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
              Organized by manufacturer product line. Choose a family to inspect verified models, axle fitments, and available container sizes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onResetFinder();
              document.getElementById('featured-models')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="text-sm font-semibold text-navy hover:underline self-start md:self-end"
          >
            View all product families
          </button>
        </div>

        {/* Asymmetric 12-Column Editorial Grid (Breaks 4-identical-box monotony) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Flagship Lead Family: TBR (7 Columns) */}
          <div className="lg:col-span-7 border border-palegray bg-white flex flex-col justify-between group">
            <div>
              <div className="relative h-72 sm:h-80 w-full bg-navy overflow-hidden">
                <SmartImg
                  src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=85"
                  fallback="https://placehold.co/900x600/17283B/FFFFFF?text=Truck+and+Bus+Radial+TBR"
                  alt="Commercial tractor-trailer truck operating on highway"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy/85 to-transparent"></div>
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <span className="font-mono text-xs bg-burnt px-2 py-0.5 font-semibold">TBR</span>
                    <h3 className="font-display text-2xl font-bold mt-1.5">Truck &amp; Bus Radial</h3>
                  </div>
                  <span className="text-xs text-palegray hidden sm:inline">Highway, regional &amp; intermodal</span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-sm text-graphite leading-relaxed max-w-xl">
                  Our highest-volume export line for commercial freight fleets, transit operators, and regional distributors. Filter directly by axle position to evaluate tread depth and load ratings.
                </p>

                {/* Direct Axle Shortcuts */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {AXLE_SHORTCUTS.map((s) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => s.onClick(props)}
                      className="px-3.5 py-2 bg-palegray/60 hover:bg-navy hover:text-white text-xs font-semibold text-navy transition-colors"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="px-6 sm:px-7 py-4 border-t border-palegray bg-palegray/20 flex items-center justify-between">
              <span className="text-xs text-graphite">Includes FR610, FD405, FT105, and RR680</span>
              <button type="button" onClick={() => onQuickFilterCategory('TBR')} className="text-sm font-semibold text-navy hover:underline">
                Browse TBR line
              </button>
            </div>
          </div>

          {/* Secondary Specialist Families Stack (5 Columns) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {SPECIALIST_FAMILIES.map((f) => (
              <div
                key={f.cat}
                onClick={() => onQuickFilterCategory(f.cat)}
                className="cursor-pointer border border-palegray hover:border-navy bg-white transition-colors grid grid-cols-12 overflow-hidden flex-1"
              >
                <div className="col-span-5 bg-palegray/40 min-h-36">
                  <SmartImg src={f.image} fallback={f.fallback} alt={f.alt} className="w-full h-full object-cover object-center" />
                </div>
                <div className="col-span-7 p-5 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-graphite">{f.eyebrow}</span>
                    <h3 className="font-display text-lg font-bold text-navy mt-1">{f.title}</h3>
                    <p className="text-xs text-graphite mt-1.5 leading-relaxed">{f.desc}</p>
                  </div>
                  <span className="text-xs font-semibold text-navy mt-3">{f.cta}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
