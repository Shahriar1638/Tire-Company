import SmartImg from '../common/SmartImg.jsx';

// Cards mockup Variant 2: High-Density Spec Matrix
export default function CardSpecMatrix({ item, isCompared, onToggleCompare, onOpenSpec, onAddToBasket }) {
  const treadCls = item.treadDepth === 'Not provided' ? 'italic text-graphite/70' : 'text-navy';
  const rows = [
    { label: 'Application', value: item.appLabel, cls: 'font-semibold text-navy' },
    { label: 'Supplier SKU', value: item.sku, cls: 'font-mono text-navy' },
    { label: 'Load / Speed', value: `${item.loadIndex} ${item.speedSymbol}`, cls: 'font-mono font-semibold text-navy' },
    { label: 'Tread Depth', value: item.treadDepth, cls: `font-mono ${treadCls}` },
    { label: 'Measuring Rim', value: item.rim, cls: 'font-mono text-navy' },
  ];

  return (
    <article className={`border ${isCompared ? 'border-burnt' : 'border-navy/20'} hover:border-navy bg-white flex flex-col justify-between transition-colors`}>
      <div>
        <div className="relative h-48 w-full bg-navy overflow-hidden">
          <SmartImg
            src={item.image}
            fallback={`https://placehold.co/600x400/17283B/FFFFFF?text=${encodeURIComponent(item.model)}`}
            alt={`${item.model} commercial tire`}
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-24"
            style={{ background: 'linear-gradient(0deg, color-mix(in srgb, var(--color-primary) 94%, transparent) 0%, transparent 100%)' }}
          ></div>
          <div className="absolute top-3 right-3">
            <label className="inline-flex items-center gap-1.5 px-2 py-1 bg-white/95 text-navy text-[11px] font-semibold cursor-pointer">
              <input type="checkbox" checked={isCompared} onChange={() => onToggleCompare(item.id)} className="w-3.5 h-3.5 accent-navy cursor-pointer" />
              <span>Compare</span>
            </label>
          </div>
          <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
            <div>
              <div className="font-mono text-[11px] text-white/80">
                {item.category} / {item.sizeCount} sizes
              </div>
              <h3 className="font-display text-2xl font-bold leading-none mt-1">{item.model}</h3>
            </div>
            <span className="font-mono text-xs font-semibold bg-burnt px-2 py-0.5 tabular-nums">{item.size}</span>
          </div>
        </div>
        <table className="w-full text-left text-xs border-collapse tabular-nums">
          <tbody className="divide-y divide-palegray">
            {rows.map((r) => (
              <tr key={r.label}>
                <th className="px-4 py-2.5 font-medium text-graphite bg-palegray/25 w-2/5">{r.label}</th>
                <td className={`px-4 py-2.5 ${r.cls}`}>{r.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="grid grid-cols-2 border-t border-palegray">
        <button
          type="button"
          onClick={() => onOpenSpec(item.id)}
          className="py-3 text-xs font-semibold text-navy hover:bg-palegray/60 border-r border-palegray transition-colors"
        >
          View Details
        </button>
        <button type="button" onClick={() => onAddToBasket(item.id)} className="py-3 bg-burnt text-white text-xs font-semibold transition-colors">
          Add to Inquiry
        </button>
      </div>
    </article>
  );
}
