import SmartImg from '../common/SmartImg.jsx';

// Cards mockup Variant 4: Blueprint Hairline Sheet
export default function CardBlueprint({ item, isCompared, onToggleCompare, onOpenSpec, onAddToBasket }) {
  const treadCls = item.treadDepth === 'Not provided' ? 'italic text-graphite/70' : 'text-navy';
  const rows = [
    { label: 'Sample Size', value: item.size, cls: 'font-mono text-sm font-bold text-navy' },
    {
      label: 'Load Range / Index',
      value: item.loadRange === 'Not provided' ? item.loadIndex : `${item.loadRange} · ${item.loadIndex}`,
      cls: 'font-mono font-semibold text-navy',
    },
    {
      label: 'Tread / Rim',
      value: `${item.treadDepth === 'Not provided' ? 'N/P' : item.treadDepth} · ${item.rim}`,
      cls: `font-mono ${treadCls}`,
    },
    { label: 'Available Sizes', value: `${item.sizeCount} sizes`, cls: 'font-mono font-semibold text-navy' },
  ];

  return (
    <article className={`border ${isCompared ? 'border-burnt' : 'border-navy/25'} bg-white flex flex-col justify-between transition-colors`}>
      <div>
        <div className="bg-navy text-white px-5 py-3.5 flex items-center justify-between gap-3">
          <div>
            <div className="font-mono text-[11px] text-white/75">
              {item.category} · {item.appLabel}
            </div>
            <h3 className="font-display text-xl font-bold leading-tight mt-0.5">{item.model}</h3>
          </div>
          <label className="inline-flex items-center gap-1.5 text-[11px] text-white/85 cursor-pointer shrink-0">
            <input type="checkbox" checked={isCompared} onChange={() => onToggleCompare(item.id)} className="w-3.5 h-3.5 accent-burnt cursor-pointer" />
            <span>Compare</span>
          </label>
        </div>
        <div className="p-4 bg-palegray/50 border-b border-palegray">
          <div className="h-44 w-full bg-white border border-palegray overflow-hidden">
            <SmartImg
              src={item.image}
              fallback={`https://placehold.co/600x400/E8EDF1/17283B?text=${encodeURIComponent(item.model)}`}
              alt={`${item.model} commercial tire`}
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
        <div className="p-5 space-y-3 text-xs tabular-nums">
          {rows.map((r, i) => (
            <div key={r.label} className={`flex items-center justify-between ${i < rows.length - 1 ? 'pb-2.5 border-b border-palegray' : ''}`}>
              <span className="text-graphite">{r.label}</span>
              <span className={r.cls}>{r.value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="p-4 bg-palegray/35 border-t border-palegray border-l-4 border-l-burnt flex flex-col gap-2">
        <button type="button" onClick={() => onAddToBasket(item.id)} className="w-full py-2.5 bg-burnt text-white text-xs font-semibold transition-colors">
          Add to Inquiry
        </button>
        <button
          type="button"
          onClick={() => onOpenSpec(item.id)}
          className="w-full py-2 border border-navy/40 text-navy hover:border-navy hover:bg-white text-xs font-semibold transition-colors"
        >
          View Full Specifications
        </button>
      </div>
    </article>
  );
}
