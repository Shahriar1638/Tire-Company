const ROWS = [
  {
    title: 'Export & Shipping Terms',
    body: (
      <>
        Standard B2B trade quotations prepared under <span className="font-mono text-navy">FOB</span>, <span className="font-mono text-navy">CIF</span>, and{' '}
        <span className="font-mono text-navy">EXW</span> terms. Freight estimates and port schedules are confirmed in writing upon qualification.
      </>
    ),
  },
  {
    title: 'Container Loading',
    body: (
      <>
        Consolidated <span className="font-mono text-navy">20ft GP</span> and <span className="font-mono text-navy">40ft HC</span> container loading plans supporting mixed-SKU TBR, OTR,
        and All-Steel ST Radial orders where permitted.
      </>
    ),
  },
  {
    title: 'Supported Territories',
    body: <>North America, Europe, Middle East, Southeast Asia, and Africa — subject to supplier approval and local regulatory compliance.</>,
  },
  {
    title: 'Wholesale Supply Inquiries',
    body: <>No automated checkout or speculative public pricing. Submit target quantities and destination port details for a formal proforma quotation.</>,
  },
];

// Mock 6 Section 7: GLOBAL SUPPLY & SOURCING (missing from Mock 5 build)
export default function GlobalSupply({ onOpenBasket }) {
  return (
    <section id="global-supply" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Global Supply &amp; Sourcing</h2>
            <p className="text-sm sm:text-base text-graphite mt-3 leading-relaxed">
              Every export inquiry is checked against destination-market product eligibility, container loadability, and current supplier lead times prior to written quotation.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenBasket}
                className="px-6 py-3 bg-navy hover:bg-graphite text-white text-sm font-semibold transition-colors"
              >
                Global Supply
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 border border-palegray divide-y divide-palegray bg-white">
            {ROWS.map((row) => (
              <div key={row.title} className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="font-semibold text-sm text-navy">{row.title}</div>
                <div className="sm:col-span-2 text-xs text-graphite leading-relaxed">{row.body}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
