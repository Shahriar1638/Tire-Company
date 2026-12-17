// Shared modal chrome (overlay + header) matching mockup 5's modal markup.
export default function ModalShell({ open, onClose, title, subtitle, headerMeta, children, panelClassName, headerClassName, titleClassName }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-navy/80 flex items-center justify-center p-4">
      <div className={panelClassName}>
        <div className={headerClassName || 'p-6 border-b border-palegray flex items-center justify-between sticky top-0 bg-white z-10'}>
          <div>
            {headerMeta}
            <h3 className={titleClassName || 'font-display text-xl font-bold text-navy'}>{title}</h3>
            <p className="text-xs text-graphite mt-0.5">{subtitle}</p>
          </div>
          <button type="button" onClick={onClose} className="p-2 hover:bg-palegray text-navy font-bold">
            &times;
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
