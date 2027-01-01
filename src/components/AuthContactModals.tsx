import { useState, type FormEvent } from 'react';
import { X, CheckCircle2, Mail, MapPin, Clock, Award, LogOut } from 'lucide-react';
import { useStore } from './StoreContext';

export function AuthModal() {
  const { authModalOpen, setAuthModalOpen, user, login, logout, orders, displayPrice } = useStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!authModalOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    login(email, mode === 'register' ? name : undefined);
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="PERLA Account"
    >
      <button
        type="button"
        aria-label="Close account modal"
        onClick={() => setAuthModalOpen(false)}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[440px] bg-white shadow-2xl p-6 sm:p-8 animate-modal-up max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={() => setAuthModalOpen(false)}
          aria-label="Close"
          className="absolute top-4 right-4 text-neutral-500 hover:text-[#6B0F1A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {user ? (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-11 h-11 rounded-full bg-[#6B0F1A] text-white flex items-center justify-center">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-2xl text-[#1A1A1A] leading-tight">{user.name}</h2>
                <p className="text-xs text-[#777777]">
                  {user.tier} · {user.email}
                </p>
              </div>
            </div>

            <div className="bg-[#F8F8F8] border border-neutral-200 p-4 mb-5 flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.12em] text-[#666666] font-semibold">
                Pearl Points Balance
              </span>
              <span className="font-serif text-2xl text-[#6B0F1A] tabular-nums">{user.points}</span>
            </div>

            {orders.length > 0 && (
              <div className="mb-5">
                <h3 className="text-[11px] uppercase tracking-[0.14em] text-[#777777] font-semibold mb-2">
                  Recent Orders
                </h3>
                <div className="space-y-2">
                  {orders.slice(0, 3).map((ord) => (
                    <div
                      key={ord.orderNumber}
                      className="flex items-center justify-between text-sm border border-neutral-200 px-3 py-2"
                    >
                      <div>
                        <p className="font-semibold text-[#1A1A1A]">#{ord.orderNumber}</p>
                        <p className="text-[11px] text-[#777777]">{ord.date}</p>
                      </div>
                      <span className="font-semibold text-[#6B0F1A] tabular-nums">
                        {displayPrice(ord.total)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                logout();
                setAuthModalOpen(false);
              }}
              className="w-full inline-flex items-center justify-center gap-2 border border-neutral-300 hover:border-[#6B0F1A] hover:text-[#6B0F1A] py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B0F1A] font-semibold text-center mb-1">
              PERLA Rewards Club
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] text-center mb-6">
              {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
            </h2>

            {/* Mode Switch */}
            <div className="grid grid-cols-2 border border-neutral-200 p-1 bg-[#F8F8F8] mb-5">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  mode === 'login' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#777777]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                  mode === 'register' ? 'bg-white text-[#1A1A1A] shadow-sm' : 'text-[#777777]'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                    Full Name
                  </label>
                  <input
                    required
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Claire Bennett"
                    className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                  />
                </div>
              )}
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-[#333333] mb-1.5">
                  Password
                </label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                {mode === 'login' ? 'Sign In' : 'Join & Earn 250 Points'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export function ContactModal() {
  const { contactModalOpen, setContactModalOpen, showToast } = useStore();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', topic: 'Order & Sizing Help', message: '' });

  if (!contactModalOpen) return null;

  const handleClose = () => {
    setContactModalOpen(false);
    window.setTimeout(() => setSent(false), 200);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: '', email: '', topic: 'Order & Sizing Help', message: '' });
    showToast('Message received by PERLA Concierge');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Contact PERLA Jewelry"
    >
      <button
        type="button"
        aria-label="Close contact dialog"
        onClick={handleClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-[520px] bg-white shadow-2xl p-6 sm:p-8 animate-modal-up max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 text-neutral-500 hover:text-[#6B0F1A] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {sent ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#6B0F1A]/10 text-[#6B0F1A] flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="font-serif text-2xl text-[#1A1A1A] mb-2">Message Sent</h2>
            <p className="text-sm text-[#666666] mb-6 max-w-xs mx-auto">
              Thank you for reaching out to PERLA Jewelry. Our concierge team replies within one business day.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="px-7 py-2.5 bg-[#6B0F1A] text-white text-[12px] font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B0F1A] font-semibold mb-1">
              Concierge Support
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1A1A1A] mb-2">Contact Us</h2>
            <p className="text-sm text-[#666666] mb-5">
              Questions about sizing, custom engraving, or your New Year order? We are happy to assist.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-[#555555] bg-[#F8F8F8] border border-neutral-200 p-3.5 mb-5">
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#6B0F1A] shrink-0" />
                <span className="truncate">care@perlajewelry.com</span>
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

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your Name"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Your Email"
                  className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A]"
                />
              </div>
              <select
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm bg-white outline-none focus:border-[#6B0F1A]"
              >
                <option>Order &amp; Sizing Help</option>
                <option>Custom Engraving Request</option>
                <option>Returns &amp; Warranty</option>
                <option>Bridal Styling Consultation</option>
              </select>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="How can we help you sparkle?"
                className="w-full border border-neutral-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#6B0F1A] resize-none"
              />
              <button
                type="submit"
                className="w-full bg-[#6B0F1A] hover:bg-[#530912] text-white py-3 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
