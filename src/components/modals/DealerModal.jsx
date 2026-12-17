import ModalShell from './ModalShell.jsx';

const INPUT_CLASS = 'w-full border border-palegray px-3.5 py-2.5 text-sm focus:outline-none focus:border-navy';
const SELECT_CLASS = 'w-full border border-palegray px-3.5 py-2.5 text-sm bg-white focus:outline-none focus:border-navy';
const LABEL_CLASS = 'block text-xs font-semibold text-navy mb-1';

// MODAL 4: DEALER PARTNERSHIP APPLICATION
export default function DealerModal({ open, onClose, onSubmit }) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Trade & dealer partnership application"
      subtitle="Apply for recurring wholesale or fleet supply allocation."
      titleClassName="font-display text-lg font-bold text-navy"
      headerClassName="p-6 border-b border-palegray flex items-center justify-between"
      panelClassName="bg-white max-w-lg w-full border border-palegray"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit(e);
          e.target.reset();
        }}
        className="p-6 space-y-4"
      >
        <div>
          <label className={LABEL_CLASS}>Company legal name *</label>
          <input type="text" required className={INPUT_CLASS} />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={LABEL_CLASS}>Target market or territory *</label>
            <input type="text" required placeholder="West Africa / Chile" className={INPUT_CLASS} />
          </div>
          <div>
            <label className={LABEL_CLASS}>Estimated annual volume</label>
            <select className={SELECT_CLASS} defaultValue="1–5 containers / year">
              <option>1–5 containers / year</option>
              <option>6–20 containers / year</option>
              <option>20+ containers / year</option>
            </select>
          </div>
        </div>
        <div>
          <label className={LABEL_CLASS}>Primary contact email *</label>
          <input type="email" required className={INPUT_CLASS} />
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onClose} className="px-4 py-2.5 border border-palegray text-navy text-sm font-medium">
            Cancel
          </button>
          <button type="submit" className="px-5 py-2.5 bg-navy hover:bg-graphite text-white text-sm font-semibold">
            Submit application
          </button>
        </div>
      </form>
    </ModalShell>
  );
}
