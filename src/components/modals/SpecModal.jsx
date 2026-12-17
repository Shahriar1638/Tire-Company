import { TIRE_MODELS } from '../../data/catalog.js';
import SmartImg from '../common/SmartImg.jsx';
import ModalShell from './ModalShell.jsx';

const ROW_DEFS = [
  { label: 'Supplier product code (SKU)', render: (i) => i.sku, mono: true },
  { label: 'Tire size designation', render: (i) => i.size, mono: true, strong: true },
  { label: 'Load range / ply rating', render: (i) => i.loadRange, mono: true },
  { label: 'Load index / speed symbol', render: (i) => `${i.loadIndex} / ${i.speedSymbol}`, mono: true },
  { label: 'Tread depth', render: (i) => i.treadDepth, mono: true },
  { label: 'Measuring rim', render: (i) => i.rim, mono: true },
  { label: 'Construction', render: (i) => i.construction, mono: false },
];

// MODAL 2: TECHNICAL VARIANT SPEC DETAIL
export default function SpecModal({ modelId, onClose, onAddToBasket }) {
  const item = TIRE_MODELS.find((m) => m.id === modelId);

  return (
    <ModalShell
      open={Boolean(item)}
      onClose={onClose}
      title={item ? `Double Coin ${item.model}` : 'Model Name'}
      headerMeta={
        <span id="spec-modal-cat" className="text-xs font-medium text-graphite">
          {item ? `${item.category}, ${item.appLabel}` : 'TBR'}
        </span>
      }
      titleClassName="font-display text-xl font-bold text-navy mt-0.5"
      panelClassName="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-palegray"
    >
      {item && (
        <div id="spec-modal-body" className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row gap-5 items-center bg-palegray/35 p-4 border border-palegray">
            <SmartImg src={item.image} alt={item.model} className="w-28 h-28 object-cover border border-palegray bg-white" />
            <div className="space-y-1.5 text-xs text-graphite">
              <p className="text-sm font-semibold text-navy">{item.summary}</p>
              <p>
                <strong className="text-navy">Availability:</strong> Subject to export territory and stock confirmation
              </p>
              <p>
                <strong className="text-navy">Source record:</strong> Published 2026 Manufacturer Specification Sheet
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-navy mb-2">Representative variant specifications</h4>
            <div className="overflow-x-auto border border-palegray">
              <table className="w-full text-left text-xs tabular-nums">
                <tbody className="divide-y divide-palegray">
                  {ROW_DEFS.map((row, idx) => (
                    <tr key={row.label} className={idx % 2 === 0 ? 'bg-palegray/25' : undefined}>
                      <th className="p-3 font-semibold text-navy w-1/2">{row.label}</th>
                      <td className={`p-3 ${row.mono ? 'font-mono' : ''} ${row.strong ? 'font-semibold' : ''}`}>{row.render(item)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-graphite mt-2">
              Unknown values are marked "Not provided". Confirm inflation pressure and operating fitment with qualified technical personnel.
            </p>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-palegray text-navy text-xs font-semibold">
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onAddToBasket(item.id);
                onClose();
              }}
              className="px-5 py-2.5 bg-burnt hover:bg-burnt-hover text-white text-xs font-semibold"
            >
              Add variant to inquiry basket
            </button>
          </div>
        </div>
      )}
    </ModalShell>
  );
}
