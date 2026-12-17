import { useRef, useState } from 'react';
import SmartImg from '../common/SmartImg.jsx';
import TireFinder from '../TireFinder.jsx';

// Mock 4 HERO_SLIDES data (verbatim)
const HERO_SLIDES = [
  {
    eyebrow: '01 / Truck & Bus Radial (TBR) • Global Export Supply',
    subcopy: 'Evaluate verified technical specifications for genuine Double Coin TBR, OTR, Industrial, and All-Steel ST Radial tires. Compare size variants and submit containerized export RFQs.',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=85',
    alt: 'Commercial freight fleet operating on international highway',
  },
  {
    eyebrow: '02 / Off-the-Road (OTR) • Quarry & Mining Operations',
    subcopy: 'Source cut-resistant E3/L3, E4, and L5 radial tires for articulated dump trucks, wheel loaders, and motor graders with verified TRA service classifications.',
    image: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1800&q=85',
    alt: 'Heavy earthmoving and quarry machinery in operation',
  },
  {
    eyebrow: '03 / Port Industrial & All-Steel ST • Containerized Logistics',
    subcopy: 'Dedicated industrial port-handling fitments and all-steel specialty trailer radials structured separately from highway truck and bus catalogues.',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1800&q=85',
    alt: 'International container port and logistics terminal',
  },
];

const SLIDE_BUTTONS = [
  { topLeft: '01 / HIGHWAY & REGIONAL', tag: 'TBR', tagStrong: true, label: 'Steer, Drive, Trailer & All-Position' },
  { topLeft: '02 / QUARRY & MINING', tag: 'OTR', tagStrong: false, label: 'E3/L3, E4 & L5 Earthmover Radials' },
  { topLeft: '03 / PORT & SPECIALTY', tag: 'IND / ST', tagStrong: false, label: 'Material Handling & All-Steel Trailers' },
];

// Mock 4 Section 2: WIDESCREEN INDUSTRIAL HERO + TABBED COMMERCIAL TIRE FINDER DOCK
export default function HeroMock4({ onOpenBasket, finderProps }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const timerRef = useRef(null);
  const slide = HERO_SLIDES[slideIndex];

  const setHeroSlide = (index) => {
    if (index === slideIndex) return;
    setFading(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setSlideIndex(index);
      setFading(false);
    }, 140);
  };

  const slideBtnClass = (idx) =>
    slideIndex === idx
      ? 'hero-slide-btn text-left px-4 py-3.5 bg-navy/90 border-l-2 border-l-burnt transition-colors'
      : 'hero-slide-btn text-left px-4 py-3.5 bg-navy/65 hover:bg-navy/85 border-l-2 border-l-transparent transition-colors';

  return (
    <section className="relative bg-navy text-white border-b border-palegray">
      {/* Full-Bleed Widescreen Visual Stage */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex flex-col justify-between overflow-hidden">
        {/* Dynamic Full-Bleed Industrial Photography */}
        <SmartImg
          id="hero-bg-image"
          src={slide.image}
          fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Commercial+Fleet+Transport"
          alt={slide.alt}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300${fading ? ' opacity-60' : ''}`}
        />

        {/* Directional Architectural Scrim (High text contrast on left; crisp unmuddied photography on right) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 94%, transparent) 0%, color-mix(in srgb, var(--color-primary) 82%, transparent) 46%, color-mix(in srgb, var(--color-primary) 28%, transparent) 100%)',
          }}
        ></div>

        {/* Subtle Structural Grid Line Accent */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-28 lg:pt-20 lg:pb-32 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-end">
            {/* Left 8 Columns: Authoritative Editorial Positioning */}
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-0.5 bg-burnt"></span>
                <span id="hero-eyebrow" className="font-mono text-xs font-medium text-palegray uppercase tracking-wider">
                  {slide.eyebrow}
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.06] max-w-3xl">
                Commercial tire sourcing for global businesses
              </h1>

              <p id="hero-subcopy" className="text-sm sm:text-base text-palegray/90 mt-5 max-w-xl leading-relaxed">
                {slide.subcopy}
              </p>

              {/* Primary & Secondary Hero Actions */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#featured-models"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                >
                  <span>Explore Verified Catalogue</span>
                  <span className="font-mono">&rarr;</span>
                </a>
                <button
                  type="button"
                  onClick={onOpenBasket}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-navy/70 hover:bg-navy border border-white/30 text-white text-sm font-semibold transition-colors"
                >
                  <span>Submit Direct RFQ</span>
                </button>
              </div>
            </div>

            {/* Right 4 Columns: Interactive Industrial Sector Switcher (Bridgestone / BKT B2B Pattern) */}
            <div className="lg:col-span-4 flex flex-col gap-px bg-white/15 border border-white/20">
              {SLIDE_BUTTONS.map((btn, idx) => (
                <button key={btn.tag} type="button" id={`hero-slide-${idx}`} onClick={() => setHeroSlide(idx)} className={slideBtnClass(idx)}>
                  <div className="flex items-center justify-between font-mono text-[11px] text-palegray/75">
                    <span>{btn.topLeft}</span>
                    <span className={btn.tagStrong ? 'text-white font-semibold' : 'text-palegray'}>{btn.tag}</span>
                  </div>
                  <div className={`text-xs font-semibold mt-1 ${btn.tagStrong ? 'text-white' : 'text-palegray'}`}>{btn.label}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <TireFinder {...finderProps} />
    </section>
  );
}
