import { useMemo, useRef, useState } from 'react';
import { TIRE_MODELS } from '../../data/catalog.js';
import SmartImg from '../common/SmartImg.jsx';

const V3_PREVIEWS = {
  all: {
    code: 'ALL FAMILIES',
    title: 'TBR · OTR · Industrial · ST Radial',
    sizes: '11R22.5 · 295/75R22.5 · 23.5R25',
    image: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=1000&q=85',
  },
  TBR: {
    code: 'TBR · TRUCK & BUS RADIAL',
    title: 'FR610, FD405, FT105, RR680',
    sizes: '11R22.5 · 295/75R22.5 · 315/80R22.5',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1000&q=85',
  },
  OTR: {
    code: 'OTR · EARTHMOVING & QUARRY',
    title: 'REM-2 (E3/L3) Loader & Dump',
    sizes: '23.5R25 · TRA E3/L3, E4, L5',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=85',
  },
  Industrial: {
    code: 'INDUSTRIAL · PORT & HANDLING',
    title: 'Verified per supplier specification',
    sizes: 'Request via RFQ',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=85',
  },
  ST: {
    code: 'ST RADIAL · ALL-STEEL TRAILER',
    title: 'RT500 ST Specialty Trailer',
    sizes: 'ST235/85R16 · All-Steel TL',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85',
  },
};

const CATEGORIES = [
  {
    value: 'TBR',
    label: 'TBR',
    sub: 'Truck & Bus',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="4" />
        <path strokeLinecap="round" d="M12 3v5M12 16v5M3 12h5M16 12h5" />
      </>
    ),
  },
  {
    value: 'OTR',
    label: 'OTR',
    sub: 'Off-the-Road',
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="3.5" />
        <path strokeLinecap="round" d="M12 3l1.5 2.5M12 21l-1.5-2.5M3 12l2.5-1.5M21 12l-2.5 1.5M5.6 5.6l2 1.2M18.4 18.4l-2-1.2" />
      </>
    ),
  },
  {
    value: 'Industrial',
    label: 'Industrial',
    sub: 'Port & Yard',
    icon: (
      <>
        <rect x="4" y="6" width="16" height="12" />
        <path strokeLinecap="round" d="M8 6V4h8v2M4 12h16" />
      </>
    ),
  },
  {
    value: 'ST',
    label: 'ST Radial',
    sub: 'Trailer',
    icon: (
      <>
        <circle cx="8" cy="15" r="4" />
        <circle cx="16" cy="15" r="4" />
        <path strokeLinecap="round" d="M4 11h16M7 7h10l2 4" />
      </>
    ),
  },
];

const APP_OPTIONS = ['all', 'Steer', 'Drive', 'Trailer', 'Regional', 'Earthmoving'];
const POPULAR_SIZES = ['11R22.5', '295/75R22.5', '315/80R22.5', '23.5R25', 'ST235/85R16'];

// Mock 6 Variant 3: TECHNICAL MULTI-STEP PRODUCT-FINDER HERO
export default function HeroTerminal({ onOpenBasket, onSearch, onReset }) {
  const [selectedCat, setSelectedCat] = useState('all');
  const [sizeInput, setSizeInput] = useState('');
  const [selectedApp, setSelectedApp] = useState('all');
  const [previewKey, setPreviewKey] = useState('all');
  const [previewFading, setPreviewFading] = useState(false);
  const timerRef = useRef(null);

  const preview = V3_PREVIEWS[previewKey] || V3_PREVIEWS.all;

  const matchCount = useMemo(() => {
    const kw = sizeInput.trim().toLowerCase().replace(/\s+/g, '');
    return TIRE_MODELS.filter((m) => {
      const matchKw =
        !kw ||
        m.model.toLowerCase().replace(/\s+/g, '').includes(kw) ||
        m.sku.toLowerCase().includes(kw) ||
        m.size.toLowerCase().replace(/\s+/g, '').includes(kw);
      const matchCat = selectedCat === 'all' || m.category === selectedCat;
      const matchApp = selectedApp === 'all' || m.application === selectedApp;
      return matchKw && matchCat && matchApp;
    }).length;
  }, [sizeInput, selectedCat, selectedApp]);

  const selectCategory = (cat) => {
    const next = selectedCat === cat ? 'all' : cat;
    setSelectedCat(next);
    setPreviewFading(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setPreviewKey(next);
      setPreviewFading(false);
    }, 120);
  };

  const resetTerminal = () => {
    setSelectedCat('all');
    setSelectedApp('all');
    setSizeInput('');
    setPreviewKey('all');
    onReset();
  };

  const catBtnClass = (cat) =>
    selectedCat === cat
      ? 'v3-cat-btn text-left p-2.5 border-2 border-burnt bg-navy text-white transition-colors'
      : 'v3-cat-btn text-left p-2.5 border border-palegray hover:border-navy bg-palegray/25 text-navy transition-colors';

  const appBtnClass = (app) =>
    selectedApp === app
      ? 'v3-app-btn px-2.5 py-1.5 text-xs font-semibold border border-navy bg-navy text-white transition-colors'
      : 'v3-app-btn px-2.5 py-1.5 text-xs font-medium border border-palegray bg-palegray/25 hover:border-navy text-navy transition-colors';

  return (
    <section id="hero-variant-3" className="relative bg-navy text-white border-b border-graphite py-10 lg:py-14 overflow-hidden">
      {/* Full-bleed industrial background photograph with dark directional scrim */}
      <SmartImg
        id="v3-bg-img"
        src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85"
        fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Commercial+Fleet+Transport"
        alt="Heavy-duty commercial fleet background"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300"
      />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 92%, transparent) 0%, color-mix(in srgb, var(--color-primary) 82%, transparent) 48%, color-mix(in srgb, var(--color-primary) 68%, transparent) 100%)',
        }}
      ></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left 5 Cols: Headline + Dynamic Visual Spec Plate */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-5">
            <div>
              <div className="border-l-2 border-burnt pl-3.5 mb-4">
                <p className="font-mono text-[11px] text-white/75 uppercase tracking-wider">Technical Sourcing Terminal</p>
                <p className="text-xs text-white/60 mt-0.5">Verified commercial catalog &amp; export RFQ desk</p>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.06]">
                Commercial Tire Solutions for Global Businesses
              </h1>
              <p className="text-sm text-white/80 mt-3.5 leading-relaxed">
                Select a product family, dimension, and operating duty to filter verified SKUs immediately—with live match counts and no payment required to request a quote.
              </p>
            </div>

            {/* Live Category Visual Preview Plate */}
            <div className="border border-white/20 bg-graphite/95 overflow-hidden">
              <div className="relative h-44 sm:h-48 overflow-hidden">
                <SmartImg
                  id="v3-preview-img"
                  src={preview.image}
                  fallback="https://placehold.co/800x500/17283B/FFFFFF?text=Commercial+Tire+Tread"
                  alt="Commercial truck tire close-up tread photography"
                  className={`w-full h-full object-cover object-center transition-opacity duration-200${previewFading ? ' opacity-50' : ''}`}
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-20"
                  style={{ background: 'linear-gradient(0deg, color-mix(in srgb, var(--color-primary) 95%, transparent) 0%, transparent 100%)' }}
                ></div>
                <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-end justify-between text-white">
                  <div>
                    <div id="v3-preview-code" className="font-mono text-[10px] text-white/75 uppercase">
                      {preview.code}
                    </div>
                    <div id="v3-preview-title" className="font-display text-sm sm:text-base font-bold">
                      {preview.title}
                    </div>
                  </div>
                  <span id="v3-preview-count" className="font-mono text-xs bg-burnt px-2 py-0.5 font-semibold">
                    {matchCount} {matchCount === 1 ? 'SKU' : 'SKUs'}
                  </span>
                </div>
              </div>
              <div className="px-3.5 py-2 bg-graphite border-t border-white/15 flex items-center justify-between text-[11px] text-white/75 font-mono">
                <span id="v3-preview-sizes">{preview.sizes}</span>
                <span>FOB / CIF / EXW</span>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Compact Structured 3-Step Technical Terminal */}
          <div className="lg:col-span-7 bg-white text-graphite border border-white/25 flex flex-col justify-between">
            {/* Terminal Header Bar */}
            <div className="bg-graphite text-white px-5 py-2.5 border-b border-white/15 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-burnt"></span>
                <span className="font-mono text-xs font-semibold tracking-wider uppercase">Smart Tire Finder</span>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span id="v3-live-badge" className="font-mono text-white/85">
                  {matchCount} matching {matchCount === 1 ? 'model' : 'models'}
                </span>
                <button type="button" onClick={resetTerminal} className="font-semibold text-white/80 hover:text-white underline">
                  Reset
                </button>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSearch(sizeInput.trim(), selectedCat, selectedApp);
              }}
              className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-4">
                {/* Step 1: Visual Category Tiles with SVG icons */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-bold text-navy flex items-center gap-1.5">
                      <span className="px-1.5 py-0.5 bg-navy text-white font-mono text-[10px]">01</span>
                      Select Tire Category
                    </span>
                    <span id="v3-selected-cat-label" className="font-mono text-[11px] text-graphite">
                      {selectedCat === 'all' ? 'All categories' : selectedCat}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {CATEGORIES.map((c) => {
                      const active = selectedCat === c.value;
                      return (
                        <button key={c.value} type="button" id={`v3-cat-${c.value}`} onClick={() => selectCategory(c.value)} className={catBtnClass(c.value)}>
                          <svg className={`w-4 h-4 mb-1.5 ${active ? 'text-white' : 'text-navy'}`} fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                            {c.icon}
                          </svg>
                          <div className={`font-mono text-xs font-bold ${active ? 'text-white' : 'text-navy'}`}>{c.label}</div>
                          <div className={`text-[11px] leading-tight ${active ? 'text-white/80' : 'text-graphite'}`}>{c.sub}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2: Select or Enter Tire Size */}
                <div>
                  <label htmlFor="v3-size-input" className="flex items-center gap-1.5 text-xs font-bold text-navy mb-1.5">
                    <span className="px-1.5 py-0.5 bg-navy text-white font-mono text-[10px]">02</span>
                    Select or Enter Tire Size / SKU
                  </label>
                  <input
                    id="v3-size-input"
                    type="text"
                    value={sizeInput}
                    onChange={(e) => setSizeInput(e.target.value)}
                    placeholder="e.g., 11R22.5, 295/75R22.5, FR610"
                    className="w-full h-10 border border-navy/25 bg-palegray/20 px-3 font-mono text-xs sm:text-sm text-navy placeholder:text-graphite/60 focus:bg-white focus:border-navy"
                  />
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {POPULAR_SIZES.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSizeInput(size)}
                        className="px-2 py-0.5 border border-palegray bg-palegray/40 hover:bg-navy hover:text-white font-mono text-[11px] text-navy transition-colors"
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: One-Tap Application Buttons */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-navy">
                      <span className="px-1.5 py-0.5 bg-navy text-white font-mono text-[10px]">03</span>
                      Application <span className="font-normal text-graphite">(Optional)</span>
                    </span>
                    <span id="v3-selected-app-label" className="font-mono text-[11px] text-graphite">
                      {selectedApp === 'all' ? 'All' : selectedApp}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {APP_OPTIONS.map((app) => (
                      <button key={app} type="button" id={`v3-app-${app}`} onClick={() => setSelectedApp(app)} className={appBtnClass(app)}>
                        {app === 'all' ? 'All' : app}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Terminal Action Footer */}
              <div className="pt-3.5 border-t border-palegray flex flex-col sm:flex-row gap-2.5">
                <button type="submit" id="v3-submit-btn" className="flex-1 h-10 bg-burnt hover:bg-burnt-hover text-white text-xs sm:text-sm font-semibold transition-colors">
                  Search Matching Tires ({matchCount})
                </button>
                <button
                  type="button"
                  onClick={onOpenBasket}
                  className="h-10 px-5 border border-navy text-navy hover:bg-navy hover:text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  Request a Quote
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
