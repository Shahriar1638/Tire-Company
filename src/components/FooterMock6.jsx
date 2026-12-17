const NAV_LINKS = [
  { label: 'TBR Tires', cat: 'TBR' },
  { label: 'OTR Tires', cat: 'OTR' },
  { label: 'Industrial Tires', cat: 'Industrial' },
  { label: 'ST Radial Tires', cat: 'ST' },
];

const RESOURCE_LINKS = ['Product Catalogues', 'Technical Data Sheets', 'Fitment References', 'Warranty Guidance'];

const LEGAL_LINKS = [
  { label: 'Privacy Policy', toast: 'Privacy Policy: B2B data handling notice.' },
  { label: 'Terms & Conditions', toast: 'Terms & Conditions: All RFQs subject to written confirmation.' },
  { label: 'Cookie Policy', toast: 'Cookie Policy: Consent-aware preferences.' },
  { label: 'Brand Disclosures', toast: 'Brand Disclosures: Independent operator statement.' },
];

// Mock 6 Section 12 alternative: FOOTER (nav/categories, resources, contact & trade-desk hours)
// Token mapping from Mock 6: primary -> navy, secondary -> graphite. Keeps Mock 5's #about-footer anchor.
export default function FooterMock6({ onQuickFilterCategory, showToast }) {
  return (
    <footer id="about-footer" className="bg-navy text-white/85 border-t border-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1: Seller Identity & Business Information */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-graphite border border-white/15 flex items-center justify-center text-white font-display font-bold text-sm">AG</div>
              <div>
                <div className="font-display font-bold text-white text-base">APEX GLOBAL COMMERCIAL TIRE LLC</div>
                <div className="text-xs text-white/70">Independent B2B Tire Distributor</div>
              </div>
            </div>
            <p className="text-xs text-white/80 leading-relaxed">
              1400 Harbor Industrial Pkwy, Suite 320
              <br />
              Houston, TX 77029, United States
            </p>
          </div>

          {/* Col 2: Quick Navigation & Tire Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigation &amp; Categories</h3>
            <ul className="space-y-2 text-xs">
              {NAV_LINKS.map((l) => (
                <li key={l.cat}>
                  <a href="#categories" onClick={() => onQuickFilterCategory(l.cat)} className="hover:text-white transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#sectors" className="hover:text-white transition-colors">
                  Applications
                </a>
              </li>
              <li>
                <a href="#workflow" className="hover:text-white transition-colors">
                  Global Supply
                </a>
              </li>
              <li>
                <a href="#about-footer" className="hover:text-white transition-colors">
                  Company
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-semibold text-white">Resources</h3>
            <ul className="space-y-2 text-xs">
              {RESOURCE_LINKS.map((label) => (
                <li key={label}>
                  <a href="#resources" className="hover:text-white transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Information & Direct Trade Desk Hours */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Contact &amp; Trade Desk</h3>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="mailto:sales@apexglobaltires.example" className="text-white hover:underline">
                  sales@apexglobaltires.example
                </a>
              </li>
              <li className="font-mono text-white tabular-nums">+1 (800) 555-0199 (Phone / WhatsApp)</li>
              <li className="text-white/75 pt-1">Monday–Friday: 08:00–18:00 CST</li>
              <li className="text-white/75">Export desk response within 1 business day</li>
            </ul>
          </div>
        </div>

        {/* Highlighted Independent Operator Disclosure */}
        <div className="mt-12 p-4 bg-graphite border border-white/15 text-xs text-white/85 leading-relaxed">
          <strong className="text-white">Independent Operator Disclosure:</strong> This website is operated independently by APEX GLOBAL COMMERCIAL TIRE LLC and is not Double Coin Tyre Group Ltd. or CMA, LLC. All product names, trademarks, and registered brands belong to their respective owners and are used solely to identify genuine commercial tires for wholesale inquiry purposes.
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-8 pt-6 border-t border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/70">
          <p>&copy; 2026 APEX GLOBAL COMMERCIAL TIRE LLC. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            {LEGAL_LINKS.map((l) => (
              <button key={l.label} type="button" onClick={() => showToast(l.toast)} className="hover:text-white transition-colors">
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
