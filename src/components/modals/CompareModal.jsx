import { TIRE_MODELS } from '../../data/catalog.js';
import ModalShell from './ModalShell.jsx';

const ROWS = [
  { label: 'Category', key: 'category' },
  { label: 'Application', key: 'appLabel' },
  { label: 'Supplier SKU', key: 'sku', mono: true },
  { label: 'Sample size', key: 'size', mono: true },
  { label: 'Load range / ply', key: 'loadRange', mono: true },
  { label: 'Load index', key: 'loadIndex', mono: true },
  { label: 'Speed symbol', key: 'speedSymbol', mono: true },
  { label: 'Tread depth', key: 'treadDepth', mono: true },
  { label: 'Measuring rim', key: 'rim', mono: true },
  { label: 'Construction', key: 'construction' },
];

// MODAL 1: SIDE-BY-SIDE COMPARISON
export default function CompareModal({ open, compareIds, onClose, onAddToBasket }) {
  const selected = compareIds.map((id) => TIRE_MODELS.find((m) => m.id === id)).filter(Boolean);

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Side-by-side specification comparison"
      subtitle="Aligned verified fields with units. Missing source values are shown explicitly."
      panelClassName="bg-white max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-palegray"
    >
      <div id="compare-modal-body" className="p-6 overflow-x-auto">
        <table className="w-full text-left text-xs border border-palegray">
          <thead>
            <tr className="bg-palegray/50 border-b border-palegray">
              <th className="p-3.5 text-navy font-semibold w-44">Specification</th>
              {selected.map((m) => (
                <th key={m.id} className="p-3.5 border-l border-palegray">
                  <div className="text-sm font-bold text-navy">Double Coin {m.model}</div>
                  <button
                    type="button"
                    onClick={() => onAddToBasket(m.id)}
                    className="mt-2 px-3 py-1.5 bg-burnt hover:bg-burnt-hover text-white text-xs font-semibold"
                  >
                    Add to quote
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-palegray">
            {ROWS.map((r) => (
              <tr key={r.key}>
                <th className="p-3 font-semibold text-navy bg-palegray/20">{r.label}</th>
                {selected.map((m) => (
                  <td
                    key={m.id}
                    className={`p-3 border-l border-palegray ${r.mono ? 'font-mono tabular-nums' : ''} ${m[r.key] === 'Not provided' ? 'text-graphite/70 italic' : 'text-navy'}`}
                  >
                    {m[r.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="text-xs text-graphite mt-3">
          Values not present in source documentation are explicitly labeled "Not provided". No automatic suitability ranking is applied.
        </p>
      </div>
    </ModalShell>
  );
}
