import { useState } from 'react';
import { ChevronDownIcon, ClipboardListIcon, MenuIcon } from './common/icons.jsx';

const TIRE_DROPDOWN = [
  { cat: 'TBR', title: 'Truck & Bus Radial (TBR)', desc: 'Steer, drive, trailer, and all-position' },
  { cat: 'OTR', title: 'Off-the-Road (OTR)', desc: 'Earthmoving, loaders, graders, and mining' },
  { cat: 'Industrial', title: 'Industrial', desc: 'Port terminals and material handling' },
  { cat: 'ST', title: 'All-Steel ST Radial', desc: 'Specialty heavy commercial trailers' },
];

const APPLICATION_DROPDOWN = ['Long haul', 'Regional', 'Mixed service', 'Construction', 'Mining & port'];

// SECTION 1: TWO-ROW STICKY HEADER
export default function Header({ basketCount, onOpenBasket, onQuickFilterCategory, onSelectSector }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleMobileMenu = () => setMobileOpen((v) => !v);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-palegray">
      {/* Row 1: Independent Seller Identity, Direct Contact, Basket & Primary CTA */}
      <div className="border-b border-palegray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 bg-navy text-white flex items-center justify-center font-display font-bold text-base tracking-tight group-hover:bg-graphite transition-colors">
              AG
            </div>
            <div className="flex flex-col">
              <span className="font-display text-navy font-bold text-lg leading-none tracking-tight">Apex Global</span>
              <span className="text-graphite text-xs mt-0.5">Commercial Tire Export &amp; Supply</span>
            </div>
          </a>

          <div className="flex items-center gap-3 sm:gap-5">
            <div className="hidden xl:flex items-center gap-4 text-xs text-graphite border-r border-palegray pr-5">
              <a href="mailto:quotes@apexglobaltire-staging.com" className="hover:text-navy transition-colors">
                quotes@apexglobaltire-staging.com
              </a>
              <a href="tel:+18005550199" className="font-mono text-navy hover:underline tabular-nums">
                +1 (800) 555-0199
              </a>
            </div>

            <button
              type="button"
              onClick={onOpenBasket}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 border border-palegray bg-white hover:border-navy text-navy text-xs sm:text-sm font-medium transition-colors"
              aria-label="Open Inquiry Basket"
            >
              <ClipboardListIcon className="w-4 h-4 text-navy shrink-0" />
              <span className="hidden sm:inline">Inquiry basket</span>
              <span className="px-1.5 py-0.5 bg-navy text-white font-mono text-xs font-semibold tabular-nums">{basketCount}</span>
            </button>

            <button
              type="button"
              onClick={onOpenBasket}
              className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 bg-burnt hover:bg-burnt-hover text-white text-xs sm:text-sm font-semibold transition-colors"
            >
              Request a quote
            </button>

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="lg:hidden p-2.5 border border-palegray text-navy hover:bg-palegray/50"
              aria-label="Toggle Navigation Menu"
            >
              <MenuIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Full-Width Primary Navigation */}
      <div className="hidden lg:block bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center justify-between h-11 text-sm font-medium text-graphite" aria-label="Primary Navigation">
            <div className="flex items-center gap-7 h-full">
              <a href="#top" className="h-full inline-flex items-center text-navy font-semibold border-b-2 border-burnt">
                Home
              </a>

              {/* Tires Dropdown */}
              <div className="relative group h-full inline-flex items-center">
                <button type="button" className="inline-flex items-center gap-1.5 hover:text-navy transition-colors h-full">
                  <span>Tires</span>
                  <ChevronDownIcon className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full w-72 bg-white border border-palegray p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                  {TIRE_DROPDOWN.map((item, i) => (
                    <a
                      key={item.cat}
                      href="#categories"
                      onClick={() => onQuickFilterCategory(item.cat)}
                      className={`block px-3.5 py-2.5 hover:bg-palegray/50 transition-colors${i > 0 ? ' border-t border-palegray/60' : ''}`}
                    >
                      <div className="text-sm font-semibold text-navy">{item.title}</div>
                      <div className="text-xs text-graphite mt-0.5">{item.desc}</div>
                    </a>
                  ))}
                </div>
              </div>

              {/* Applications Dropdown */}
              <div className="relative group h-full inline-flex items-center">
                <button type="button" className="inline-flex items-center gap-1.5 hover:text-navy transition-colors h-full">
                  <span>Applications</span>
                  <ChevronDownIcon className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:rotate-180" />
                </button>
                <div className="absolute left-0 top-full w-56 bg-white border border-palegray p-1.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150">
                  {APPLICATION_DROPDOWN.map((label, i) => (
                    <button
                      key={label}
                      type="button"
                      onClick={() => onSelectSector(i, true)}
                      className={`w-full text-left block px-3.5 py-2 text-sm text-navy hover:bg-palegray/50${i > 0 ? ' border-t border-palegray/60' : ''}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <a href="#about-footer" className="hover:text-navy transition-colors">
                About
              </a>
              <a href="#workflow" className="hover:text-navy transition-colors">
                Global Supply
              </a>
              <a href="#resources" className="hover:text-navy transition-colors">
                Partnerships
              </a>
              <a href="#resources" className="hover:text-navy transition-colors">
                Resources
              </a>
              <a href="#trust-cta" className="hover:text-navy transition-colors">
                Contact
              </a>
            </div>

            <a href="#about-footer" className="text-xs text-graphite hover:text-navy transition-colors">
              Independent distributor of genuine Double Coin&reg; tires
            </a>
          </nav>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-palegray px-4 py-4 space-y-1">
          <a href="#top" onClick={toggleMobileMenu} className="block px-3 py-2.5 bg-palegray/50 text-navy font-semibold text-sm">
            Home
          </a>
          <a href="#categories" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            Tires (TBR, OTR, Industrial, ST)
          </a>
          <a href="#sectors" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            Applications
          </a>
          <a href="#about-footer" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            About
          </a>
          <a href="#workflow" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            Global Supply
          </a>
          <a href="#resources" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            Partnerships &amp; Resources
          </a>
          <a href="#trust-cta" onClick={toggleMobileMenu} className="block px-3 py-2.5 text-graphite hover:bg-palegray/40 font-medium text-sm">
            Contact
          </a>
        </div>
      )}
    </header>
  );
}
