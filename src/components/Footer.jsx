const CATEGORY_LINKS = [
  { label: 'Truck & Bus Radial (TBR)', cat: 'TBR' },
  { label: 'Off-the-Road (OTR)', cat: 'OTR' },
  { label: 'Industrial & Port', cat: 'Industrial' },
  { label: 'All-Steel ST Radial', cat: 'ST' },
];

const LEGAL_LINKS = [
  { label: 'Privacy policy', toast: 'Privacy Policy: B2B data handling & consent notice.' },
  { label: 'Terms & conditions', toast: 'Terms of Trade: Quotations subject to written confirmation.' },
  { label: 'Cookie policy', toast: 'Cookie Policy: Consent-aware analytics preferences.' },
  { label: 'Brand disclosures', toast: 'Brand Disclosures: Independent seller statement.' },
];

// SECTION 5: FOOTER
export default function Footer({ onQuickFilterCategory, onResetFinder, onOpenDealer, onOpenBasket, showToast }) {
  return (
    <footer id="about-footer" className="bg-navy text-palegray border-t border-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Seller Identity & Mandatory Disclosure */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-graphite border border-white/15 flex items-center justify-center text-white font-display font-bold text-sm">AG</div>
              <div>
                <div className="text-white font-display font-bold text-base">Apex Global Commercial Tire LLC</div>
                <div className="text-xs text-palegray/70">Independent B2B Tire Trading Platform</div>
              </div>
            </div>

            <p className="text-xs text-palegray/80 leading-relaxed">
              1400 Harbor Industrial Pkwy, Suite 320, Houston, TX 77029, USA
              <br />
              <a href="mailto:quotes@apexglobaltire-staging.com" className="text-white underline">
                quotes@apexglobaltire-staging.com
              </a>{' '}
              |&nbsp; <span className="font-mono tabular-nums">+1 (800) 555-0199</span>
            </p>

            <div className="p-4 bg-graphite/75 border border-white/10 text-xs text-palegray/85 leading-relaxed">
              <strong className="text-white">Independent operator disclosure:</strong> This platform is independently operated by Apex Global Commercial Tire LLC. Double Coin&reg; is a registered trademark of Double Coin Tyre Group Ltd. We supply genuine branded commercial tires and are not the manufacturer or official corporate website unless expressly documented.
            </div>
          </div>

          {/* Col 2: Tire Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Tire categories</h3>
            <ul className="space-y-2 text-xs">
              {CATEGORY_LINKS.map((l) => (
                <li key={l.cat}>
                  <a href="#categories" onClick={() => onQuickFilterCategory(l.cat)} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#featured-models" onClick={onResetFinder} className="hover:text-white transition-colors">
                  Full tire catalogue
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Company & Supply */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Company &amp; supply</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about-footer" className="hover:text-white transition-colors">
                  About seller identity
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Global supply &amp; export process
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenDealer} className="hover:text-white transition-colors">
                  Dealer &amp; fleet partnerships
                </button>
              </li>
              <li>
                <a href="#resources" className="hover:text-white transition-colors">
                  Authorized data books
                </a>
              </li>
              <li>
                <button type="button" onClick={onOpenBasket} className="text-white font-semibold underline">
                  Request a quote (RFQ)
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Legal</h3>
            <ul className="space-y-2 text-xs">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <button type="button" onClick={() => showToast(l.toast)} className="hover:text-white transition-colors">
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-palegray/65">
          <p>&copy; 2026 Apex Global Commercial Tire LLC. Neutral staging prototype.</p>
          <p>Specifications shown are reference data; verify final fitment and availability before purchase.</p>
        </div>
      </div>
    </footer>
  );
}
