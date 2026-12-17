// Mock 1: Top Utility / Independent Operator Notice Bar (above the header)
export default function UtilityBar() {
  return (
    <div className="bg-navy text-palegray text-xs border-b border-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="inline-block w-2 h-2 bg-burnt shrink-0"></span>
          <span>Independent B2B Tire Distributor &amp; Export Desk &bull; Genuine Double Coin&reg; Commercial Tires</span>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <a href="mailto:quotes@apexglobaltire-staging.com" className="hover:text-white transition-colors">
            quotes@apexglobaltire-staging.com
          </a>
          <span className="text-graphite">|</span>
          <a href="tel:+18005550199" className="hover:text-white transition-colors tabular-nums">
            +1 (800) 555-0199
          </a>
        </div>
      </div>
    </div>
  );
}
