import ModelCard from './ModelCard.jsx';
import ModelsTable from './ModelsTable.jsx';
import CardEditorial from './cards/CardEditorial.jsx';
import CardSpecMatrix from './cards/CardSpecMatrix.jsx';
import CardHorizontal from './cards/CardHorizontal.jsx';
import CardBlueprint from './cards/CardBlueprint.jsx';
import { CARD_OPTIONS } from '../data/uiVariants.js';

const CARD_COMPONENTS = {
  current: ModelCard,
  editorial: CardEditorial,
  spec: CardSpecMatrix,
  horizontal: CardHorizontal,
  blueprint: CardBlueprint,
};

const POPULAR_SIZES = ['11R22.5', '295/75R22.5', '315/80R22.5', '23.5R25', 'ST235/85R16'];

// SECTION 3B: FEATURED VERIFIED MODELS (DUAL VIEW: VISUAL CARDS + COMPACT SKU MATRIX)
export default function FeaturedModels({
  list,
  filterLabel,
  catalogView,
  onSetCatalogView,
  compareIds,
  onToggleCompare,
  onOpenSpec,
  onAddToBasket,
  onQuickFilterSize,
  onResetFinder,
  onOpenBasket,
  cardDesign = 'current',
  onCardDesignChange,
}) {
  const viewBtnClass = (mode) =>
    catalogView === mode
      ? 'px-3.5 py-2 text-xs font-semibold bg-navy text-white transition-colors'
      : 'px-3.5 py-2 text-xs font-medium text-graphite hover:text-navy transition-colors';

  const cardHandlers = { onToggleCompare, onOpenSpec, onAddToBasket };
  const CardComponent = CARD_COMPONENTS[cardDesign] || ModelCard;

  const cardVarBtnClass = (value) =>
    cardDesign === value
      ? 'card-var-btn px-3 py-2 text-xs font-semibold bg-burnt text-white transition-colors border-l border-palegray first:border-l-0'
      : 'card-var-btn px-3 py-2 text-xs font-medium text-graphite hover:text-navy border-l border-palegray first:border-l-0 transition-colors';

  return (
    <section id="featured-models" className="py-16 lg:py-24 bg-palegray/45 border-y border-palegray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & View Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-navy tracking-tight">Featured verified models</h2>
            <p className="text-sm sm:text-base text-graphite mt-2">
              Representative parent models with sample size SKUs. Compare up to four models side-by-side or switch to the technical table for fast procurement scanning.
            </p>
          </div>

          {/* Dual View Toggle (Cards vs. Procurement Spec Matrix) */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Card Design Variant Switcher (cards mockup) */}
            <div className="inline-flex flex-wrap border border-palegray bg-white" role="group" aria-label="Card Design Variants">
              {CARD_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  id={`card-var-btn-${opt.value}`}
                  onClick={() => onCardDesignChange?.(opt.value)}
                  className={cardVarBtnClass(opt.value)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <div className="inline-flex border border-palegray bg-white p-0.5">
              <button type="button" id="view-btn-cards" onClick={() => onSetCatalogView('cards')} className={viewBtnClass('cards')}>
                Card view
              </button>
              <button type="button" id="view-btn-table" onClick={() => onSetCatalogView('table')} className={viewBtnClass('table')}>
                Technical table
              </button>
            </div>
          </div>
        </div>

        {/* Quick Size Filter Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-palegray">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-navy mr-1">Popular sizes:</span>
            {POPULAR_SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => onQuickFilterSize(size)}
                className="px-3 py-1.5 bg-white border border-palegray hover:border-navy font-mono text-xs text-navy transition-colors"
              >
                {size}
              </button>
            ))}
            <button
              type="button"
              onClick={onResetFinder}
              className="px-3 py-1.5 bg-navy text-white text-xs font-medium hover:bg-graphite transition-colors"
            >
              Show all
            </button>
          </div>

          {filterLabel && (
            <div id="active-filter-bar" className="flex items-center gap-3 text-xs">
              <span id="active-filter-label" className="px-2.5 py-1 bg-white border border-navy/25 text-navy font-medium">
                {filterLabel}
              </span>
              <button type="button" onClick={onResetFinder} className="font-semibold text-navy hover:underline">
                Clear
              </button>
            </div>
          )}
        </div>

        {/* View A: Visual Cards Grid */}
        {list.length > 0 && catalogView !== 'table' && (
          <div
            id="models-grid"
            className={cardDesign === 'horizontal' ? 'grid grid-cols-1 lg:grid-cols-2 gap-6' : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'}
          >
            {list.map((item) => (
              <CardComponent key={item.id} item={item} isCompared={compareIds.includes(item.id)} {...cardHandlers} />
            ))}
          </div>
        )}

        {/* View B: Compact B2B Technical Matrix */}
        {list.length > 0 && catalogView === 'table' && (
          <div id="models-table-wrap" className="bg-white border border-palegray overflow-x-auto">
            <ModelsTable list={list} compareIds={compareIds} {...cardHandlers} />
          </div>
        )}

        {/* Empty State (Action-Oriented per SKILL.md) */}
        {list.length === 0 && (
          <div id="models-empty" className="bg-white border border-palegray p-12 text-center max-w-xl mx-auto">
            <h3 className="font-display text-xl font-bold text-navy">No models match the active filters</h3>
            <p className="text-sm text-graphite mt-2 mb-6">
              Regional SKUs and industrial fitments outside this preview can be sourced directly. Clear your filters or request a custom quotation.
            </p>
            <div className="flex justify-center gap-3">
              <button
                type="button"
                onClick={onResetFinder}
                className="px-4 py-2.5 border border-navy text-navy text-xs font-semibold hover:bg-palegray/50"
              >
                Reset filters
              </button>
              <button type="button" onClick={onOpenBasket} className="px-5 py-2.5 bg-burnt hover:bg-burnt-hover text-white text-xs font-semibold">
                Submit general RFQ
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
