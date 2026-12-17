import { useEffect, useRef, useState } from 'react';
import { FONT_OPTIONS, PALETTES, applyFontPair, applyPalette } from '../theme/theme.js';
import {
  AUDIENCE_PRESETS,
  CARD_OPTIONS,
  CTA_OPTIONS,
  DEFAULT_UI_VARIANT,
  EXTRA_SECTION_OPTIONS,
  FAMILY_OPTIONS,
  FOOTER_OPTIONS,
  GLOBAL_SUPPLY_OPTIONS,
  HERO_OPTIONS,
  RFQ_OPTIONS,
  SECTOR_OPTIONS,
  WORKFLOW_OPTIONS,
} from '../data/uiVariants.js';
import { PencilSquareIcon, XMarkIcon } from './common/icons.jsx';

const TABS = [
  { id: 'presets', label: 'Presets' },
  { id: 'style', label: 'Style' },
  { id: 'layout', label: 'Layout' },
  { id: 'extras', label: 'Extras' },
];

function OptionGroup({ title, description, options, value, onSelect }) {
  return (
    <div className="space-y-2">
      <div>
        <div className="text-xs font-semibold text-white">{title}</div>
        {description && <p className="text-[11px] text-palegray/70 leading-snug mt-0.5">{description}</p>}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {options.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onSelect(opt.value)}
              className={
                active
                  ? 'px-3 py-2 bg-burnt text-white font-semibold border border-burnt text-left text-xs leading-snug transition-colors'
                  : 'px-3 py-2 bg-navy/60 hover:bg-navy text-palegray font-medium border border-white/10 text-left text-xs leading-snug transition-colors'
              }
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// Floating editor: pinned bottom-left. Grouped into Style, Page Layout, and Cards & Extras
// so clients can easily preview typography, palettes, and section designs.
export default function ThemeSwitcher({ showToast, uiVariant, onUiVariantChange, raised = false }) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('presets');
  const urlParams = useRef(typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null);
  const [fontKey, setFontKey] = useState(() => urlParams.current?.get('font') || 'barlow');
  const [paletteIndex, setPaletteIndex] = useState(() => {
    const v = parseInt(urlParams.current?.get('palette') ?? '', 10);
    return Number.isNaN(v) ? 0 : v;
  });
  const rootRef = useRef(null);

  // Apply ?font= / ?palette= URL params on first load (deep-linking for UI tests/screenshots)
  useEffect(() => {
    if (urlParams.current?.has('font')) applyFontPair(document.documentElement, urlParams.current.get('font'));
    if (urlParams.current?.has('palette')) applyPalette(document.documentElement, paletteIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Close on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  const handleFont = (key) => {
    const pair = applyFontPair(document.documentElement, key);
    setFontKey(key);
    showToast(`Typography set to ${pair.label}`);
  };

  const handlePalette = (index) => {
    const p = applyPalette(document.documentElement, index);
    setPaletteIndex(index);
    showToast(`Applied ${p.name} palette`);
  };

  const handleReset = () => {
    applyFontPair(document.documentElement, 'barlow');
    applyPalette(document.documentElement, 0);
    setFontKey('barlow');
    setPaletteIndex(0);
    onUiVariantChange(DEFAULT_UI_VARIANT);
    showToast('Reset design options to default');
  };

  const handlePreset = (preset) => {
    onUiVariantChange({
      audiencePreset: preset.id,
      sectionOrder: preset.order,
      ...preset.toggles,
    });
    showToast(`Layout preset: ${preset.label}`);
  };

  const activeExtrasCount = EXTRA_SECTION_OPTIONS.filter((opt) => Boolean(uiVariant[opt.key])).length;

  return (
    <div ref={rootRef} className={`fixed left-5 z-[60] flex flex-col items-start gap-3 transition-[bottom] duration-200 ${raised ? 'bottom-20' : 'bottom-5'}`}>
      {open && (
        <div
          className="w-96 max-w-[calc(100vw-2.5rem)] max-h-[calc(100dvh-7.5rem)] flex flex-col bg-graphite text-palegray text-xs border border-white/15 shadow-2xl"
          role="dialog"
          aria-label="Design review options"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-graphite shrink-0">
            <div>
              <span className="font-semibold text-sm text-white block leading-tight">Design Review</span>
              <span className="text-[11px] text-palegray/70">Customize style, layout &amp; page sections</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleReset}
                className="px-2 py-1 text-[11px] font-medium text-palegray/80 hover:text-white hover:bg-white/10 border border-white/10 transition-colors"
                title="Reset all options to default"
              >
                Reset
              </button>
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="p-1 hover:bg-white/10 text-palegray hover:text-white transition-colors"
                aria-label="Close design review panel"
              >
                <XMarkIcon className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Group Tabs */}
          <div className="grid grid-cols-4 border-b border-white/10 bg-navy/40 shrink-0" role="tablist" aria-label="Design review categories">
            {TABS.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={
                    active
                      ? 'px-3 py-2.5 text-xs font-semibold text-white border-b-2 border-burnt bg-graphite/60 transition-colors'
                      : 'px-3 py-2.5 text-xs font-medium text-palegray/75 hover:text-white border-b-2 border-transparent transition-colors'
                  }
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="p-4 space-y-5 overflow-y-auto">
            {activeTab === 'presets' && (
              <div className="space-y-3">
                <div>
                  <div className="text-xs font-semibold text-white">Audience Layout Presets</div>
                  <p className="text-[11px] text-palegray/70 leading-snug mt-0.5">
                    Rearranges page sections and toggles key blocks for each target buyer
                  </p>
                </div>
                <div className="space-y-2">
                  {AUDIENCE_PRESETS.map((preset) => {
                    const active = uiVariant.audiencePreset === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handlePreset(preset)}
                        className={
                          active
                            ? 'w-full px-3 py-2.5 bg-burnt text-white border border-burnt text-left transition-colors'
                            : 'w-full px-3 py-2.5 bg-navy/60 hover:bg-navy text-palegray border border-white/10 text-left transition-colors'
                        }
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold leading-snug">{preset.label}</span>
                          <span
                            className={
                              active
                                ? 'text-[10px] font-mono uppercase px-1.5 py-0.5 bg-black/20 text-white shrink-0'
                                : 'text-[10px] font-mono uppercase px-1.5 py-0.5 bg-white/5 text-palegray/75 shrink-0'
                            }
                          >
                            {preset.audience}
                          </span>
                        </div>
                        <p className={active ? 'text-[11px] text-white/85 mt-1 leading-snug' : 'text-[11px] text-palegray/70 mt-1 leading-snug'}>
                          {preset.description}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'style' && (
              <>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs font-semibold text-white">Typography</div>
                    <p className="text-[11px] text-palegray/70 leading-snug mt-0.5">Heading and body font pairing across the page</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {FONT_OPTIONS.map((opt) => {
                      const active = fontKey === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          id={`font-btn-${opt.key}`}
                          onClick={() => handleFont(opt.key)}
                          className={
                            active
                              ? 'px-3 py-2 bg-burnt text-white font-semibold border border-burnt text-left text-xs leading-snug transition-colors'
                              : 'px-3 py-2 bg-navy/60 hover:bg-navy text-palegray font-medium border border-white/10 text-left text-xs leading-snug transition-colors'
                          }
                        >
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div>
                    <div className="text-xs font-semibold text-white">Color Palette</div>
                    <p className="text-[11px] text-palegray/70 leading-snug mt-0.5">Primary dark tone and accent highlight color</p>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PALETTES.map((p, i) => {
                      const active = paletteIndex === i;
                      return (
                        <button
                          key={p.name}
                          type="button"
                          id={`palette-btn-${i}`}
                          onClick={() => handlePalette(i)}
                          className={
                            active
                              ? 'px-3 py-2 bg-burnt text-white font-semibold border border-burnt flex items-center gap-2 text-left text-xs leading-snug transition-colors'
                              : 'px-3 py-2 bg-navy/60 hover:bg-navy text-palegray font-medium border border-white/10 flex items-center gap-2 text-left text-xs leading-snug transition-colors'
                          }
                        >
                          <span className="w-3 h-3 border border-white/40 shrink-0" style={{ background: p.accent }}></span>
                          <span>{p.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {activeTab === 'layout' && (
              <>
                <OptionGroup
                  title="Hero Banner"
                  description="Top showcase and tire finder arrangement"
                  options={HERO_OPTIONS}
                  value={uiVariant.hero}
                  onSelect={(value) => onUiVariantChange({ hero: value })}
                />

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Product Families"
                    description="How the four main tire categories are displayed"
                    options={FAMILY_OPTIONS}
                    value={uiVariant.families}
                    onSelect={(value) => onUiVariantChange({ families: value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Industry Sectors"
                    description="Showcase for highway, quarry, and port applications"
                    options={SECTOR_OPTIONS}
                    value={uiVariant.sectors}
                    onSelect={(value) => onUiVariantChange({ sectors: value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Export Workflow"
                    description="Step-by-step container ordering process"
                    options={WORKFLOW_OPTIONS}
                    value={uiVariant.workflow}
                    onSelect={(value) => onUiVariantChange({ workflow: value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Call-to-Action Band"
                    description="Bottom quote & inquiry banner style"
                    options={CTA_OPTIONS}
                    value={uiVariant.ctaBand}
                    onSelect={(value) => onUiVariantChange({ ctaBand: value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Global Supply Layout"
                    description="Layout when Global Supply & Sourcing is enabled"
                    options={GLOBAL_SUPPLY_OPTIONS}
                    value={uiVariant.globalSupplyLayout}
                    onSelect={(value) => onUiVariantChange({ globalSupplyLayout: value, globalSupply: true })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Footer"
                    description="Bottom navigation links and disclosure block"
                    options={FOOTER_OPTIONS}
                    value={uiVariant.footer}
                    onSelect={(value) => onUiVariantChange({ footer: value })}
                  />
                </div>
              </>
            )}

            {activeTab === 'extras' && (
              <>
                <OptionGroup
                  title="Product Card Style"
                  description="Visual layout of each tire card in the catalog"
                  options={CARD_OPTIONS}
                  value={uiVariant.cardDesign}
                  onSelect={(value) => onUiVariantChange({ cardDesign: value })}
                />

                <div className="border-t border-white/10 pt-4">
                  <OptionGroup
                    title="Quote (RFQ) Confirmation"
                    description="How confirmation appears after submitting a quote"
                    options={RFQ_OPTIONS}
                    value={uiVariant.rfq}
                    onSelect={(value) => onUiVariantChange({ rfq: value })}
                  />
                </div>

                <div className="border-t border-white/10 pt-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-xs font-semibold text-white">Optional Page Sections</div>
                      <p className="text-[11px] text-palegray/70 leading-snug mt-0.5">Show or hide additional sections on the page</p>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-0.5 bg-navy border border-white/10 text-palegray shrink-0">
                      {activeExtrasCount} / {EXTRA_SECTION_OPTIONS.length} on
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {EXTRA_SECTION_OPTIONS.map((opt) => {
                      const active = Boolean(uiVariant[opt.key]);
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          aria-pressed={active}
                          onClick={() => onUiVariantChange({ [opt.key]: !active })}
                          className={
                            active
                              ? 'px-3 py-2 bg-burnt text-white font-semibold border border-burnt flex items-center justify-between gap-2 text-left text-xs w-full transition-colors'
                              : 'px-3 py-2 bg-navy/60 hover:bg-navy text-palegray font-medium border border-white/10 flex items-center justify-between gap-2 text-left text-xs w-full transition-colors'
                          }
                        >
                          <span>{opt.label}</span>
                          <span className="font-mono text-[10px] uppercase px-1.5 py-0.5 bg-black/20">
                            {active ? 'On' : 'Off'}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? 'Close design review options' : 'Open design review options'}
        title="Design review: style, layout & sections"
        className="w-12 h-12 bg-burnt hover:bg-burnt-hover text-white border border-white/20 shadow-lg flex items-center justify-center transition-colors"
      >
        {open ? <XMarkIcon className="w-5 h-5" /> : <PencilSquareIcon className="w-5 h-5" />}
      </button>
    </div>
  );
}
