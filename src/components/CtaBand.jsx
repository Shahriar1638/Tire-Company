// SECTION 4C: CALM EXPORT DESK CTA BAND (LIGHT TRANSITION INTO DARK FOOTER)
export default function CtaBand({ onOpenBasket }) {
  return (
    <section id="trust-cta" className="py-16 bg-palegray/45 border-t border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-palegray p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy tracking-tight">Ready to source your next commercial tire order</h2>
            <p className="text-sm text-graphite mt-2 max-w-xl leading-relaxed">
              Submit your inquiry basket or request a mixed-container quotation. Our export desk confirms territory availability, formal pricing, and lead times in writing.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center justify-end gap-3">
            <button
              type="button"
              onClick={onOpenBasket}
              className="px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors text-center"
            >
              Request a quote
            </button>
            <a
              href="tel:+18005550199"
              className="px-5 py-3.5 border border-navy text-navy hover:bg-navy hover:text-white font-mono text-xs font-semibold transition-colors text-center tabular-nums"
            >
              +1 (800) 555-0199
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
