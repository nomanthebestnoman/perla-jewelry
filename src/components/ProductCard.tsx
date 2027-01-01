import { ShoppingBag } from 'lucide-react';
import type { Product } from '../data/catalog';
import { useStore } from './StoreContext';
import { JewelryImage } from './JewelryImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { displayPrice, setSelectedProduct, addToCart } = useStore();

  const savingsPct = Math.round(
    ((product.originalPrice - product.salePrice) / product.originalPrice) * 100
  );

  return (
    <article className="group flex flex-col bg-white transition-transform duration-200 ease-out hover:-translate-y-0.5">
      {/* Image Container */}
      <div className="relative aspect-square w-full bg-[#F8F8F8] overflow-hidden">
        <button
          type="button"
          onClick={() => setSelectedProduct(product)}
          className="block w-full h-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6B0F1A]"
          aria-label={`View details for ${product.title}`}
        >
          <JewelryImage media={product.media} className="w-full h-full" />
        </button>

        {/* Single quiet corner tag matching requested NEW YEAR / CLEARANCE burgundy badge */}
        {product.badge && (
          <span className="absolute top-2.5 left-2.5 bg-[#6B0F1A] text-white text-[9px] sm:text-[10px] font-semibold tracking-[0.12em] uppercase px-2 py-1 leading-none pointer-events-none">
            {product.badge}
          </span>
        )}

        {/* Quick Add Button (always accessible on touch, reveals smoothly on desktop hover) */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            addToCart(product, product.sizes[0], product.metals[0], 1, '', true);
          }}
          aria-label={`Quick add ${product.title} to bag`}
          className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 bg-white/95 hover:bg-[#6B0F1A] text-[#1A1A1A] hover:text-white shadow-sm px-2.5 py-2 sm:px-3 text-[10px] font-semibold tracking-[0.1em] uppercase transition-all duration-200 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 lg:translate-y-1 lg:group-hover:translate-y-0 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5 stroke-[1.7]" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>

      {/* Product Metadata */}
      <button
        type="button"
        onClick={() => setSelectedProduct(product)}
        className="pt-3 pb-2 text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A]"
      >
        <span className="text-[10px] uppercase tracking-[0.12em] text-[#777777] mb-1">
          {product.categoryLabel}
        </span>
        <h3 className="text-[13px] sm:text-[14px] font-medium text-[#1A1A1A] group-hover:text-[#6B0F1A] transition-colors leading-snug line-clamp-2 min-h-[2.45em]">
          {product.title}
        </h3>
        <div className="mt-auto pt-2 flex items-baseline gap-2 flex-wrap tabular-nums">
          <span className="text-[14px] sm:text-[15px] font-semibold text-[#6B0F1A]">
            {displayPrice(product.salePrice)}
          </span>
          <span className="text-[12px] text-[#777777] line-through">
            {displayPrice(product.originalPrice)}
          </span>
          {savingsPct > 0 && (
            <span className="text-[10px] font-medium text-[#6B0F1A]/85 ml-auto hidden sm:inline">
              -{savingsPct}%
            </span>
          )}
        </div>
      </button>
    </article>
  );
}
