const STEPS = [
  {
    step: 'Step 1',
    title: 'Select models & SKUs',
    desc: 'Review verified dimensions, load ranges, and rim data, then add target quantities to your inquiry basket.',
    accent: true,
  },
  {
    step: 'Step 2',
    title: 'Submit trade RFQ',
    desc: 'Provide destination port, preferred Incoterms, and company details to receive a traceable RFQ reference.',
    accent: false,
  },
  {
    step: 'Step 3',
    title: 'Sales & stock review',
    desc: 'An export specialist verifies market eligibility, container loadability, availability, and formal pricing.',
    accent: false,
  },
  {
    step: 'Step 4',
    title: 'Proforma & dispatch',
    desc: 'Approve your written quotation, finalize export documentation, and schedule containerized shipment.',
    accent: false,
  },
];

const TRADE_FACTS = [
  { label: 'Supported trade terms', value: 'FOB, CIF, and EXW quotations' },
  { label: 'Fulfillment formats', value: 'Mixed-SKU 20ft GP & 40ft HC containers' },
  { label: 'Compliance & territory', value: 'Verified per destination market regulations' },
];

// SECTION 4A: EXPORT PROCUREMENT TRACK & CONTAINER READINESS
export default function ExportWorkflow() {
  return (
    <section id="workflow" className="py-16 lg:py-24 bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">How wholesale quotation and export supply works</h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm text-palegray/85 leading-relaxed">
              We operate an inquiry-first B2B desk with no consumer checkout. Pricing, minimum order quantities, territory eligibility, and freight schedules are confirmed in writing before order acceptance.
            </p>
          </div>
        </div>

        {/* Connected 4-Stage Horizontal Track */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {STEPS.map((s) => (
            <div key={s.step} className={`border-t-2 pt-5 ${s.accent ? 'border-burnt' : 'border-white/25'}`}>
              <div className="font-mono text-xs text-palegray/70 mb-2">{s.step}</div>
              <h3 className="font-display text-lg font-bold text-white">{s.title}</h3>
              <p className="text-xs text-palegray/80 mt-2 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Factual Export Trade Reference Strip */}
        <div className="mt-12 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs">
          {TRADE_FACTS.map((f) => (
            <div key={f.label}>
              <div className="text-palegray/65">{f.label}</div>
              <div className="text-sm font-semibold text-white mt-1">{f.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
