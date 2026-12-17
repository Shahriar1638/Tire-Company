import SmartImg from '../common/SmartImg.jsx';

// Cards mockup Variant 3: Horizontal Split Row (rendered in a 2-column grid)
export default function CardHorizontal({ item, isCompared, onToggleCompare, onOpenSpec, onAddToBasket }) {
  const treadCls = item.treadDepth === 'Not provided' ? 'italic text-graphite/70' : 'text-navy';

  return (
    <article className={`border ${isCompared ? 'border-burnt' : 'border-palegray'} hover:border-navy bg-white grid grid-cols-1 sm:grid-cols-12 transition-colors`}>
      <div className="sm:col-span-5 relative min-h-52 sm:min-h-full bg-palegray border-b sm:border-b-0 sm:border-r border-palegray overflow-hidden">
        <SmartImg
          src={item.image}
          fallback={`https://placehold.co/500x500/E8EDF1/17283B?text=${encodeURIComponent(item.model)}`}
          alt={`${item.model} commercial tire`}
          className="w-full h-full object-cover object-center"
        />
        <span className="absolute top-3 left-3 px-2 py-0.5 bg-navy text-white font-mono text-[11px] font-semibold">{item.category}</span>
        <span className="absolute bottom-3 left-3 px-2 py-0.5 bg-white text-navy text-[11px] font-medium tabular-nums">{item.sizeCount} sizes</span>
      </div>
      <div className="sm:col-span-7 p-5 flex flex-col justify-between gap-4">
        <div>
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
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <span className="px-2 py-1 bg-palegray/70 font-mono text-xs font-semibold text-navy tabular-nums">{item.size}</span>
            <span className="px-2 py-1 border border-palegray font-mono text-[11px] text-graphite tabular-nums">SKU {item.sku}</span>
          </div>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 pt-3 border-t border-palegray text-xs tabular-nums">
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
        <div className="flex items-center gap-2 pt-2">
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
      </div>
    </article>
  );
}
