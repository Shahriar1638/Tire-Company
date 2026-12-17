// Toast Notification Container
export default function Toasts({ toasts }) {
  return (
    <div id="toast-container" className="fixed bottom-20 right-5 z-50 flex flex-col gap-2 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto bg-navy text-white border border-white/15 px-4 py-3 text-xs font-medium flex items-center gap-2.5 max-w-sm transition-opacity${toast.fading ? ' opacity-0' : ''}`}
        >
          <span className="w-2 h-2 bg-burnt shrink-0"></span>
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}
