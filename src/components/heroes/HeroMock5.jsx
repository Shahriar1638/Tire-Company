import { useRef, useState } from 'react';
import { HERO_BUTTONS, HERO_SLIDES } from '../../data/catalog.js';
import SmartImg from '../common/SmartImg.jsx';
import TireFinder from '../TireFinder.jsx';

// SECTION 2 (Mock 5): WIDESCREEN INDUSTRIAL HERO + TABBED COMMERCIAL TIRE FINDER DOCK
export default function HeroMock5({ onOpenBasket, finderProps }) {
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
    <section className="relative bg-navy text-white">
      <div className="relative min-h-[540px] lg:min-h-[600px] flex flex-col justify-between overflow-hidden">
        {/* Full-Bleed Industrial Photography */}
        <SmartImg
          id="hero-bg-image"
          src={slide.image}
          fallback="https://placehold.co/1800x900/17283B/FFFFFF?text=Commercial+Fleet+Transport"
          alt={slide.alt}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-300${fading ? ' opacity-60' : ''}`}
        />

        {/* Directional Scrim: Strong contrast behind copy, crisp photography on right */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, color-mix(in srgb, var(--color-primary) 94%, transparent) 0%, color-mix(in srgb, var(--color-primary) 80%, transparent) 48%, color-mix(in srgb, var(--color-primary) 26%, transparent) 100%)',
          }}
        ></div>

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-14 pb-28 lg:pt-20 lg:pb-32 flex-1 flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 w-full items-end">
            {/* Left 8 Columns: Headline & Direct Actions */}
            <div className="lg:col-span-8">
              <p id="hero-context" className="text-sm font-medium text-palegray/90 mb-3">
                {slide.context}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-bold tracking-tight text-white leading-[1.04] max-w-3xl">
                Commercial tire sourcing for global businesses
              </h1>

              <p id="hero-subcopy" className="text-base text-palegray/90 mt-5 max-w-xl leading-relaxed">
                {slide.subcopy}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#featured-models"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                >
                  Browse verified catalogue
                </a>
                <button
                  type="button"
                  onClick={onOpenBasket}
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-navy/70 hover:bg-navy border border-white/30 text-white text-sm font-semibold transition-colors"
                >
                  Submit direct RFQ
                </button>
              </div>
            </div>

            {/* Right 4 Columns: Interactive Operational Backdrop Selector */}
            <div className="lg:col-span-4 flex flex-col gap-px bg-white/15 border border-white/20">
              {HERO_BUTTONS.map((btn, idx) => (
                <button key={btn.tag} type="button" id={`hero-slide-${idx}`} onClick={() => setHeroSlide(idx)} className={slideBtnClass(idx)}>
                  <div className="flex items-center justify-between text-xs text-palegray/75">
                    <span>{btn.topLeft}</span>
                    <span className={`font-mono ${btn.tagStrong ? 'text-white font-semibold' : 'text-palegray'}`}>{btn.tag}</span>
                  </div>
                  <div className={`text-sm font-semibold mt-0.5 ${btn.tagStrong ? 'text-white' : 'text-palegray'}`}>{btn.label}</div>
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
