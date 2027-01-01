import { Menu, Search, ShoppingBag } from 'lucide-react';
import { useStore } from './StoreContext';

export function Header() {
  const {
    navigateToHome,
    navigateToCollection,
    setMenuOpen,
    setSearchOpen,
    setCartOpen,
    cartCount,
    applyPromoCode,
  } = useStore();

  return (
    <>
      {/* Top Announcement Bars (scrolls naturally so sticky height stays slim on mobile) */}
      <div className="w-full">
        <button
          type="button"
          onClick={() => navigateToCollection('new-year-sale')}
          className="w-full bg-[#6B0F1A] hover:bg-[#530912] transition-colors text-white text-center px-3 py-2 text-[10px] sm:text-[11px] font-medium tracking-[0.12em] uppercase leading-snug cursor-pointer"
        >
          <span>NEW YEAR SALE</span>
          <span className="mx-2 opacity-60">|</span>
          <span
            onClick={(e) => {
              e.stopPropagation();
              applyPromoCode('NY10');
            }}
            className="underline decoration-white/40 underline-offset-2 hover:decoration-white"
            title="Click to apply NY10"
          >
            10% OFF ANY ORDER — CODE: NY10
          </span>
          <span className="mx-2 opacity-60">|</span>
          <span
            onClick={(e) => {
              e.stopPropagation();
              applyPromoCode('NY50');
            }}
            className="underline decoration-white/40 underline-offset-2 hover:decoration-white"
            title="Click to apply NY50"
          >
            50% OFF BUY 1 GET 1 — CODE: NY50
          </span>
        </button>
        <div className="w-full bg-[#111111] text-white text-center px-3 py-1.5 text-[10px] tracking-[0.18em] uppercase font-medium">
          FREE SHIPPING &amp; 60-DAY RETURNS
        </div>
      </div>

      {/* Sticky Main Header */}
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-neutral-200/80">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-4">
          {/* Left Controls */}
          <div className="flex items-center gap-1 sm:gap-2 min-w-[84px]">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A] rounded-sm"
            >
              <Menu className="w-5 h-5 stroke-[1.6]" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search jewelry"
              className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A] rounded-sm"
            >
              <Search className="w-[19px] h-[19px] stroke-[1.6]" />
            </button>
          </div>

          {/* Center Brand Logo */}
          <button
            type="button"
            onClick={navigateToHome}
            aria-label="PERLA Jewelry Home"
            className="flex flex-col items-center justify-center group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A] px-2 py-1 rounded-sm"
          >
            <span className="font-serif text-[23px] sm:text-[26px] font-semibold tracking-[0.28em] text-[#1A1A1A] group-hover:text-[#6B0F1A] transition-colors leading-none pl-[0.28em]">
              PERLA
            </span>
            <span className="text-[8px] sm:text-[9px] font-sans font-medium tracking-[0.42em] text-[#777777] mt-1 leading-none pl-[0.42em]">
              JEWELRY
            </span>
          </button>

          {/* Right Cart Trigger */}
          <div className="flex items-center justify-end min-w-[84px]">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A] rounded-sm"
            >
              <ShoppingBag className="w-[20px] h-[20px] stroke-[1.6]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#6B0F1A] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
