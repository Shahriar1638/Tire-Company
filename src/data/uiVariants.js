// Design-review variant registry for the floating Design Review panel.
// Internal `value` keys are preserved for URL deep-links (?hero=mock5, etc.),
// while `label`s use plain, client-friendly design names.

export const HERO_OPTIONS = [
  { value: 'mock5', label: 'Widescreen · Tabbed Dock' },
  { value: 'mock4', label: 'Widescreen · Eyebrow Slides' },
  { value: 'split', label: 'Split · Embedded Finder' },
  { value: 'cinematic', label: 'Cinematic · Overlapping Finder' },
  { value: 'terminal', label: 'Technical · Step-by-Step' },
  { value: 'mock3', label: '60/40 Split · Live Counter' },
  { value: 'specPlate', label: 'Engineering · Spec Plate' },
  { value: 'editorialSplit', label: 'Editorial · 5/7 Photo Split' },
  { value: 'buyerWorkspace', label: 'Buyer-First · Finder Workspace' },
  { value: 'tradeBrief', label: 'Global Trade · Export Params' },
];

export const WORKFLOW_OPTIONS = [
  { value: 'dark', label: 'Dark Process Track' },
  { value: 'cards5', label: '5-Step Card Grid' },
];

export const CTA_OPTIONS = [
  { value: 'light', label: 'Light Split Card' },
  { value: 'dark', label: 'Dark Full-Width Band' },
];

export const RFQ_OPTIONS = [
  { value: 'toast', label: 'Pop-up Toast Notice' },
  { value: 'banner', label: 'In-Modal Confirmation' },
];

export const FAMILY_OPTIONS = [
  { value: 'asymmetric', label: 'Asymmetric Feature Grid' },
  { value: 'matrix4', label: '4-Column Category Matrix' },
  { value: 'quickStrip', label: '4-Column Quick-Jump Strip' },
  { value: 'editorialIndex', label: 'Lead + Editorial Index' },
];

export const SECTOR_OPTIONS = [
  { value: 'explorer', label: 'Interactive Split Explorer' },
  { value: 'explorer6', label: '6-Application Explorer' },
  { value: 'strip5', label: '5-Column Sector Strip' },
  { value: 'navyCards', label: 'Dark Navy Sector Cards' },
  { value: 'directory', label: '2-Column Spec Directory' },
];

export const GLOBAL_SUPPLY_OPTIONS = [
  { value: 'editorial', label: 'Editorial Split' },
  { value: 'network', label: 'Enterprise Trade Network' },
];

export const FOOTER_OPTIONS = [
  { value: 'mock5', label: 'Standard Disclosure Footer' },
  { value: 'mock6', label: 'Catalog & Trade-Desk Footer' },
];

// Optional sections that can be toggled on or off in the page flow.
export const EXTRA_SECTION_OPTIONS = [
  { key: 'utilityBar', label: 'Top Operator Notice Bar' },
  { key: 'findBySize', label: 'Find Tires by Size Grid' },
  { key: 'compareSection', label: 'Side-by-Side Compare Preview' },
  { key: 'whyUs', label: 'Why Work With Us' },
  { key: 'globalSupply', label: 'Global Supply & Sourcing' },
];

// Product-card designs for the catalog grid.
export const CARD_OPTIONS = [
  { value: 'current', label: 'Standard' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'spec', label: 'Spec Matrix' },
  { value: 'horizontal', label: 'Horizontal' },
  { value: 'blueprint', label: 'Blueprint' },
];

export const DEFAULT_SECTION_ORDER = [
  'families',
  'models',
  'findBySize',
  'compareSection',
  'sectors',
  'whyUs',
  'globalSupply',
  'workflow',
  'resources',
  'ctaBand',
];

export const AUDIENCE_PRESETS = [
  {
    id: 'default',
    label: 'Default (Current)',
    audience: 'General B2B Visitors',
    description: 'Standard catalog-first flow with core sections enabled.',
    order: DEFAULT_SECTION_ORDER,
    toggles: { findBySize: false, compareSection: false, whyUs: false, globalSupply: false },
  },
  {
    id: 'engineering',
    label: 'Fleet Engineers & Specifiers',
    audience: 'Technical & Maintenance Teams',
    description: 'Prioritizes tire sizes, specs, side-by-side comparison, and technical docs.',
    order: ['families', 'findBySize', 'models', 'compareSection', 'sectors', 'resources', 'whyUs', 'globalSupply', 'workflow', 'ctaBand'],
    toggles: { findBySize: true, compareSection: true, whyUs: true, globalSupply: true },
  },
  {
    id: 'procurement',
    label: 'Procurement & Fleet Buyers',
    audience: 'Purchasing Managers',
    description: 'Fast path from featured models and sizes straight to the ordering workflow.',
    order: ['families', 'models', 'findBySize', 'sectors', 'compareSection', 'workflow', 'whyUs', 'globalSupply', 'resources', 'ctaBand'],
    toggles: { findBySize: true, compareSection: true, whyUs: true, globalSupply: true },
  },
  {
    id: 'importers',
    label: 'Global Importers & Distributors',
    audience: 'Container & Export Buyers',
    description: 'Leads with global supply and container export capability before the catalog.',
    order: ['families', 'globalSupply', 'sectors', 'models', 'findBySize', 'compareSection', 'whyUs', 'workflow', 'resources', 'ctaBand'],
    toggles: { findBySize: true, compareSection: true, whyUs: true, globalSupply: true },
  },
  {
    id: 'applications',
    label: 'Application-First (Balanced)',
    audience: 'Vehicle & Duty Browsers',
    description: 'Starts with vehicle/terrain applications before models, sizes, and trust.',
    order: ['families', 'sectors', 'models', 'findBySize', 'compareSection', 'whyUs', 'globalSupply', 'workflow', 'resources', 'ctaBand'],
    toggles: { findBySize: true, compareSection: true, whyUs: true, globalSupply: true },
  },
  {
    id: 'executive',
    label: 'Brand & Executive Overview',
    audience: 'Executive Decision-Makers',
    description: 'Highlights global supply scale alongside applications and catalog.',
    order: ['families', 'sectors', 'models', 'findBySize', 'compareSection', 'globalSupply', 'whyUs', 'workflow', 'resources', 'ctaBand'],
    toggles: { findBySize: true, compareSection: true, whyUs: true, globalSupply: true },
  },
];

export const DEFAULT_UI_VARIANT = {
  audiencePreset: 'default',
  sectionOrder: DEFAULT_SECTION_ORDER,
  hero: 'mock5',
  families: 'asymmetric',
  sectors: 'explorer',
  footer: 'mock5',
  workflow: 'dark',
  ctaBand: 'light',
  rfq: 'toast',
  utilityBar: false,
  findBySize: false,
  compareSection: false,
  whyUs: false,
  globalSupply: false,
  globalSupplyLayout: 'editorial',
  cardDesign: 'current',
};
