import SmartImg from '../common/SmartImg.jsx';

const FAMILIES = [
  {
    cat: 'TBR',
    title: 'TBR Tires',
    rims: '17.5" – 24.5"',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=600&q=80',
  },
  {
    cat: 'OTR',
    title: 'OTR Tires',
    rims: '25" – 49"',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=600&q=80',
  },
  {
    cat: 'Industrial',
    title: 'Industrial Tires',
    rims: '8" – 25"',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=600&q=80',
  },
  {
    cat: 'ST',
    title: 'ST Radial Tires',
    rims: '14" – 17.5"',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=600&q=80',
  },
];

// Buyer-first horizontal quick-jump category strip
export default function CategoryQuickStrip({ onQuickFilterCategory }) {
  return (
    <section id="tire-range" className="bg-pagebg py-12 lg:py-16 border-b border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy tracking-tight">Explore Our Tire Range</h2>
            <p className="text-sm text-graphite mt-1">Select a commercial tire family to browse verified SKUs</p>
          </div>
          <a
            href="#featured-models"
            className="text-sm font-semibold text-navy hover:text-burnt underline underline-offset-4 shrink-0 transition-colors"
          >
            View Full Catalogue
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FAMILIES.map((item) => (
            <button
              key={item.cat}
              type="button"
              onClick={() => onQuickFilterCategory(item.cat)}
              className="group p-4 bg-palegray/30 border border-palegray hover:border-navy flex items-center gap-4 text-left transition-colors"
            >
              <SmartImg
                src={item.image}
                fallback={`https://placehold.co/160x128/E8EDF1/17283B?text=${item.cat}`}
                alt={item.title}
                className="w-20 h-16 object-cover border border-palegray shrink-0"
              />
              <div>
                <h3 className="font-display text-base font-bold text-navy group-hover:text-burnt transition-colors">{item.title}</h3>
                <p className="font-mono text-xs text-graphite tabular-nums mt-0.5">{item.rims}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
