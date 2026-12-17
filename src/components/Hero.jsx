import HeroMock5 from './heroes/HeroMock5.jsx';
import HeroMock4 from './heroes/HeroMock4.jsx';
import HeroCinematic from './heroes/HeroCinematic.jsx';
import HeroTerminal from './heroes/HeroTerminal.jsx';
import HeroSplit from './heroes/HeroSplit.jsx';
import HeroMock3 from './heroes/HeroMock3.jsx';
import HeroSpecPlate from './heroes/HeroSpecPlate.jsx';
import HeroEditorialSplit from './heroes/HeroEditorialSplit.jsx';
import HeroBuyerWorkspace from './heroes/HeroBuyerWorkspace.jsx';
import HeroTradeBrief from './heroes/HeroTradeBrief.jsx';

// Hero dispatcher — variant is chosen from the floating Design Review panel.
export default function Hero({ variant, onOpenBasket, finderProps, onTerminalSearch, onFinderFieldLive }) {
  if (variant === 'specPlate') {
    return <HeroSpecPlate finderProps={finderProps} />;
  }
  if (variant === 'editorialSplit') {
    return <HeroEditorialSplit finderProps={finderProps} />;
  }
  if (variant === 'buyerWorkspace') {
    return <HeroBuyerWorkspace onOpenBasket={onOpenBasket} finderProps={finderProps} />;
  }
  if (variant === 'tradeBrief') {
    return <HeroTradeBrief onOpenBasket={onOpenBasket} finderProps={finderProps} />;
  }
  if (variant === 'mock3') {
    return <HeroMock3 finder={finderProps.finder} onFinderFieldLive={onFinderFieldLive} onSearch={finderProps.onSearch} />;
  }
  if (variant === 'mock4') {
    return <HeroMock4 onOpenBasket={onOpenBasket} finderProps={finderProps} />;
  }
  if (variant === 'cinematic') {
    return (
      <HeroCinematic
        onOpenBasket={onOpenBasket}
        finder={finderProps.finder}
        onFinderChange={finderProps.onFinderChange}
        onSearch={finderProps.onSearch}
        onReset={finderProps.onReset}
      />
    );
  }
  if (variant === 'terminal') {
    return <HeroTerminal onOpenBasket={onOpenBasket} onSearch={onTerminalSearch} onReset={finderProps.onReset} />;
  }
  if (variant === 'split') {
    return (
      <HeroSplit
        finder={finderProps.finder}
        onFinderChange={finderProps.onFinderChange}
        onSearch={finderProps.onSearch}
        onReset={finderProps.onReset}
      />
    );
  }
  return <HeroMock5 onOpenBasket={onOpenBasket} finderProps={finderProps} />;
}
