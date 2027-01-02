import { useState } from 'react';
import { X, ChevronRight, ChevronDown, User, Globe, Sparkles } from 'lucide-react';
import { SIDE_MENU_ITEMS, type CurrencyCode } from '../data/catalog';
import { useStore } from './StoreContext';

export function SideDrawerMenu() {
  const {
    menuOpen,
    setMenuOpen,
    navigateToHome,
    navigateToCollection,
    navigateToView,
    setContactModalOpen,
    setAuthModalOpen,
    currency,
    setCurrency,
    user,
  } = useStore();

  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (!menuOpen) return null;

  const currencies: CurrencyCode[] = ['USD', 'EUR', 'PKR'];

  return (
    <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Navigation Menu">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        onClick={() => setMenuOpen(false)}
        className="fixed inset-0 bg-black/45 backdrop-blur-[1px] animate-fade-in cursor-pointer"
      />

      {/* Drawer */}
      <aside className="relative z-10 w-[86vw] max-w-[380px] h-full bg-white flex flex-col shadow-2xl animate-slide-in-left">
        {/* Top bar: HOME | CONTACT US + Close */}
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 h-14 shrink-0 bg-[#FAFAFA]">
          <div className="flex items-center gap-4 text-[11px] font-semibold tracking-[0.16em] text-[#1A1A1A]">
            <button
              type="button"
              onClick={navigateToHome}
              className="hover:text-[#6B0F1A] transition-colors cursor-pointer py-1 whitespace-nowrap"
            >
              HOME
            </button>
            <span className="text-neutral-300" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => navigateToView('contact')}
              className="hover:text-[#6B0F1A] transition-colors cursor-pointer py-1 whitespace-nowrap"
            >
              CONTACT US
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 -mr-2 flex items-center justify-center text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[1.6]" />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto px-5 py-2 divide-y divide-neutral-100">
          {SIDE_MENU_ITEMS.map((item) => {
            const hasSub = Boolean(item.subItems && item.subItems.length > 0);
            const isExpanded = expandedId === item.id;

            return (
              <div key={item.id} className="py-0.5">
                <button
                  type="button"
                  onClick={() => navigateToCollection(item.collection)}
                  className={`w-full flex items-center justify-between py-3.5 text-left text-[12px] tracking-[0.15em] font-medium transition-colors cursor-pointer ${
                    item.highlight
                      ? 'text-[#6B0F1A] font-semibold'
                      : 'text-[#1A1A1A] hover:text-[#6B0F1A]'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {item.highlight && <Sparkles className="w-3.5 h-3.5 text-[#6B0F1A]" />}
                    {item.label}
                  </span>
                  {hasSub ? (
                    <span
                      role="button"
                      aria-label={`Show ${item.label} subcategories`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setExpandedId(isExpanded ? null : item.id);
                      }}
                      className="p-1 -mr-1"
                    >
                      {isExpanded ? (
                        <ChevronDown className="w-4 h-4 text-[#6B0F1A] stroke-[1.6]" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-neutral-400 stroke-[1.6]" />
                      )}
                    </span>
                  ) : null}
                </button>

                {hasSub && isExpanded && (
                  <div className="pb-3 pl-4 space-y-1 animate-fade-in">
                    {item.subItems!.map((sub) => (
                      <button
                        key={`${item.id}-${sub.label}`}
                        type="button"
                        onClick={() => navigateToCollection(sub.collection)}
                        className="block w-full text-left py-2 text-[13px] text-[#555555] hover:text-[#6B0F1A] transition-colors cursor-pointer"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Bottom Controls */}
        <div className="border-t border-neutral-200 bg-[#F8F8F8] px-5 py-4 space-y-4 shrink-0">
          {/* Currency Switcher */}
          <div>
            <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#777777] mb-2">
              <Globe className="w-3.5 h-3.5" />
              <span>Currency</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 bg-white p-1 border border-neutral-200">
              {currencies.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`py-1.5 text-[11px] font-semibold tracking-[0.08em] transition-colors cursor-pointer ${
                    currency === code
                      ? 'bg-[#6B0F1A] text-white'
                      : 'text-[#333333] hover:bg-neutral-100'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          {/* Account & About */}
          <div className="flex flex-col gap-2.5 pt-1 text-[13px]">
            <button
              type="button"
              onClick={() => navigateToView('account')}
              className="flex items-center gap-2.5 text-[#1A1A1A] hover:text-[#6B0F1A] transition-colors cursor-pointer font-medium py-0.5"
            >
              <User className="w-4 h-4 stroke-[1.6]" />
              <span>{user ? `${user.name} (${user.points} pts)` : 'Login / Register'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigateToView('contact')}
              className="text-left text-[#555555] hover:text-[#6B0F1A] transition-colors cursor-pointer py-0.5"
            >
              Contact &amp; Order
            </button>
            <button
              type="button"
              onClick={() => navigateToView('gallery')}
              className="text-left text-[#555555] hover:text-[#6B0F1A] transition-colors cursor-pointer py-0.5"
            >
              Customer Gallery
            </button>
            <button
              type="button"
              onClick={() => navigateToView('rewards')}
              className="text-left text-[#555555] hover:text-[#6B0F1A] transition-colors cursor-pointer py-0.5"
            >
              Rewards Club
            </button>
            <button
              type="button"
              onClick={() => navigateToView('about')}
              className="text-left text-[#555555] hover:text-[#6B0F1A] transition-colors cursor-pointer py-0.5"
            >
              About Perla Jewelry
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
