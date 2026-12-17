import SmartImg from '../common/SmartImg.jsx';

const SECONDARY_FAMILIES = [
  {
    cat: 'OTR',
    title: 'OTR Tires',
    rims: '25" – 49"',
    desc: 'Cut-resistant E-3, E-4, and L-5 Off-The-Road radials for mining haulers and wheel loaders',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=800&q=80',
  },
  {
    cat: 'Industrial',
    title: 'Industrial Tires',
    rims: '8" – 25"',
    desc: 'Heavy-duty pneumatic and solid tires for reach stackers, terminal tractors, and forklifts',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
  },
  {
    cat: 'ST',
    title: 'ST Radial Tires',
    rims: '14" – 17.5"',
    desc: 'All-steel Special Trailer radials engineered for cargo chassis, utility, and equipment trailers',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=800&q=80',
  },
];

// Asymmetric lead category + stacked editorial index
export default function CategoryEditorialIndex({ onQuickFilterCategory }) {
  return (
    <section id="tire-range" className="bg-pagebg py-16 lg:py-24 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="font-mono text-xs text-graphite uppercase tracking-wider">01 · Product Families</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight mt-2">Explore Our Tire Range</h2>
            <p className="text-sm sm:text-base text-graphite mt-2">
              Four commercial tire families engineered for highway haulage, off-road extraction, port handling, and trailer fleets.
            </p>
          </div>
          <a
            href="#featured-models"
            className="inline-flex items-center justify-center px-5 py-2.5 border border-palegray bg-white hover:bg-palegray/40 text-navy text-sm font-semibold shrink-0 transition-colors"
          >
            View Full Catalogue
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Asymmetric Lead Category (5 cols) */}
          <button
            type="button"
            onClick={() => onQuickFilterCategory('TBR')}
            className="lg:col-span-5 group flex flex-col gap-5 text-left"
          >
            <div className="w-full aspect-[4/3] bg-palegray/30 overflow-hidden border border-palegray">
              <SmartImg
                src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=80"
                fallback="https://placehold.co/800x600/17283B/FFFFFF?text=TBR+Tires"
                alt="TBR Tires"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2 w-full">
              <div className="flex items-center justify-between border-b border-palegray pb-2">
                <h3 className="font-display text-xl font-bold text-navy group-hover:text-burnt transition-colors">TBR Tires</h3>
                <span className="font-mono text-xs text-navy tabular-nums">17.5&quot; – 24.5&quot;</span>
              </div>
              <p className="text-sm text-graphite leading-relaxed">
                Steer, drive, trailer, and all-position Truck &amp; Bus Radial tires for commercial highway fleets.
              </p>
            </div>
          </button>

          {/* Remaining 3 Categories in Editorial Horizontal Rows (7 cols) */}
          <div className="lg:col-span-7 divide-y divide-palegray border-t border-b border-palegray">
            {SECONDARY_FAMILIES.map((item) => (
              <button
                key={item.cat}
                type="button"
                onClick={() => onQuickFilterCategory(item.cat)}
                className="w-full group py-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center text-left"
              >
                <div className="sm:col-span-4 aspect-[16/10] bg-palegray/30 overflow-hidden border border-palegray">
                  <SmartImg
                    src={item.image}
                    fallback={`https://placehold.co/640x400/E8EDF1/17283B?text=${item.cat}`}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-8 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-bold text-navy group-hover:text-burnt transition-colors">{item.title}</h3>
                    <span className="font-mono text-xs text-navy tabular-nums">{item.rims}</span>
                  </div>
                  <p className="text-sm text-graphite leading-relaxed">{item.desc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
