import { useMemo, useState, type FormEvent } from 'react';
import { ArrowLeft, CheckCircle2, Mail, Clock, MapPin, Award, LogOut } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { useStore } from './StoreContext';

// Same Web3Forms form NOMAN uses on his portfolio: submissions are emailed
// automatically to nomanthebestnoman6@gmail.com, no email app opens.
const WEB3FORMS_ACCESS_KEY = '65d038d2-abec-40e1-aa01-a0b612c29408';

const inputCls =
  'w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A] bg-white';
const labelCls =
  'block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5';

export function ContactOrderView() {
  const { navigateToHome, cart, displayPrice, showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    product: '',
    quantity: '1',
    message: '',
  });

  const cartSummary = useMemo(
    () =>
      cart
        .map((i) => `${i.title} (${i.metal}, size ${i.size}) x${i.quantity} — ${displayPrice(i.price * i.quantity)}`)
        .join('\n'),
    [cart, displayPrice]
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSending(true);
    setError('');
    const selected = form.product || (cart.length ? 'Items in my bag (see below)' : 'General enquiry');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Order: ${form.name} - Perla Jewelry`,
          from_name: 'Perla Jewelry Order Form',
          replyto: form.email,
          Name: form.name,
          Email: form.email,
          Phone: form.phone || 'Not provided',
          Address: form.address || 'Not provided',
          'Selected Product': selected,
          Quantity: form.quantity,
          'Bag Items': cartSummary || 'None',
          Message: form.message || 'No message',
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data || data.success !== true) throw new Error('send failed');
      setSent(true);
      showToast('Order submitted successfully');
      setForm({ name: '', email: '', phone: '', address: '', product: '', quantity: '1', message: '' });
    } catch {
      setError('Message could not be sent. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main className="min-h-[65vh] bg-white">
      <div className="bg-[#6B0F1A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <button
            type="button"
            onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-serif text-[34px] sm:text-[46px] font-normal">Contact &amp; Order</h1>
          <p className="mt-3 text-[14px] sm:text-[15px] text-white/90">
            Choose your piece, fill in your details and press Send — your order comes straight to us by email.
          </p>
        </div>
      </div>

      <section className="max-w-[760px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-[#555555] bg-[#F8F8F8] border border-neutral-200 p-3.5 mb-8">
          <div className="flex items-center gap-2">
            <Mail className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
            <span className="truncate">nomanthebestnoman6@gmail.com</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
            <span>Mon–Sat · 9am–6pm</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
            <span>Global Shipping</span>
          </div>
        </div>

        {sent ? (
          <div className="py-10 text-center border border-neutral-200 bg-[#FAFAFA] px-6">
            <div className="w-14 h-14 rounded-full bg-[#6B0F1A]/10 text-[#6B0F1A] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="font-serif text-3xl text-[#1A1A1A] mb-2">Order submitted successfully!</h2>
            <p className="text-sm text-[#666666] mb-6 max-w-md mx-auto">
              Thank you! Your order details have been sent to Perla Jewelry. We will contact you soon to confirm.
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="px-7 py-2.5 bg-[#6B0F1A] text-white text-[12px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Send Another Order
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls} htmlFor="order-name">Your Name *</label>
                <input id="order-name" required type="text" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="order-email">Your Email *</label>
                <input id="order-email" required type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com" className={inputCls} />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelCls} htmlFor="order-phone">Phone Number</label>
                <input id="order-phone" type="tel" value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+92 ..." className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="order-qty">Quantity</label>
                <select id="order-qty" value={form.quantity}
                  onChange={(e) => setForm({ ...form, quantity: e.target.value })} className={inputCls}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={String(n)}>{n}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelCls} htmlFor="order-address">Delivery Address</label>
              <input id="order-address" type="text" value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="House, street, city" className={inputCls} />
            </div>
            <div>
              <label className={labelCls} htmlFor="order-product">Select Product to Order</label>
              <select id="order-product" value={form.product}
                onChange={(e) => setForm({ ...form, product: e.target.value })} className={inputCls}>
                <option value="">
                  {cart.length ? 'Items in my bag' : 'General enquiry / not sure yet'}
                </option>
                {PRODUCTS.map((p) => (
                  <option key={p.id} value={`${p.title} (${p.categoryLabel})`}>
                    {p.title} — {p.categoryLabel} — {displayPrice(p.salePrice)}
                  </option>
                ))}
              </select>
            </div>
            {cart.length > 0 && (
              <div className="border border-neutral-200 bg-[#F8F8F8] p-4">
                <p className="text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-2">
                  In your bag (sent with this order)
                </p>
                <ul className="text-sm text-[#555555] space-y-1">
                  {cart.map((i) => (
                    <li key={i.key}>{i.title} x{i.quantity} — {displayPrice(i.price * i.quantity)}</li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <label className={labelCls} htmlFor="order-message">Message</label>
              <textarea id="order-message" rows={4} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Size, colour, gift note, or anything we should know..."
                className={`${inputCls} resize-none`} />
            </div>
            {error && <p className="text-sm text-[#6B0F1A] font-medium">{error}</p>}
            <button
              type="submit"
              disabled={sending}
              className="w-full bg-[#6B0F1A] hover:bg-[#530912] disabled:opacity-60 text-white py-3.5 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              {sending ? 'Sending...' : 'Send Order'}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}

export function AccountView() {
  const { navigateToHome, user, login, logout, orders, displayPrice } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email, mode === 'register' ? name : undefined);
    setName(''); setEmail(''); setPassword('');
  };

  return (
    <main className="min-h-[65vh] bg-white">
      <div className="bg-[#6B0F1A] text-white py-12 sm:py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <button type="button" onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white mb-4 cursor-pointer">
            <ArrowLeft className="w-3.5 h-3.5" /><span>Back to Home</span>
          </button>
          <h1 className="font-serif text-[34px] sm:text-[46px] font-normal">My Account</h1>
          <p className="mt-3 text-[14px] sm:text-[15px] text-white/90">PERLA Rewards Club — points, orders and member offers.</p>
        </div>
      </div>
      <section className="max-w-[520px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {user ? (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-[#6B0F1A] text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#1A1A1A] leading-tight">{user.name}</h2>
                <p className="text-xs text-[#777777]">{user.tier} · {user.email}</p>
              </div>
            </div>
            <div className="bg-[#F8F8F8] border border-neutral-200 p-4 mb-5 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-[#666666] font-semibold">Pearl Points Balance</span>
              <span className="font-serif text-2xl text-[#6B0F1A] tabular-nums">{user.points}</span>
            </div>
            {orders.length > 0 && (
              <div className="mb-5">
                <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#777777] font-semibold mb-2">Recent Orders</h3>
                <div className="space-y-2">
                  {orders.slice(0, 5).map((ord) => (
                    <div key={ord.orderNumber} className="flex items-center justify-between text-sm border border-neutral-200 px-3 py-2">
                      <div>
                        <p className="font-semibold text-[#1A1A1A]">#{ord.orderNumber}</p>
                        <p className="text-[11px] text-[#777777]">{ord.date}</p>
                      </div>
                      <span className="font-semibold text-[#6B0F1A] tabular-nums">{displayPrice(ord.total)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <button type="button" onClick={logout}
              className="w-full inline-flex items-center justify-center gap-2 border border-neutral-300 hover:border-[#6B0F1A] hover:text-[#6B0F1A] py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer">
              <LogOut className="w-4 h-4" /><span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div>
            <div className="grid grid-cols-2 border border-neutral-200 p-1 bg-[#F8F8F8] mb-5">
              <button type="button" onClick={() => setMode('login')}
                className={`py-2 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer ${mode === 'login' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#777777]'}`}>Sign In</button>
              <button type="button" onClick={() => setMode('register')}
                className={`py-2 text-[11px] font-semibold uppercase tracking-[0.12em] cursor-pointer ${mode === 'register' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#777777]'}`}>Register</button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className={labelCls}>Full Name</label>
                  <input required type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={inputCls} />
                </div>
              )}
              <div>
                <label className={labelCls}>Email Address</label>
                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Password</label>
                <input required type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className={inputCls} />
              </div>
              <button type="submit" className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3 text-[12px] font-semibold uppercase tracking-[0.16em] cursor-pointer">
                {mode === 'login' ? 'Sign In' : 'Join & Earn 250 Points'}
              </button>
            </form>
          </div>
        )}
      </section>
    </main>
  );
}
