import { Fragment, useRef, useState } from 'react';
import { TIRE_MODELS } from './data/catalog.js';
import ThemeSwitcher from './components/ThemeSwitcher.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProductFamilies from './components/ProductFamilies.jsx';
import FeaturedModels from './components/FeaturedModels.jsx';
import SectorExplorer from './components/SectorExplorer.jsx';
import ExportWorkflow from './components/ExportWorkflow.jsx';
import Resources from './components/Resources.jsx';
import CtaBand from './components/CtaBand.jsx';
import Footer from './components/Footer.jsx';
import FooterMock6 from './components/FooterMock6.jsx';
import CompareTray from './components/CompareTray.jsx';
import Toasts from './components/Toasts.jsx';
import CompareModal from './components/modals/CompareModal.jsx';
import SpecModal from './components/modals/SpecModal.jsx';
import BasketModal from './components/modals/BasketModal.jsx';
import DealerModal from './components/modals/DealerModal.jsx';
import { DEFAULT_UI_VARIANT } from './data/uiVariants.js';
import CategoryMatrix from './components/variants/CategoryMatrix.jsx';
import SectorStrip from './components/variants/SectorStrip.jsx';
import FindBySize from './components/variants/FindBySize.jsx';
import ComparePreviewSection from './components/variants/ComparePreviewSection.jsx';
import WhyWorkWithUs from './components/variants/WhyWorkWithUs.jsx';
import UtilityBar from './components/UtilityBar.jsx';
import SectorCardsNavy from './components/variants/SectorCardsNavy.jsx';
import ApplicationExplorer6 from './components/variants/ApplicationExplorer6.jsx';
import GlobalSupply from './components/variants/GlobalSupply.jsx';
import GlobalSupplyNetwork from './components/variants/GlobalSupplyNetwork.jsx';
import CategoryQuickStrip from './components/variants/CategoryQuickStrip.jsx';
import CategoryEditorialIndex from './components/variants/CategoryEditorialIndex.jsx';
import SectorDirectory from './components/variants/SectorDirectory.jsx';
import ExportWorkflowCards from './components/variants/ExportWorkflowCards.jsx';
import CtaBandDark from './components/variants/CtaBandDark.jsx';

const EMPTY_FINDER = { keyword: '', category: 'all', size: 'all', application: 'all' };

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function App() {
  // ---- Toasts ----
  const toastIdRef = useRef(0);
  const [toasts, setToasts] = useState([]);
  const showToast = (message) => {
    const id = ++toastIdRef.current;
    setToasts((prev) => [...prev, { id, message, fading: false }]);
    setTimeout(() => setToasts((prev) => prev.map((t) => (t.id === id ? { ...t, fading: true } : t))), 3600);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3900);
  };

  // ---- Catalog filtering ----
  const [finder, setFinder] = useState(EMPTY_FINDER);
  const [filteredList, setFilteredList] = useState(TIRE_MODELS);
  const [filterLabel, setFilterLabel] = useState(null);
  const [catalogView, setCatalogView] = useState('cards');

  const applyCatalogFilters = (keyword, cat, size, app) => {
    const kw = keyword || '';
    const norm = kw.toLowerCase().replace(/\s+/g, '');
    const filtered = TIRE_MODELS.filter((item) => {
      const matchKeyword =
        !norm ||
        item.model.toLowerCase().replace(/\s+/g, '').includes(norm) ||
        item.sku.toLowerCase().includes(norm) ||
        item.size.toLowerCase().replace(/\s+/g, '').includes(norm) ||
        item.appLabel.toLowerCase().includes(kw.toLowerCase());
      const matchCat = cat === 'all' || item.category === cat;
      const matchSize = size === 'all' || item.size === size;
      const matchApp = app === 'all' || item.application === app;
      return matchKeyword && matchCat && matchSize && matchApp;
    });

    setFilteredList(filtered);

    if (!kw && cat === 'all' && size === 'all' && app === 'all') {
      setFilterLabel(null);
    } else {
      const parts = [];
      if (kw) parts.push(`"${kw}"`);
      if (cat !== 'all') parts.push(cat);
      if (size !== 'all') parts.push(size);
      if (app !== 'all') parts.push(app);
      setFilterLabel(`${parts.join(', ')} (${filtered.length} found)`);
    }
  };

  const handleFinderSearch = () => {
    applyCatalogFilters(finder.keyword.trim(), finder.category, finder.size, finder.application);
    scrollToId('featured-models');
  };

  const quickFilterCategory = (cat) => {
    setFinder({ keyword: '', category: cat, size: 'all', application: 'all' });
    applyCatalogFilters('', cat, 'all', 'all');
    scrollToId('featured-models');
  };

  const quickFilterSize = (size) => {
    setFinder({ keyword: '', category: 'all', size, application: 'all' });
    applyCatalogFilters('', 'all', size, 'all');
    scrollToId('featured-models');
  };

  const quickFilterApp = (app) => {
    setFinder({ keyword: '', category: 'all', size: 'all', application: app });
    applyCatalogFilters('', 'all', 'all', app);
    scrollToId('featured-models');
  };

  const resetFinder = () => {
    setFinder(EMPTY_FINDER);
    applyCatalogFilters('', 'all', 'all', 'all');
  };

  const quickLookupModel = (modelName) => {
    setFinder({ keyword: modelName, category: 'all', size: 'all', application: 'all' });
    applyCatalogFilters(modelName, 'all', 'all', 'all');
    scrollToId('featured-models');
  };

  // ---- Sector explorer ----
  const [sectorIndex, setSectorIndex] = useState(0);
  const selectSector = (index, scrollIntoView = false) => {
    setSectorIndex(index);
    if (scrollIntoView) scrollToId('sectors');
  };

  // ---- Compare (up to 4 models) ----
  const [compareIds, setCompareIds] = useState([]);
  const toggleCompare = (id) => {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter((c) => c !== id));
    } else {
      if (compareIds.length >= 4) {
        showToast('Comparison limit reached: select up to 4 models.');
        return;
      }
      setCompareIds([...compareIds, id]);
    }
  };
  const clearCompare = () => setCompareIds([]);

  // ---- Modals ----
  const [compareOpen, setCompareOpen] = useState(false);
  const [specId, setSpecId] = useState(null);
  const [basketOpen, setBasketOpen] = useState(false);
  const [dealerOpen, setDealerOpen] = useState(false);

  const openCompareModal = () => {
    if (compareIds.length < 2) {
      showToast('Select at least 2 models to compare side-by-side.');
      return;
    }
    setCompareOpen(true);
  };

  // ---- Inquiry basket ----
  const [basket, setBasket] = useState([{ id: 'fr610', model: 'FR610', sku: '1133781255', size: '11R22.5', qty: 20 }]);

  const addToBasket = (id) => {
    const product = TIRE_MODELS.find((m) => m.id === id);
    if (!product) return;
    setBasket((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing) return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + 10 } : i));
      return [...prev, { id: product.id, model: product.model, sku: product.sku, size: product.size, qty: 20 }];
    });
    showToast(`Added Double Coin ${product.model} (${product.size}) to inquiry basket.`);
  };

  const updateBasketQty = (index, val) => {
    const parsed = parseInt(val, 10);
    if (parsed > 0) setBasket((prev) => prev.map((item, i) => (i === index ? { ...item, qty: parsed } : item)));
  };

  const removeBasketItem = (index) => setBasket((prev) => prev.filter((_, i) => i !== index));

  const submitRfqForm = () => {
    const rfqRef = 'RFQ-' + Math.floor(100000 + Math.random() * 900000);
    setBasketOpen(false);
    showToast(`Quotation request ${rfqRef} logged. Acknowledgement sent.`);
  };

  const submitDealerForm = () => {
    setDealerOpen(false);
    showToast('Partnership application received and assigned to the export desk.');
  };

  // ---- UI-testing variants (floating panel; also settable via URL params, e.g. ?hero=split&font=inter&palette=0) ----
  const [uiVariant, setUiVariant] = useState(() => {
    const p = new URLSearchParams(window.location.search);
    return {
      ...DEFAULT_UI_VARIANT,
      hero: p.get('hero') || DEFAULT_UI_VARIANT.hero,
      families: p.get('families') || DEFAULT_UI_VARIANT.families,
      footer: p.get('footer') || DEFAULT_UI_VARIANT.footer,
      workflow: p.get('workflow') || DEFAULT_UI_VARIANT.workflow,
      ctaBand: p.get('cta') || DEFAULT_UI_VARIANT.ctaBand,
      rfq: p.get('rfq') || DEFAULT_UI_VARIANT.rfq,
      cardDesign: p.get('card') || DEFAULT_UI_VARIANT.cardDesign,
      sectors: p.get('sectors') || DEFAULT_UI_VARIANT.sectors,
      findBySize: p.get('findBySize') === '1' || DEFAULT_UI_VARIANT.findBySize,
      compareSection: p.get('compareSection') === '1' || DEFAULT_UI_VARIANT.compareSection,
      whyUs: p.get('whyUs') === '1' || DEFAULT_UI_VARIANT.whyUs,
      utilityBar: p.get('utilityBar') === '1' || DEFAULT_UI_VARIANT.utilityBar,
      globalSupply: p.get('globalSupply') === '1' || DEFAULT_UI_VARIANT.globalSupply,
    };
  });
  const onUiVariantChange = (patch) => setUiVariant((prev) => ({ ...prev, ...patch }));

  // Mock 6 terminal hero submit: keyword = size/SKU text, size filter = all
  const handleTerminalSearch = (keyword, cat, app) => {
    setFinder({ keyword, category: cat, size: 'all', application: app });
    applyCatalogFilters(keyword, cat, 'all', app);
    scrollToId('featured-models');
  };

  // Mock 6 preset comparison (FR610 + FD405 + REM-2)
  const openPresetCompare = () => {
    setCompareIds(['fr610', 'fd405', 'rem2']);
    setCompareOpen(true);
  };

  // Mock 6 "Browse All Sizes": reset filters, switch to table view, scroll up
  const browseAllSizes = () => {
    resetFinder();
    setCatalogView('table');
    scrollToId('featured-models');
  };

  // Mock 3 finder filters live on change (no submit needed)
  const handleFinderFieldLive = (field, value) => {
    const next = { ...finder, [field]: value };
    setFinder(next);
    applyCatalogFilters(next.keyword, next.category, next.size, next.application);
  };

  const finderProps = {
    finder,
    onFinderChange: (field, value) => setFinder((prev) => ({ ...prev, [field]: value })),
    onSearch: handleFinderSearch,
    onReset: resetFinder,
    onQuickLookup: quickLookupModel,
  };

  return (
    <div className="bg-pagebg text-graphite font-sans antialiased selection:bg-burnt selection:text-white">
      <Toasts toasts={toasts} />

      {uiVariant.utilityBar && <UtilityBar />}

      <Header
        basketCount={basket.length}
        onOpenBasket={() => setBasketOpen(true)}
        onQuickFilterCategory={quickFilterCategory}
        onSelectSector={selectSector}
      />

      <main id="top">
        <Hero
          variant={uiVariant.hero}
          onOpenBasket={() => setBasketOpen(true)}
          finderProps={finderProps}
          onTerminalSearch={handleTerminalSearch}
          onFinderFieldLive={handleFinderFieldLive}
        />

        {(uiVariant.sectionOrder || DEFAULT_UI_VARIANT.sectionOrder).map((sectionKey) => {
          switch (sectionKey) {
            case 'families':
              return (
                <Fragment key="families">
                  {uiVariant.families === 'matrix4' ? (
                    <CategoryMatrix onQuickFilterCategory={quickFilterCategory} />
                  ) : uiVariant.families === 'quickStrip' ? (
                    <CategoryQuickStrip onQuickFilterCategory={quickFilterCategory} />
                  ) : uiVariant.families === 'editorialIndex' ? (
                    <CategoryEditorialIndex onQuickFilterCategory={quickFilterCategory} />
                  ) : (
                    <ProductFamilies
                      onQuickFilterCategory={quickFilterCategory}
                      onQuickFilterApp={quickFilterApp}
                      onResetFinder={resetFinder}
                    />
                  )}
                </Fragment>
              );
            case 'models':
              return (
                <FeaturedModels
                  key="models"
                  list={filteredList}
                  filterLabel={filterLabel}
                  catalogView={catalogView}
                  onSetCatalogView={setCatalogView}
                  compareIds={compareIds}
                  onToggleCompare={toggleCompare}
                  onOpenSpec={setSpecId}
                  onAddToBasket={addToBasket}
                  onQuickFilterSize={quickFilterSize}
                  onResetFinder={resetFinder}
                  onOpenBasket={() => setBasketOpen(true)}
                  cardDesign={uiVariant.cardDesign}
                  onCardDesignChange={(value) => {
                    // Mock 6 setCardVariant forces card view
                    onUiVariantChange({ cardDesign: value });
                    setCatalogView('cards');
                  }}
                />
              );
            case 'findBySize':
              return uiVariant.findBySize ? (
                <FindBySize key="findBySize" onQuickFilterSize={quickFilterSize} onBrowseAll={browseAllSizes} />
              ) : null;
            case 'compareSection':
              return uiVariant.compareSection ? (
                <ComparePreviewSection key="compareSection" onPresetCompare={openPresetCompare} />
              ) : null;
            case 'sectors':
              return (
                <Fragment key="sectors">
                  {uiVariant.sectors === 'strip5' ? (
                    <SectorStrip onQuickFilterApp={quickFilterApp} />
                  ) : uiVariant.sectors === 'navyCards' ? (
                    <SectorCardsNavy onQuickFilterApp={quickFilterApp} />
                  ) : uiVariant.sectors === 'explorer6' ? (
                    <ApplicationExplorer6 onQuickFilterApp={(app) => (app === 'all' ? resetFinder() : quickFilterApp(app))} />
                  ) : uiVariant.sectors === 'directory' ? (
                    <SectorDirectory onQuickFilterApp={quickFilterApp} />
                  ) : (
                    <SectorExplorer sectorIndex={sectorIndex} onSelectSector={selectSector} onQuickFilterApp={quickFilterApp} />
                  )}
                </Fragment>
              );
            case 'whyUs':
              return uiVariant.whyUs ? <WhyWorkWithUs key="whyUs" /> : null;
            case 'globalSupply':
              return uiVariant.globalSupply ? (
                uiVariant.globalSupplyLayout === 'network' ? (
                  <GlobalSupplyNetwork key="globalSupply" onOpenBasket={() => setBasketOpen(true)} />
                ) : (
                  <GlobalSupply key="globalSupply" onOpenBasket={() => setBasketOpen(true)} />
                )
              ) : null;
            case 'workflow':
              return (
                <Fragment key="workflow">
                  {uiVariant.workflow === 'cards5' ? <ExportWorkflowCards /> : <ExportWorkflow />}
                </Fragment>
              );
            case 'resources':
              return <Resources key="resources" showToast={showToast} onOpenDealer={() => setDealerOpen(true)} />;
            case 'ctaBand':
              return (
                <Fragment key="ctaBand">
                  {uiVariant.ctaBand === 'dark' ? (
                    <CtaBandDark onOpenBasket={() => setBasketOpen(true)} />
                  ) : (
                    <CtaBand onOpenBasket={() => setBasketOpen(true)} />
                  )}
                </Fragment>
              );
            default:
              return null;
          }
        })}
      </main>

      {uiVariant.footer === 'mock6' ? (
        <FooterMock6 onQuickFilterCategory={quickFilterCategory} showToast={showToast} />
      ) : (
        <Footer
          onQuickFilterCategory={quickFilterCategory}
          onResetFinder={resetFinder}
          onOpenDealer={() => setDealerOpen(true)}
          onOpenBasket={() => setBasketOpen(true)}
          showToast={showToast}
        />
      )}

      <CompareTray
        compareIds={compareIds}
        onToggleCompare={toggleCompare}
        onClearCompare={clearCompare}
        onOpenCompare={openCompareModal}
      />

      <ThemeSwitcher showToast={showToast} uiVariant={uiVariant} onUiVariantChange={onUiVariantChange} raised={compareIds.length > 0} />

      <CompareModal open={compareOpen} compareIds={compareIds} onClose={() => setCompareOpen(false)} onAddToBasket={addToBasket} />
      <SpecModal modelId={specId} onClose={() => setSpecId(null)} onAddToBasket={addToBasket} />
      <BasketModal
        open={basketOpen}
        basket={basket}
        onClose={() => setBasketOpen(false)}
        onUpdateQty={updateBasketQty}
        onRemoveItem={removeBasketItem}
        onSubmit={submitRfqForm}
        rfqMode={uiVariant.rfq}
      />
      <DealerModal open={dealerOpen} onClose={() => setDealerOpen(false)} onSubmit={submitDealerForm} />
    </div>
  );
}
