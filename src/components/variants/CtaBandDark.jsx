// Adapted from code.html "Sales Contact + RFQ CTA Band (Deep Navy #17283B)":
// light-secondary is exactly our navy token; placeholder [EMAIL]/[PHONE] replaced
// with the real desk contacts used across the site.
export default function CtaBandDark({ onOpenBasket }) {
  return (
    <section id="trust-cta" className="py-16 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
        <div className="flex flex-col gap-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Ready to source commercial tires for your fleet or territory?
          </h2>
          <p className="text-sm sm:text-base text-palegray/85 leading-relaxed max-w-2xl">
            Contact our export sales desk at{' '}
            <a href="mailto:quotes@apexglobaltire-staging.com" className="font-mono text-white hover:underline">
              quotes@apexglobaltire-staging.com
            </a>{' '}
            or <span className="font-mono text-white">+1 (800) 555-0199</span>, or submit a structured RFQ online.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenBasket}
          className="inline-flex items-center justify-center px-6 py-3 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors shrink-0"
        >
          Request a Quote
        </button>
      </div>
    </section>
  );
}
