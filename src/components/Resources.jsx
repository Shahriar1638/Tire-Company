const DOCUMENTS = [
  {
    title: '2026 Truck & Bus Radial (TBR) Data Book',
    desc: 'Steer, drive, trailer, and all-position dimensions, measuring rims, and load/speed ratings',
    toast: 'Reference prepared: 2026 TBR Data Book.',
  },
  {
    title: '2026 OTR & Industrial Specification Guide',
    desc: 'TRA service classifications (E3/L3, E4, L5), permitted speeds, and equipment fitments',
    toast: 'Reference prepared: 2026 OTR Specification Guide.',
  },
  {
    title: 'All-Steel ST Radial Brochure & Warranty Notice',
    desc: 'Specialty trailer load ranges and territory-specific manufacturer warranty guidance',
    toast: 'Reference prepared: All-Steel ST Radial Brochure.',
  },
];

const PARTNER_POINTS = [
  'Dedicated export account manager and container load planning',
  'Territory-verified Double Coin product allocation',
  'Consolidated multi-SKU TBR, OTR, and ST shipments',
];

// SECTION 4B: TECHNICAL DATA BOOKS & TRADE PARTNERSHIPS
export default function Resources({ showToast, onOpenDealer }) {
  return (
    <section id="resources" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left 7 Columns: Document Register */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold text-navy tracking-tight">Authorized data books &amp; fitment guides</h2>
            <p className="text-sm text-graphite mt-2 mb-6 leading-relaxed">
              Published manufacturer reference documentation. Always verify actual operating inflation pressures and load limits with qualified technical personnel.
            </p>

            <div className="border-t border-palegray divide-y divide-palegray">
              {DOCUMENTS.map((doc) => (
                <div key={doc.title} className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-base font-bold text-navy">{doc.title}</div>
                    <div className="text-xs text-graphite mt-1">{doc.desc}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => showToast(doc.toast)}
                    className="shrink-0 px-4 py-2 border border-navy text-navy hover:bg-navy hover:text-white text-xs font-semibold transition-colors"
                  >
                    Open reference
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Dealer, Wholesale & Fleet Trade Account Panel */}
          <div className="lg:col-span-5 bg-palegray/45 border border-palegray p-8 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-navy leading-snug">Dealer, wholesale &amp; fleet partnerships</h2>
              <p className="text-sm text-graphite mt-3 leading-relaxed">
                For regional tire importers, multi-branch wholesalers, mining contractors, and fleet operators sourcing recurring container volumes.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-navy border-t border-palegray pt-6">
                {PARTNER_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 bg-burnt mt-2 shrink-0"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-palegray">
              <button
                type="button"
                onClick={onOpenDealer}
                className="w-full py-3 px-5 bg-navy hover:bg-graphite text-white font-semibold text-sm transition-colors"
              >
                Apply for a trade account
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
