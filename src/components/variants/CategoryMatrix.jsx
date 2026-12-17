import SmartImg from '../common/SmartImg.jsx';

const FAMILIES = [
  {
    cat: 'TBR',
    index: '01 / TBR',
    badge: 'Highway & Mixed',
    title: 'Truck & Bus Radial',
    desc: 'Steer, Drive, Trailer, and All-Position radials for long-haul, regional, and intermodal commercial fleets.',
    cta: 'Browse TBR',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Truck_tire.jpg/640px-Truck_tire.jpg',
    fallback: 'https://placehold.co/600x450/E8EDF1/17283B?text=TBR+Commercial+Tire',
    alt: 'Truck and Bus Radial Commercial Tire',
  },
  {
    cat: 'OTR',
    index: '02 / OTR',
    badge: 'E3/L3, E4, L5',
    title: 'Off-the-Road (OTR)',
    desc: 'Cut-resistant radial tires for articulated dump trucks, wheel loaders, graders, quarry, and mining machinery.',
    cta: 'Browse OTR',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Large_earthmover_tire.jpg/640px-Large_earthmover_tire.jpg',
    fallback: 'https://placehold.co/600x450/E8EDF1/17283B?text=OTR+Earthmover+Tire',
    alt: 'Off-the-Road Earthmover Radial Tire',
  },
  {
    cat: 'Industrial',
    index: '03 / IND',
    badge: 'Port & Yard',
    title: 'Industrial',
    desc: 'Specialized port container handlers, reach stackers, and material-handling models verified per market supply.',
    cta: 'Browse Industrial',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Tire_tread.jpg/640px-Tire_tread.jpg',
    fallback: 'https://placehold.co/600x450/E8EDF1/17283B?text=Industrial+Port+Tire',
    alt: 'Industrial and Port Equipment Tire',
  },
  {
    cat: 'ST',
    index: '04 / ST',
    badge: 'All-Steel',
    title: 'All-Steel ST Radial',
    desc: 'Heavy-duty specialty trailer radials built with all-steel casings, cataloged separately from truck and bus lines.',
    cta: 'Browse ST Radial',
    image: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?auto=format&fit=crop&w=700&q=80',
    fallback: 'https://placehold.co/600x450/E8EDF1/17283B?text=ST+Radial+Tire',
    alt: 'All-Steel ST Radial specialty trailer tire',
  },
];

// Mock 4 Section 3A alternative: ARCHITECTURAL 4-COLUMN CATEGORY MATRIX (zero-gap hairline grid)
export default function CategoryMatrix({ onQuickFilterCategory }) {
  return (
    <section id="categories" className="py-16 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="font-mono text-xs text-graphite uppercase tracking-wider">01 / Product Taxonomy</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-1">Commercial Tire Families</h2>
          </div>
          <p className="text-sm text-graphite max-w-md">
            Structured strictly by manufacturer product classification. Select a family to filter verified models and SKU tables.
          </p>
        </div>

        {/* Zero-Gap Hairline Grid (Swiss Engineering Catalog Layout) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-palegray">
          {FAMILIES.map((f) => (
            <div key={f.cat} onClick={() => onQuickFilterCategory(f.cat)} className="cursor-pointer group border-r border-b border-palegray bg-white hover:bg-palegray/25 transition-colors flex flex-col justify-between">
              <div>
                <div className="h-52 w-full bg-palegray/40 border-b border-palegray overflow-hidden">
                  <SmartImg src={f.image} fallback={f.fallback} alt={f.alt} className="w-full h-full object-cover object-center" />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between font-mono text-xs text-graphite mb-2">
                    <span className="font-semibold text-navy">{f.index}</span>
                    <span>{f.badge}</span>
                  </div>
                  <h3 className="text-base font-bold text-navy group-hover:underline">{f.title}</h3>
                  <p className="text-xs text-graphite mt-2 leading-relaxed">{f.desc}</p>
                </div>
              </div>
              <div className="px-6 py-4 border-t border-palegray flex items-center justify-between text-xs font-semibold text-navy">
                <span>{f.cta}</span>
                <span className="font-mono">&rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
