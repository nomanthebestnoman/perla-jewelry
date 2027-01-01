import { useState, useMemo } from 'react';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import { COLLECTION_META, type CollectionKey } from '../data/catalog';
import { useStore, getProductsByCollection } from './StoreContext';
import { ProductCard } from './ProductCard';

type SortMode = 'featured' | 'price-asc' | 'price-desc' | 'savings';

const FILTER_SHORTCUTS: { label: string; collection: CollectionKey }[] = [
  { label: 'All', collection: 'all' },
  { label: 'New Year Sale', collection: 'new-year-sale' },
  { label: 'Engagement', collection: 'engagement' },
  { label: 'Bands', collection: 'bands' },
  { label: 'Wedding Sets', collection: 'wedding-sets' },
  { label: 'Earrings', collection: 'earrings' },
  { label: 'Necklaces', collection: 'necklaces' },
  { label: 'Bracelets', collection: 'bracelets' },
  { label: 'Birthstone', collection: 'birthstone' },
  { label: 'Men', collection: 'men' },
];

export function CatalogView() {
  const { activeCollection, navigateToHome, navigateToCollection } = useStore();
  const [sortMode, setSortMode] = useState<SortMode>('featured');

  const meta = COLLECTION_META[activeCollection] ?? COLLECTION_META.all;

  const products = useMemo(() => {
    const base = getProductsByCollection(activeCollection);
    const list = [...base];
    switch (sortMode) {
      case 'price-asc':
        return list.sort((a, b) => a.salePrice - b.salePrice);
      case 'price-desc':
        return list.sort((a, b) => b.salePrice - a.salePrice);
      case 'savings':
        return list.sort(
          (a, b) =>
            (b.originalPrice - b.salePrice) / b.originalPrice -
            (a.originalPrice - a.salePrice) / a.originalPrice
        );
      default:
        return list;
    }
  }, [activeCollection, sortMode]);

  return (
    <main className="min-h-[65vh] bg-white">
      {/* Compact Editorial Category Header */}
      <section className="relative w-full h-[200px] sm:h-[240px] bg-[#3A030B] overflow-hidden">
        <img
          src={meta.heroImage}
          alt={meta.title}
          referrerPolicy="no-referrer"
          decoding="async"
          className="w-full h-full object-cover object-[70%_50%] opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2D0209]/95 via-[#4A040F]/80 to-[#4A040F]/35" />
        <div className="relative z-10 max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
          <button
            type="button"
            onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white mb-3 w-fit cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-serif text-[32px] sm:text-[42px] text-white font-normal leading-tight">
            {meta.title}
          </h1>
          <p className="text-[13px] sm:text-[15px] text-white/85 mt-1.5 max-w-xl leading-relaxed">
            {meta.subtitle}
          </p>
        </div>
      </section>

      {/* Filter & Sort Toolbar */}
      <div className="border-b border-neutral-200 bg-[#FAFAFA] sticky top-16 sm:top-[70px] z-30">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Interactive filter tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            {FILTER_SHORTCUTS.map((chip) => {
              const isActive = activeCollection === chip.collection;
              return (
                <button
                  key={chip.collection}
                  type="button"
                  onClick={() => navigateToCollection(chip.collection)}
                  className={`px-3 py-1.5 text-[11px] font-medium tracking-[0.06em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#6B0F1A] text-white'
                      : 'bg-white text-[#333333] border border-neutral-200 hover:border-[#6B0F1A] hover:text-[#6B0F1A]'
                  }`}
                >
                  {chip.label}
                </button>
              );
            })}
          </div>

          {/* Count + Sort */}
          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0 text-[12px]">
            <span className="text-[#777777] whitespace-nowrap tabular-nums">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </span>
            <div className="relative">
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Sort products"
                className="appearance-none bg-white border border-neutral-300 pl-3 pr-8 py-1.5 text-[12px] text-[#1A1A1A] outline-none focus:border-[#6B0F1A] cursor-pointer"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="savings">Biggest Savings</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#555555] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {products.length === 0 ? (
          <div className="py-16 text-center">
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2">
              No pieces currently in this collection
            </h2>
            <p className="text-sm text-[#777777] mb-6">
              Explore all 24 pieces in our New Year Sale edit.
            </p>
            <button
              type="button"
              onClick={() => navigateToCollection('all')}
              className="px-7 py-3 bg-[#6B0F1A] text-white text-[12px] uppercase tracking-[0.14em] font-semibold cursor-pointer"
            >
              View All Jewelry
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-9 sm:gap-y-11">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
