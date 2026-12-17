import SmartImg from './common/SmartImg.jsx';

// Visual card for one model (View A in mock 5's renderModels).
export default function ModelCard({ item, isCompared, onToggleCompare, onOpenSpec, onAddToBasket }) {
  return (
    <article className={`bg-white border ${isCompared ? 'border-burnt' : 'border-palegray'} hover:border-navy transition-colors flex flex-col justify-between overflow-hidden`}>
      <div>
        {/* Full-Bleed Tire Photo */}
        <div className="relative h-56 w-full bg-palegray/40 border-b border-palegray overflow-hidden">
          <SmartImg
            src={item.image}
            fallback={`https://placehold.co/600x450/E8EDF1/17283B?text=${encodeURIComponent(item.model)}`}
            alt={`Double Coin ${item.model} commercial tire`}
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute top-3 left-3 px-2 py-0.5 bg-navy text-white font-mono text-xs font-semibold">{item.category}</div>
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-white/95 text-navy text-xs font-medium tabular-nums">{item.sizeCount} sizes</div>
        </div>

        {/* Card Content */}
        <div className="p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs text-graphite">{item.appLabel}</div>
              <h3 className="font-display text-xl font-bold text-navy mt-0.5">Double Coin {item.model}</h3>
            </div>
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs text-graphite hover:text-navy select-none pt-1">
              <input
                type="checkbox"
                checked={isCompared}
                onChange={() => onToggleCompare(item.id)}
                className="w-3.5 h-3.5 accent-navy cursor-pointer"
              />
              <span>Compare</span>
            </label>
          </div>

          <p className="text-xs text-graphite mt-2 line-clamp-2 leading-relaxed">{item.summary}</p>

          {/* Clean Sentence-Case Technical Spec Strip */}
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 pt-4 border-t border-palegray text-xs tabular-nums">
            <div>
              <dt className="text-graphite">Sample size</dt>
              <dd className="font-mono font-semibold text-navy mt-0.5">{item.size}</dd>
            </div>
            <div>
              <dt className="text-graphite">Supplier SKU</dt>
              <dd className="font-mono text-navy mt-0.5">{item.sku}</dd>
            </div>
            <div>
              <dt className="text-graphite">Load / speed</dt>
              <dd className="font-mono font-semibold text-navy mt-0.5">
                {item.loadIndex} {item.speedSymbol}
              </dd>
            </div>
            <div>
              <dt className="text-graphite">Load range</dt>
              <dd className="font-mono font-semibold text-navy mt-0.5">{item.loadRange}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="px-6 py-4 bg-palegray/20 border-t border-palegray flex items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenSpec(item.id)}
          className="flex-1 py-2.5 px-3 border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
        >
          View specs
        </button>
        <button
          type="button"
          onClick={() => onAddToBasket(item.id)}
          className="flex-1 py-2.5 px-3 bg-burnt hover:bg-burnt-hover text-white text-xs font-semibold transition-colors"
        >
          Add to quote
        </button>
      </div>
    </article>
  );
}
