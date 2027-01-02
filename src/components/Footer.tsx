import { useState, type FormEvent } from 'react';
import { TrustBadges } from './TrustBadges';
import { useStore } from './StoreContext';
import type { CurrencyCode } from '../data/catalog';

export function Footer() {
  const {
    navigateToCollection,
    navigateToView,
    setContactModalOpen,
    setAuthModalOpen,
    currency,
    setCurrency,
    newsletterSubscribed,
    subscribeNewsletter,
  } = useStore();

  const [email, setEmail] = useState('');

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    subscribeNewsletter(email);
    setEmail('');
  };

  return (
    <footer className="w-full bg-white">
      {/* Repeat 4 Trust Badges above Footer */}
      <TrustBadges />

      <div className="bg-[#1A1A1A] text-white">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p className="font-serif text-[26px] tracking-[0.26em] leading-none">PERLA</p>
              <p className="text-[9px] tracking-[0.42em] text-white/60 mt-1.5">JEWELRY</p>
            </div>
            <p className="text-[13px] text-white/70 leading-relaxed max-w-xs">
              Modern luxury artificial jewelry crafted for everyday elegance, travel peace of mind, and unforgettable celebrations.
            </p>
            <div className="mt-5">
              <label className="block text-[10px] uppercase tracking-[0.16em] text-white/50 mb-1.5">
                Currency
              </label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="bg-[#262626] border border-white/20 text-white text-xs px-3 py-2 outline-none focus:border-white cursor-pointer"
              >
                <option value="USD">USD ($)</option>
                <option value="EUR">EUR (€)</option>
                <option value="PKR">PKR (Rs)</option>
              </select>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Shop
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('new-year-sale')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  New Year Sale
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('engagement')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Engagement Rings
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('bands')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Wedding Bands
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('wedding-sets')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Wedding Sets
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('birthstone')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Birthstone Jewelry
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Perla Care
            </h3>
            <ul className="space-y-2.5 text-[13px] text-white/70">
              <li>
                <button
                  type="button"
                  onClick={() => navigateToView('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  About Perla Jewelry
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToView('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToView('account')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Rewards &amp; Account
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToView('gallery')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Customer Gallery
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => navigateToCollection('gifts')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Gift Guide
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[11px] font-semibold tracking-[0.18em] uppercase text-white/90 mb-4">
              Private Offers
            </h3>
            <p className="text-[13px] text-white/70 leading-relaxed mb-4">
              Join our newsletter for early access to seasonal sales and exclusive codes like <strong className="text-white">NY10</strong>.
            </p>
            {newsletterSubscribed ? (
              <p className="text-[13px] text-white bg-[#6B0F1A] px-4 py-3">
                Thank you for subscribing to PERLA Jewelry.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full bg-[#262626] border border-white/20 px-3.5 py-2.5 text-sm text-white placeholder:text-white/45 outline-none focus:border-white"
                />
                <button
                  type="submit"
                  className="w-full bg-[#6B0F1A] hover:bg-[#821422] text-white py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-white/55">
            <p>&copy; 2027 PERLA Jewelry. All rights reserved.</p>
            <p>Crafted for enduring sparkle · 60-Day Returns · One-Year Warranty</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
