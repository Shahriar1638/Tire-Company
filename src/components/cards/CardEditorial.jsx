import SmartImg from '../common/SmartImg.jsx';

// Cards mockup Variant 1: Editorial Spec Card
export default function CardEditorial({ item, isCompared, onToggleCompare, onOpenSpec, onAddToBasket }) {
  const treadCls = item.treadDepth === 'Not provided' ? 'italic text-graphite/70' : 'text-navy';

  return (
    <article className={`border ${isCompared ? 'border-burnt' : 'border-palegray'} hover:border-navy bg-white flex flex-col justify-between transition-colors`}>
      <div>
        <div className="relative h-56 w-full bg-palegray border-b border-palegray overflow-hidden">
          <SmartImg
            src={item.image}
            fallback={`https://placehold.co/600x450/E8EDF1/17283B?text=${encodeURIComponent(item.model)}`}
            alt={`${item.model} commercial tire`}
            className="w-full h-full object-cover object-center"
          />
          <span className="absolute top-3 left-3 px-2 py-0.5 bg-navy text-white font-mono text-xs font-semibold">{item.category}</span>
          <span className="absolute top-3 right-3 px-2 py-0.5 bg-white text-navy text-xs font-medium tabular-nums">{item.sizeCount} sizes</span>
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs text-graphite">{item.appLabel}</div>
              <h3 className="font-display text-2xl font-bold text-navy mt-0.5">{item.model}</h3>
            </div>
            <label className="inline-flex items-center gap-1.5 text-xs text-graphite cursor-pointer pt-1">
              <input type="checkbox" checked={isCompared} onChange={() => onToggleCompare(item.id)} className="w-3.5 h-3.5 accent-navy cursor-pointer" />
              <span>Compare</span>
            </label>
          </div>
          <p className="text-xs text-graphite mt-2 leading-relaxed">{item.summary}</p>
          <dl className="mt-4 pt-4 border-t border-palegray grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs tabular-nums">
            <div>
              <dt className="text-graphite">Size</dt>
              <dd className="font-mono font-semibold text-navy mt-0.5">{item.size}</dd>
            </div>
            <div>
              <dt className="text-graphite">SKU</dt>
              <dd className="font-mono text-navy mt-0.5">{item.sku}</dd>
            </div>
            <div>
              <dt className="text-graphite">Load / Speed</dt>
              <dd className="font-mono font-semibold text-navy mt-0.5">
                {item.loadIndex} {item.speedSymbol}
              </dd>
            </div>
            <div>
              <dt className="text-graphite">Tread Depth</dt>
              <dd className={`font-mono mt-0.5 ${treadCls}`}>{item.treadDepth}</dd>
            </div>
          </dl>
        </div>
      </div>
      <div className="px-6 py-4 bg-palegray/25 border-t border-palegray flex items-center gap-3">
        <button
          type="button"
          onClick={() => onOpenSpec(item.id)}
          className="flex-1 py-2.5 border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
        >
          View Details
        </button>
        <button type="button" onClick={() => onAddToBasket(item.id)} className="flex-1 py-2.5 bg-burnt text-white text-xs font-semibold transition-colors">
          Add to Inquiry
        </button>
      </div>
    </article>
  );
}
