import { useState, useEffect } from 'react';
import { X, Star, Truck, ShieldCheck, RotateCcw, ShoppingBag } from 'lucide-react';
import { useStore } from './StoreContext';
import { JewelryImage } from './JewelryImage';

export function ProductModal() {
  const { selectedProduct, setSelectedProduct, displayPrice, addToCart } = useStore();
  const [size, setSize] = useState('');
  const [metal, setMetal] = useState('');
  const [engraving, setEngraving] = useState('');
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setSize(selectedProduct.sizes[0] ?? 'Standard');
      setMetal(selectedProduct.metals[0] ?? 'Platinum Finish');
      setEngraving('');
      setQty(1);
    }
  }, [selectedProduct]);

  if (!selectedProduct) return null;

  const savings = selectedProduct.originalPrice - selectedProduct.salePrice;
  const savingsPct = Math.round((savings / selectedProduct.originalPrice) * 100);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={selectedProduct.title}
    >
      <button
        type="button"
        aria-label="Close product details"
        onClick={() => setSelectedProduct(null)}
        className="fixed inset-0 bg-black/55 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[920px] max-h-[92vh] bg-white shadow-2xl overflow-y-auto grid grid-cols-1 md:grid-cols-2 animate-modal-up">
        <button
          type="button"
          onClick={() => setSelectedProduct(null)}
          aria-label="Close modal"
          className="absolute top-3 right-3 z-20 w-9 h-9 bg-white/95 hover:bg-[#6B0F1A] text-[#1A1A1A] hover:text-white flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-5 h-5 stroke-[1.6]" />
        </button>

        {/* Left Image */}
        <div className="relative aspect-square md:aspect-auto md:min-h-[500px] bg-[#F8F8F8] overflow-hidden">
          <JewelryImage media={selectedProduct.media} className="w-full h-full" hoverZoom={false} />
          {selectedProduct.badge && (
            <span className="absolute top-4 left-4 bg-[#6B0F1A] text-white text-[10px] font-semibold tracking-[0.14em] uppercase px-2.5 py-1">
              {selectedProduct.badge}
            </span>
          )}
        </div>

        {/* Right Purchase Module */}
        <div className="p-6 sm:p-8 flex flex-col">
          <div className="flex items-center gap-2 text-[11px] text-[#777777] uppercase tracking-[0.14em] mb-1.5">
            <span>{selectedProduct.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 normal-case tracking-normal text-[#1A1A1A] font-medium">
              <Star className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]" />
              {selectedProduct.rating.toFixed(1)}
              <span className="text-[#777777]">({selectedProduct.reviewCount})</span>
            </span>
          </div>

          <h2 className="font-serif text-[24px] sm:text-[28px] text-[#1A1A1A] leading-snug">
            {selectedProduct.title}
          </h2>

          <div className="mt-3 flex items-baseline gap-3 tabular-nums">
            <span className="text-[22px] font-semibold text-[#6B0F1A]">
              {displayPrice(selectedProduct.salePrice)}
            </span>
            <span className="text-[15px] text-[#777777] line-through">
              {displayPrice(selectedProduct.originalPrice)}
            </span>
            <span className="text-[11px] font-semibold text-[#6B0F1A]">
              Save {savingsPct}%
            </span>
          </div>

          <p className="mt-4 text-[13px] sm:text-[14px] text-[#444444] leading-relaxed">
            {selectedProduct.description}
          </p>

          {/* Specs */}
          <div className="mt-4 py-3 border-y border-neutral-100 space-y-1 text-[12px] text-[#555555]">
            <p>
              <strong className="text-[#1A1A1A]">Materials:</strong> {selectedProduct.materials}
            </p>
            <p>
              <strong className="text-[#1A1A1A]">Stones:</strong> {selectedProduct.stoneDetails}
            </p>
          </div>

          {/* Metal finish selector */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#333333] mb-2">
              Finish: <span className="font-normal text-[#666666]">{metal}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedProduct.metals.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetal(m)}
                  className={`px-3 py-1.5 text-[11px] font-medium border transition-colors cursor-pointer ${
                    metal === m
                      ? 'border-[#6B0F1A] bg-[#6B0F1A] text-white'
                      : 'border-neutral-300 text-[#333333] hover:border-[#6B0F1A]'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Size selector */}
          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#333333] mb-2">
              {selectedProduct.sizeLabel}: <span className="font-normal text-[#666666]">{size}</span>
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedProduct.sizes.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`min-w-[44px] px-3 py-1.5 text-[12px] font-medium border transition-colors cursor-pointer tabular-nums ${
                    size === s
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-neutral-300 text-[#333333] hover:border-[#1A1A1A]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Engraving */}
          {selectedProduct.isPersonalized && (
            <div className="mt-4">
              <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#333333] mb-1.5">
                Custom Engraving (Optional, Free)
              </label>
              <input
                type="text"
                maxLength={18}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Initials or date (e.g. A & M · 2027)"
                className="w-full border border-neutral-300 px-3 py-2 text-sm outline-none focus:border-[#6B0F1A]"
              />
            </div>
          )}

          {/* Add to Cart Row */}
          <div className="mt-6 flex items-stretch gap-3">
            <select
              value={qty}
              onChange={(e) => setQty(Number(e.target.value))}
              aria-label="Quantity"
              className="border border-neutral-300 px-3 py-3 text-sm bg-white outline-none focus:border-[#6B0F1A] cursor-pointer tabular-nums"
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  Qty {n}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => addToCart(selectedProduct, size, metal, qty, engraving, true)}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#6B0F1A] hover:bg-[#530912] text-white py-3.5 px-6 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.7]" />
              <span>Add to Cart</span>
            </button>
          </div>

          {/* Mini reassurance */}
          <div className="mt-5 grid grid-cols-3 gap-2 pt-4 border-t border-neutral-100 text-[10px] text-[#666666] text-center">
            <div className="flex flex-col items-center gap-1">
              <Truck className="w-4 h-4 text-[#1A1A1A] stroke-[1.4]" />
              <span>Free Shipping</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="w-4 h-4 text-[#1A1A1A] stroke-[1.4]" />
              <span>60-Day Returns</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-[#1A1A1A] stroke-[1.4]" />
              <span>1-Year Warranty</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
