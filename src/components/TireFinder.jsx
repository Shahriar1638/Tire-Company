import { useEffect, useRef, useState } from 'react';
import { SearchIcon } from './common/icons.jsx';

const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All commercial families' },
  { value: 'TBR', label: 'Truck & Bus Radial (TBR)' },
  { value: 'OTR', label: 'Off-the-Road (OTR)' },
  { value: 'Industrial', label: 'Industrial & Port' },
  { value: 'ST', label: 'All-Steel ST Radial' },
];

const SIZE_OPTIONS = ['11R22.5', '295/75R22.5', '315/80R22.5', '23.5R25', 'ST235/85R16'];

const APPLICATION_OPTIONS = [
  { value: 'all', label: 'All applications' },
  { value: 'Steer', label: 'Steer / Long haul' },
  { value: 'Drive', label: 'Drive / Regional' },
  { value: 'Trailer', label: 'Trailer / All-position' },
  { value: 'Earthmoving', label: 'Earthmoving / Quarry' },
];

const COMMON_MODELS = ['FR610', 'FD405', 'RR680', 'REM-2', 'RT500 ST'];

const SELECT_CLASS =
  'w-full h-11 border border-palegray bg-palegray/25 px-3 text-sm font-medium text-navy focus:outline-none focus:border-navy focus:bg-white';
const LABEL_CLASS = 'block text-xs font-semibold text-navy mb-1.5';

// Anchored Tabbed Tire Finder Dock (Section 2, lower half)
export default function TireFinder({ finder, onFinderChange, onSearch, onReset, onQuickLookup }) {
  const [tab, setTab] = useState('facets');
  const keywordRef = useRef(null);

  useEffect(() => {
    if (tab === 'sku') keywordRef.current?.focus();
  }, [tab]);

  const tabClass = (mode) =>
    tab === mode
      ? 'px-5 py-3.5 text-sm font-semibold text-navy bg-white border-r border-palegray border-t-2 border-t-burnt transition-colors'
      : 'px-5 py-3.5 text-sm font-medium text-graphite hover:text-navy border-r border-palegray border-t-2 border-t-transparent transition-colors';

  return (
    <div className="bg-white text-graphite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative z-20 -mt-16 bg-white border border-navy/20">
          <div className="flex flex-wrap items-center justify-between border-b border-palegray bg-palegray/40">
            <div className="flex items-center">
              <button type="button" id="finder-tab-facets" onClick={() => setTab('facets')} className={tabClass('facets')}>
                Find by category &amp; size
              </button>
              <button type="button" id="finder-tab-sku" onClick={() => setTab('sku')} className={tabClass('sku')}>
                Lookup by model or SKU
              </button>
            </div>
            <div className="hidden md:flex items-center gap-4 px-5 py-2 text-xs text-graphite">
              <span>FOB, CIF, and EXW quotations</span>
              <button type="button" onClick={onReset} className="text-navy font-semibold hover:underline">
                Reset filters
              </button>
            </div>
          </div>

          <form
            id="tire-finder-form"
            onSubmit={(e) => {
              e.preventDefault();
              onSearch();
            }}
            className="p-5 sm:p-6"
          >
            {/* Panel 1: Category, Size & Application */}
            {tab === 'facets' && (
              <div id="finder-panel-facets" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                <div className="lg:col-span-4">
                  <label htmlFor="finder-category" className={LABEL_CLASS}>
                    Product family
                  </label>
                  <select
                    id="finder-category"
                    value={finder.category}
                    onChange={(e) => onFinderChange('category', e.target.value)}
                    className={SELECT_CLASS}
                  >
                    {CATEGORY_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label htmlFor="finder-size" className={LABEL_CLASS}>
                    Tire size
                  </label>
                  <select
                    id="finder-size"
                    value={finder.size}
                    onChange={(e) => onFinderChange('size', e.target.value)}
                    className={SELECT_CLASS}
                  >
                    <option value="all">All available sizes</option>
                    {SIZE_OPTIONS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3">
                  <label htmlFor="finder-application" className={LABEL_CLASS}>
                    Axle or service
                  </label>
                  <select
                    id="finder-application"
                    value={finder.application}
                    onChange={(e) => onFinderChange('application', e.target.value)}
                    className={SELECT_CLASS}
                  >
                    {APPLICATION_OPTIONS.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-11 inline-flex items-center justify-center gap-2 bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                  >
                    <SearchIcon className="w-4 h-4" />
                    <span>Find tires</span>
                  </button>
                </div>
              </div>
            )}

            {/* Panel 2: Direct Model / SKU Lookup */}
            {tab === 'sku' && (
              <div id="finder-panel-sku" className="space-y-3">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
                  <div className="lg:col-span-10">
                    <label htmlFor="finder-keyword" className={LABEL_CLASS}>
                      Model name, supplier SKU, or tire size
                    </label>
                    <input
                      ref={keywordRef}
                      id="finder-keyword"
                      type="text"
                      value={finder.keyword}
                      onChange={(e) => onFinderChange('keyword', e.target.value)}
                      placeholder="Try FR610, FD405, REM-2, 1133781255, or 11R22.5"
                      className="w-full h-11 border border-palegray bg-palegray/25 px-3.5 text-sm text-navy placeholder:text-graphite/60 focus:outline-none focus:border-navy focus:bg-white"
                    />
                  </div>
                  <div className="lg:col-span-2">
                    <button
                      type="submit"
                      className="w-full h-11 inline-flex items-center justify-center bg-burnt hover:bg-burnt-hover text-white text-sm font-semibold transition-colors"
                    >
                      Lookup SKU
                    </button>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-graphite">Common models:</span>
                  {COMMON_MODELS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => onQuickLookup(m)}
                      className="px-2.5 py-1 bg-palegray/50 hover:bg-navy hover:text-white font-mono text-navy transition-colors"
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
