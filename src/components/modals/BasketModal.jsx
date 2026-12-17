import { useEffect, useState } from 'react';
import ModalShell from './ModalShell.jsx';

const INPUT_CLASS = 'w-full border border-palegray px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy';
const SELECT_CLASS = 'w-full border border-palegray px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-navy';
const LABEL_CLASS = 'block text-xs font-semibold text-navy mb-1';

// MODAL 3: INQUIRY BASKET & RFQ SUBMISSION
// rfqMode 'banner' (Mock 2): submit reveals an in-modal success banner and keeps the modal open.
// rfqMode 'toast'  (Mock 5/6): submit closes the modal and toasts an RFQ reference.
export default function BasketModal({ open, basket, onClose, onUpdateQty, onRemoveItem, onSubmit, rfqMode = 'toast' }) {
  const [showBanner, setShowBanner] = useState(false);

  // Mock 2 hides the success banner whenever the modal is (re)opened
  useEffect(() => {
    if (open) setShowBanner(false);
  }, [open]);
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Request for quotation (RFQ)"
      subtitle="No payment required. Pricing, MOQ, and freight are confirmed by our export desk."
      panelClassName="bg-white max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-palegray"
    >
      <div className="p-6 space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs font-semibold text-navy">Selected inquiry lines</h4>
            <span className="text-xs text-graphite">General inquiries without SKUs also supported</span>
          </div>
          <div id="basket-items-list" className="space-y-2.5">
            {basket.length === 0 ? (
              <div className="p-4 bg-palegray/35 border border-palegray text-xs text-graphite">
                Your inquiry basket is empty. Submit a general quotation request below or add models from the catalogue.
              </div>
            ) : (
              basket.map((item, idx) => (
                <div key={item.id} className="flex flex-wrap items-center justify-between gap-3 p-3.5 bg-palegray/35 border border-palegray">
                  <div>
                    <div className="text-sm font-bold text-navy">
                      Double Coin {item.model} <span className="font-mono text-xs font-semibold ml-1">{item.size}</span>
                    </div>
                    <div className="text-xs font-mono text-graphite">SKU {item.sku}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <label className="text-xs font-medium text-graphite">Qty</label>
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) => onUpdateQty(idx, e.target.value)}
                      className="w-20 border border-palegray bg-white px-2.5 py-1 text-xs font-mono font-semibold text-navy text-center"
                    />
                    <button type="button" onClick={() => onRemoveItem(idx)} className="px-2 py-1 text-xs font-semibold text-navy hover:underline">
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <form
          id="rfq-form"
          onSubmit={(e) => {
            e.preventDefault();
            if (rfqMode === 'banner') {
              setShowBanner(true);
            } else {
              onSubmit(e);
            }
            e.target.reset();
          }}
          className="space-y-4 border-t border-palegray pt-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Full name *</label>
              <input type="text" required placeholder="Marcus Vance" className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Company name *</label>
              <input type="text" required placeholder="TransGlobal Logistics Ltd." className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Business type *</label>
              <select required className={SELECT_CLASS} defaultValue="Importer / Distributor">
                <option value="Importer / Distributor">Importer / Distributor</option>
                <option value="Wholesaler / Dealer">Wholesaler / Dealer</option>
                <option value="Commercial Fleet">Commercial Fleet Operator</option>
                <option value="Construction / Mining">Construction / Mining Buyer</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Destination country or port *</label>
              <input type="text" required placeholder="Rotterdam, Netherlands" className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Business email *</label>
              <input type="email" required placeholder="buyer@company.com" className={INPUT_CLASS} />
            </div>
            <div>
              <label className={LABEL_CLASS}>Telephone or WhatsApp *</label>
              <input type="tel" required placeholder="+1 555 234 5678" className={INPUT_CLASS} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={LABEL_CLASS}>Preferred Incoterm</label>
              <select className={SELECT_CLASS} defaultValue="FOB">
                <option value="FOB">FOB (Free On Board)</option>
                <option value="CIF">CIF (Cost, Insurance &amp; Freight)</option>
                <option value="EXW">EXW (Ex Works)</option>
                <option value="To be advised">To be advised by sales</option>
              </select>
            </div>
            <div>
              <label className={LABEL_CLASS}>Preferred currency</label>
              <select className={SELECT_CLASS} defaultValue="USD">
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (&euro;)</option>
              </select>
            </div>
          </div>

          <div>
            <label className={LABEL_CLASS}>Container or fitment notes</label>
            <textarea
              rows="2"
              placeholder="Target delivery window, 20ft/40ft HC container mix, or unlisted SKUs"
              className={INPUT_CLASS}
            ></textarea>
          </div>

          {rfqMode === 'banner' && showBanner && (
            <div id="rfq-success-banner" className="p-3 bg-palegray/35 text-navy text-sm border border-navy/25">
              Inquiry logged. Our export sales desk will issue your Proforma Invoice within 48 hours.
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2.5 border border-palegray text-navy text-sm font-medium hover:bg-palegray/50">
              Cancel
            </button>
            <button type="submit" className="px-6 py-2.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors">
              Submit quotation request
            </button>
          </div>
        </form>
      </div>
    </ModalShell>
  );
}
