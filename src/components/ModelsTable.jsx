// Compact B2B Technical Matrix (View B in mock 5's renderModels).
export default function ModelsTable({ list, compareIds, onToggleCompare, onOpenSpec, onAddToBasket }) {
  return (
    <table className="w-full text-left text-xs border-collapse">
      <thead>
        <tr className="bg-palegray/50 border-b border-palegray text-navy">
          <th className="p-3.5 font-semibold">Compare</th>
          <th className="p-3.5 font-semibold">Model</th>
          <th className="p-3.5 font-semibold">Family</th>
          <th className="p-3.5 font-semibold">Sample size</th>
          <th className="p-3.5 font-semibold">Supplier SKU</th>
          <th className="p-3.5 font-semibold">Load / speed</th>
          <th className="p-3.5 font-semibold">Load range</th>
          <th className="p-3.5 font-semibold">Tread depth</th>
          <th className="p-3.5 font-semibold text-right">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-palegray">
        {list.map((item) => (
          <tr key={item.id} className="hover:bg-palegray/20 transition-colors">
            <td className="p-3.5">
              <input
                type="checkbox"
                checked={compareIds.includes(item.id)}
                onChange={() => onToggleCompare(item.id)}
                className="w-4 h-4 accent-navy cursor-pointer"
                aria-label={`Compare ${item.model}`}
              />
            </td>
            <td className="p-3.5">
              <div className="font-bold text-navy">Double Coin {item.model}</div>
              <div className="text-graphite">{item.appLabel}</div>
            </td>
            <td className="p-3.5 font-mono text-navy">{item.category}</td>
            <td className="p-3.5 font-mono font-semibold text-navy tabular-nums">{item.size}</td>
            <td className="p-3.5 font-mono text-graphite tabular-nums">{item.sku}</td>
            <td className="p-3.5 font-mono text-navy tabular-nums">
              {item.loadIndex} {item.speedSymbol}
            </td>
            <td className="p-3.5 font-mono text-navy">{item.loadRange}</td>
            <td className={`p-3.5 font-mono ${item.treadDepth === 'Not provided' ? 'italic text-graphite/70' : 'text-navy'}`}>{item.treadDepth}</td>
            <td className="p-3.5 text-right whitespace-nowrap space-x-2">
              <button
                type="button"
                onClick={() => onOpenSpec(item.id)}
                className="px-3 py-1.5 border border-navy text-navy hover:bg-navy hover:text-white font-semibold transition-colors"
              >
                Specs
              </button>
              <button
                type="button"
                onClick={() => onAddToBasket(item.id)}
                className="px-3 py-1.5 bg-burnt hover:bg-burnt-hover text-white font-semibold transition-colors"
              >
                Add to quote
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
