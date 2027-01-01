import { useState, useMemo, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, type CollectionKey } from '../data/catalog';
import { useStore } from './StoreContext';
import { JewelryImage } from './JewelryImage';

const QUICK_SEARCH_LINKS: { label: string; collection: CollectionKey }[] = [
  { label: 'Engagement Rings', collection: 'engagement' },
  { label: 'Eternity Bands', collection: 'bands-eternity' },
  { label: 'Sapphire & Emerald', collection: 'birthstone' },
  { label: 'Tennis Bracelets', collection: 'bracelets' },
  { label: 'Gift Guide', collection: 'gifts' },
  { label: 'New Year Sale', collection: 'new-year-sale' },
];

export function SearchOverlay() {
  const {
    searchOpen,
    setSearchOpen,
    displayPrice,
    setSelectedProduct,
    navigateToCollection,
  } = useStore();

  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.stoneDetails.toLowerCase().includes(q)
    );
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Search PERLA Jewelry"
    >
      {/* Dimmed Backdrop */}
      <button
        type="button"
        aria-label="Close search"
        onClick={() => setSearchOpen(false)}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      {/* Search Panel */}
      <div className="relative z-10 w-full bg-white shadow-2xl border-b border-neutral-200 animate-fade-in max-h-[85vh] flex flex-col">
        <div className="max-w-[1160px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 border-b-2 border-[#1A1A1A] pb-3">
            <Search className="w-5 h-5 text-[#6B0F1A] shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search rings, sapphire bracelets, eternity bands, cross pendants..."
              className="w-full text-base sm:text-lg bg-transparent outline-none text-[#1A1A1A] placeholder:text-[#999999]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-medium text-[#777777] hover:text-[#1A1A1A] px-2 cursor-pointer whitespace-nowrap"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search overlay"
              className="w-9 h-9 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Category Links */}
          <div className="flex items-center gap-x-5 gap-y-2 flex-wrap pt-4 pb-2 text-[12px]">
            <span className="text-[#777777] font-medium uppercase tracking-[0.12em] text-[10px]">
              Popular:
            </span>
            {QUICK_SEARCH_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => navigateToCollection(link.collection)}
                className="text-[#333333] hover:text-[#6B0F1A] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Live Results */}
          <div className="overflow-y-auto pt-4 mt-2 border-t border-neutral-100">
            <div className="flex items-center justify-between mb-4">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#777777] font-medium">
                {query.trim()
                  ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for "${query.trim()}"`
                  : 'Trending Pieces'}
              </p>
              <button
                type="button"
                onClick={() => navigateToCollection('all')}
                className="inline-flex items-center gap-1 text-[12px] font-medium text-[#6B0F1A] hover:underline cursor-pointer"
              >
                <span>View All 24 Pieces</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {matches.length === 0 ? (
              <div className="py-12 text-center">
                <p className="font-serif text-xl text-[#1A1A1A] mb-2">
                  No jewelry matched your search
                </p>
                <p className="text-sm text-[#777777]">
                  Try searching for &ldquo;sapphire&rdquo;, &ldquo;eternity&rdquo;, &ldquo;emerald&rdquo;, or &ldquo;tennis&rdquo;.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pb-2">
                {matches.slice(0, 12).map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setSelectedProduct(product);
                    }}
                    className="group text-left cursor-pointer flex flex-col"
                  >
                    <div className="aspect-square w-full bg-[#F8F8F8] mb-2 overflow-hidden">
                      <JewelryImage media={product.media} className="w-full h-full" />
                    </div>
                    <p className="text-[12px] font-medium text-[#1A1A1A] group-hover:text-[#6B0F1A] line-clamp-2 leading-snug mb-1">
                      {product.title}
                    </p>
                    <div className="flex items-center gap-2 text-[12px] tabular-nums">
                      <span className="font-semibold text-[#6B0F1A]">
                        {displayPrice(product.salePrice)}
                      </span>
                      <span className="line-through text-[#777777] text-[11px]">
                        {displayPrice(product.originalPrice)}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
