import { useState, type FormEvent } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, CheckCircle2, Tag, ArrowLeft } from 'lucide-react';
import { useStore, type OrderRecord } from './StoreContext';
import { JewelryImage } from './JewelryImage';

export function CartDrawer() {
  const {
    cartOpen,
    setCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    promoCode,
    promoNote,
    applyPromoCode,
    removePromoCode,
    updateQuantity,
    removeFromCart,
    displayPrice,
    navigateToCollection,
    placeOrder,
    user,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const [form, setForm] = useState({
    customerName: user?.name ?? '',
    email: user?.email ?? '',
    phone: '',
    address: '',
    postalCode: '',
    paymentMethod: 'Card',
  });

  if (!cartOpen) return null;

  const handleClose = () => {
    setCartOpen(false);
    if (step === 'confirmed') {
      window.setTimeout(() => setStep('bag'), 200);
    }
  };

  const handleApplyCode = (e: FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) setCodeInput('');
  };

  const handleCheckoutSubmit = (e: FormEvent) => {
    e.preventDefault();
    const record = placeOrder(form);
    setConfirmedOrder(record);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close shopping bag"
        onClick={handleClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      {/* Slide-out panel */}
      <aside className="relative z-10 w-full max-w-[430px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right">
        {/* Drawer Header */}
        <div className="px-5 h-16 border-b border-neutral-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1 -ml-1 text-[#1A1A1A] hover:text-[#6B0F1A] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-serif text-xl text-[#1A1A1A]">
              {step === 'bag'
                ? `Your Bag (${cartCount})`
                : step === 'checkout'
                  ? 'Express Checkout'
                  : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close bag"
            className="w-9 h-9 -mr-2 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.6]" />
          </button>
        </div>

        {/* Free shipping reassurance bar */}
        {step !== 'confirmed' && (
          <div className="bg-[#4A040F] text-white text-[10px] tracking-[0.16em] uppercase text-center py-2 px-4 font-medium shrink-0">
            Complimentary Shipping &amp; Velvet Gift Box Included
          </div>
        )}

        {/* Body */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 overflow-y-auto px-6 py-10 flex flex-col items-center text-center">
            <div className="w-14 h-14 rounded-full bg-[#6B0F1A]/10 text-[#6B0F1A] flex items-center justify-center mb-5">
              <CheckCircle2 className="w-8 h-8 stroke-[1.5]" />
            </div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#6B0F1A] font-semibold mb-1">
              Thank You, {confirmedOrder.customerName}
            </p>
            <h3 className="font-serif text-2xl text-[#1A1A1A] mb-2">
              Order #{confirmedOrder.orderNumber}
            </h3>
            <p className="text-sm text-[#666666] leading-relaxed max-w-xs mb-6">
              Your jewelry is being carefully inspected and nestled into our signature burgundy velvet box.
            </p>

            <div className="w-full border border-neutral-200 bg-[#F8F8F8] p-4 text-left text-sm space-y-2.5 mb-6">
              <div className="flex justify-between">
                <span className="text-[#777777]">Order Date</span>
                <span className="font-medium text-[#1A1A1A]">{confirmedOrder.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777777]">Payment</span>
                <span className="font-medium text-[#1A1A1A]">{confirmedOrder.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777777]">Shipping To</span>
                <span className="font-medium text-[#1A1A1A] text-right max-w-[190px]">
                  {confirmedOrder.shippingAddress}
                </span>
              </div>
              <div className="pt-2 border-t border-neutral-200 flex justify-between font-semibold text-[#1A1A1A]">
                <span>Total Paid</span>
                <span className="text-[#6B0F1A] tabular-nums">
                  {displayPrice(confirmedOrder.total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                handleClose();
                navigateToCollection('new-year-sale');
              }}
              className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3.5 text-[12px] tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        ) : step === 'checkout' ? (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto px-5 py-5 space-y-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                  Full Name
                </label>
                <input
                  required
                  type="text"
                  value={form.customerName}
                  onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                  placeholder="Alva Scripps"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                    Phone
                  </label>
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+1 555 234 5678"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                  Delivery Address
                </label>
                <input
                  required
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="Street address, apartment, city"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                    Postal Code
                  </label>
                  <input
                    required
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    placeholder="10012"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                    Payment Method
                  </label>
                  <select
                    value={form.paymentMethod}
                    onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
                    className="w-full border border-neutral-300 px-3 py-2.5 text-sm bg-white outline-none focus:border-[#6B0F1A]"
                  >
                    <option value="Card">Credit / Debit Card</option>
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="Bank Transfer">Express Bank Pay</option>
                  </select>
                </div>
              </div>

              {/* Mini Order Summary */}
              <div className="bg-[#F8F8F8] border border-neutral-200 p-4 space-y-2 text-sm mt-2">
                <div className="flex justify-between text-[#555555]">
                  <span>Items ({cartCount})</span>
                  <span className="tabular-nums">{displayPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-[#6B0F1A] font-medium">
                    <span>Promo ({promoCode})</span>
                    <span className="tabular-nums">-{displayPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#555555]">
                  <span>Shipping</span>
                  <span className="font-medium text-[#1A1A1A]">Free</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200 font-semibold text-base text-[#1A1A1A]">
                  <span>Total</span>
                  <span className="text-[#6B0F1A] tabular-nums">{displayPrice(cartTotal)}</span>
                </div>
              </div>
            </div>

            <div className="p-5 border-t border-neutral-200 bg-white shrink-0">
              <button
                type="submit"
                className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3.5 text-[12px] tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer"
              >
                Place Order · {displayPrice(cartTotal)}
              </button>
              <p className="text-[11px] text-center text-[#777777] mt-2.5">
                Protected by our 60-Day Returns &amp; One-Year Warranty
              </p>
            </div>
          </form>
        ) : cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="w-16 h-16 rounded-full bg-[#F8F8F8] flex items-center justify-center mb-4">
              <ShoppingBag className="w-7 h-7 text-[#999999] stroke-[1.3]" />
            </div>
            <h3 className="font-serif text-xl text-[#1A1A1A] mb-2">Your bag is empty</h3>
            <p className="text-sm text-[#777777] mb-6 max-w-[260px]">
              Explore our New Year Sale and save with codes <strong>NY10</strong> or <strong>NY50</strong>.
            </p>
            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                navigateToCollection('new-year-sale');
              }}
              className="px-7 py-3 bg-[#6B0F1A] hover:bg-[#530912] text-white text-[12px] tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer"
            >
              Shop New Year Sale
            </button>
          </div>
        ) : (
          <>
            {/* Item List */}
            <div className="flex-1 overflow-y-auto px-5 py-4 divide-y divide-neutral-100">
              {cart.map((item) => (
                <div key={item.key} className="flex gap-3.5 py-4">
                  <div className="w-20 h-20 shrink-0 bg-[#F8F8F8] overflow-hidden">
                    <JewelryImage media={item.media} className="w-full h-full" hoverZoom={false} />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[13px] font-medium text-[#1A1A1A] leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.title}`}
                        className="text-neutral-400 hover:text-[#6B0F1A] p-0.5 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4 stroke-[1.5]" />
                      </button>
                    </div>
                    <p className="text-[11px] text-[#777777] mt-1">
                      Size {item.size} · {item.metal}
                    </p>
                    {item.engraving && (
                      <p className="text-[11px] text-[#6B0F1A] mt-0.5">
                        Engraving: &ldquo;{item.engraving}&rdquo;
                      </p>
                    )}

                    <div className="mt-auto pt-2.5 flex items-center justify-between">
                      {/* Quantity stepper */}
                      <div className="inline-flex items-center border border-neutral-200">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#333333] hover:bg-neutral-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-[12px] font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#333333] hover:bg-neutral-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right tabular-nums">
                        <span className="text-[13px] font-semibold text-[#6B0F1A]">
                          {displayPrice(item.price * item.quantity)}
                        </span>
                        <span className="block text-[11px] text-[#777777] line-through">
                          {displayPrice(item.originalPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Promo & Totals Footer */}
            <div className="border-t border-neutral-200 bg-[#FAFAFA] px-5 py-4 space-y-3.5 shrink-0">
              {/* Promo input */}
              <form onSubmit={handleApplyCode} className="space-y-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#777777] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={codeInput}
                      onChange={(e) => setCodeInput(e.target.value)}
                      placeholder="Promo code (NY10 or NY50)"
                      className="w-full bg-white border border-neutral-300 pl-8 pr-3 py-2 text-xs uppercase tracking-[0.06em] outline-none focus:border-[#6B0F1A]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[11px] font-semibold tracking-[0.12em] uppercase transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Apply
                  </button>
                </div>

                {/* One-click quick promo buttons */}
                {!promoCode && (
                  <div className="flex items-center gap-2 text-[11px] text-[#666666]">
                    <span>Quick apply:</span>
                    <button
                      type="button"
                      onClick={() => setPromoFeedback(applyPromoCode('NY10'))}
                      className="font-semibold text-[#6B0F1A] underline underline-offset-2 hover:text-[#4A040F] cursor-pointer"
                    >
                      NY10 (10% Off)
                    </button>
                    <span className="text-neutral-300">·</span>
                    <button
                      type="button"
                      onClick={() => setPromoFeedback(applyPromoCode('NY50'))}
                      className="font-semibold text-[#6B0F1A] underline underline-offset-2 hover:text-[#4A040F] cursor-pointer"
                    >
                      NY50 (BOGO 50%)
                    </button>
                  </div>
                )}

                {promoCode && (
                  <div className="flex items-center justify-between bg-[#6B0F1A]/8 border border-[#6B0F1A]/20 px-3 py-2 text-[11px]">
                    <div>
                      <span className="font-semibold text-[#6B0F1A] tracking-wide">
                        {promoCode}
                      </span>
                      {promoNote && <span className="text-[#4A040F] ml-1.5">— {promoNote}</span>}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        removePromoCode();
                        setPromoFeedback(null);
                      }}
                      className="text-[#6B0F1A] hover:underline font-medium cursor-pointer ml-2"
                    >
                      Remove
                    </button>
                  </div>
                )}

                {promoFeedback && !promoFeedback.ok && (
                  <p className="text-[11px] text-[#6B0F1A]">{promoFeedback.message}</p>
                )}
              </form>

              {/* Totals */}
              <div className="space-y-1.5 text-sm pt-1 border-t border-neutral-200/80">
                <div className="flex justify-between text-[#555555]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{displayPrice(cartSubtotal)}</span>
                </div>
                {cartDiscount > 0 && (
                  <div className="flex justify-between text-[#6B0F1A] font-medium">
                    <span>Discount ({promoCode})</span>
                    <span className="tabular-nums">-{displayPrice(cartDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#555555]">
                  <span>Shipping</span>
                  <span className="font-medium text-[#1A1A1A]">Free</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-neutral-200 text-base font-semibold text-[#1A1A1A]">
                  <span>Estimated Total</span>
                  <span className="text-[#6B0F1A] tabular-nums">{displayPrice(cartTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3.5 text-[12px] tracking-[0.16em] uppercase font-semibold transition-colors cursor-pointer"
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
