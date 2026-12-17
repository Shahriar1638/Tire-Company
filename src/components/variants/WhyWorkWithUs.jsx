const CARDS = [
  {
    title: 'Verified Product Sourcing',
    desc: 'Specifications are tied to published manufacturer data sheets and SKU records, with missing fields clearly labeled rather than estimated.',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'International Supply Capabilities',
    desc: 'Export quotation workflows supporting destination port verification, regulatory checks, and standard container shipping terms.',
    icon: 'M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064',
  },
  {
    title: 'Dedicated B2B Sales Support',
    desc: 'Direct assignment of an export desk specialist to review quantities, destination eligibility, lead times, and documentation requests.',
    icon: 'M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z',
  },
  {
    title: 'Flexible Wholesale Inquiries',
    desc: 'Submit single-SKU inquiries, mixed-container requests, or general commercial RFQs with no payment required upfront.',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
  },
];

// Mock 6 Section 8: WHY WORK WITH US (missing from Mock 5 build)
export default function WhyWorkWithUs() {
  return (
    <section id="why-us" className="py-16 lg:py-24 bg-palegray/45 border-y border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Why Work With Us</h2>
          <p className="text-sm sm:text-base text-graphite mt-2 leading-relaxed">
            Built for transparent international trade. Every quotation reflects verified documentation, actual market eligibility, and direct sales accountability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-palegray divide-y md:divide-y-0 md:divide-x divide-palegray bg-white">
          {CARDS.map((card) => (
            <div key={card.title} className="p-6 sm:p-7">
              <div className="w-8 h-8 border border-navy text-navy flex items-center justify-center mb-5">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d={card.icon} />
                </svg>
              </div>
              <h3 className="font-display text-lg font-bold text-navy">{card.title}</h3>
              <p className="text-xs text-graphite mt-2 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
