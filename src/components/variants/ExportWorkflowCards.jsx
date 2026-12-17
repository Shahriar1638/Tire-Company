const STEPS = [
  { step: 'STEP 1', title: 'Select products', desc: 'Add models, sizes, and estimated quantities to your inquiry basket.' },
  { step: 'STEP 2', title: 'Submit inquiry', desc: 'Provide company details, destination port, and preferred incoterms.' },
  { step: 'STEP 3', title: 'Receive RFQ ID', desc: 'Receive an immediate reference ID and email acknowledgement.' },
  { step: 'STEP 4', title: 'Sales review', desc: 'Sales confirms sourcing, market eligibility, and freight logistics.' },
  { step: 'STEP 5', title: 'Receive quotation', desc: 'Formal commercial quotation issued, subject to acceptance.' },
];

// Adapted from code.html "How It Works (5 Steps)": light cards, sharp corners,
// our tokens (surface -> white/palegray, outline-variant -> palegray).
export default function ExportWorkflowCards() {
  return (
    <section id="global-supply" className="py-16 lg:py-24 bg-palegray/45 border-y border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">How Inquiry-First Sourcing Works</h2>
          <p className="text-sm sm:text-base text-graphite max-w-2xl leading-relaxed">
            Every order begins with a technical inquiry so our sales team can verify territory availability, MOQ, and freight terms.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {STEPS.map((s) => (
            <div key={s.step} className="p-6 border border-palegray bg-white flex flex-col gap-2">
              <span className="font-mono text-xs text-graphite">{s.step}</span>
              <h3 className="font-display text-base font-bold text-navy">{s.title}</h3>
              <p className="text-sm text-graphite leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
