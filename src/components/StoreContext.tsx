import {
  createContext,
  useContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  type ReactNode,
} from 'react';
import {
  PRODUCTS,
  type CollectionKey,
  type CurrencyCode,
  type Product,
  formatPrice,
} from '../data/catalog';
import { sendWeb3FormsEmail } from './orderEmail';

const COLLECTION_KEYS: CollectionKey[] = ['all','new','new-year-sale','engagement','engagement-solitaire','engagement-halo','engagement-colored','bands','bands-eternity','bands-classic','bands-multi-row','wedding-sets','wedding-sets-bridal','wedding-sets-vintage','jewelry','earrings','necklaces','bracelets','birthstone','men','gifts','personalized','clearance','collection-luxe','collection-velvet'];

export function routeForView(view: ActiveView, collection?: CollectionKey): string {
  if (view === 'home') return '/';
  if (view === 'catalog') return `/collections/${collection ?? 'all'}`;
  return `/${view}`;
}

function parseRoute(pathname: string): { view: ActiveView; collection: CollectionKey } {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (path === '/') return { view: 'home', collection: 'all' };
  const m = path.match(/^\/collections\/([a-z-]+)$/);
  if (m && (COLLECTION_KEYS as string[]).includes(m[1])) {
    return { view: 'catalog', collection: m[1] as CollectionKey };
  }
  if (path === '/gallery') return { view: 'gallery', collection: 'all' };
  if (path === '/about') return { view: 'about', collection: 'all' };
  if (path === '/rewards') return { view: 'rewards', collection: 'all' };
  if (path === '/contact' || path === '/order') return { view: 'contact', collection: 'all' };
  if (path === '/account') return { view: 'account', collection: 'all' };
  return { view: 'home', collection: 'all' };
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  price: number;
  originalPrice: number;
  size: string;
  metal: string;
  engraving?: string;
  quantity: number;
  media: Product['media'];
}

export interface UserAccount {
  name: string;
  email: string;
  points: number;
  tier: string;
}

export interface OrderRecord {
  orderNumber: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  promoCode: string | null;
  currency: CurrencyCode;
  customerName: string;
  shippingAddress: string;
  paymentMethod: string;
}

export type ActiveView = 'home' | 'catalog' | 'gallery' | 'about' | 'rewards' | 'contact' | 'account';

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  // Navigation & view
  activeView: ActiveView;
  activeCollection: CollectionKey;
  navigateToHome: () => void;
  navigateToCollection: (collection: CollectionKey) => void;
  navigateToView: (view: ActiveView) => void;

  // Drawers & Modals
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
  contactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
  selectedProduct: Product | null;
  setSelectedProduct: (product: Product | null) => void;

  // Currency
  currency: CurrencyCode;
  setCurrency: (currency: CurrencyCode) => void;
  displayPrice: (usdAmount: number) => string;

  // Cart & Promo
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  cartDiscount: number;
  cartTotal: number;
  promoCode: string | null;
  promoNote: string | null;
  addToCart: (
    product: Product,
    size: string,
    metal: string,
    quantity?: number,
    engraving?: string,
    openDrawer?: boolean
  ) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  applyPromoCode: (rawCode: string) => { ok: boolean; message: string };
  removePromoCode: () => void;

  // Account & orders
  user: UserAccount | null;
  login: (email: string, name?: string) => void;
  logout: () => void;
  orders: OrderRecord[];
  placeOrder: (info: {
    customerName: string;
    email: string;
    phone: string;
    address: string;
    postalCode: string;
    paymentMethod: string;
  }) => OrderRecord;

  // Newsletter
  newsletterSubscribed: boolean;
  subscribeNewsletter: (email: string) => void;

  // Toast
  toasts: ToastMessage[];
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'perla_cart_v1',
  currency: 'perla_currency_v1',
  promo: 'perla_promo_v1',
  user: 'perla_user_v1',
  orders: 'perla_orders_v1',
  newsletter: 'perla_newsletter_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [initialRoute] = useState(() => parseRoute(window.location.pathname));
  const [activeView, setActiveView] = useState<ActiveView>(initialRoute.view);
  const [activeCollection, setActiveCollection] = useState<CollectionKey>(initialRoute.collection);

  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [currency, setCurrencyState] = useState<CurrencyCode>(() =>
    readStorage<CurrencyCode>(STORAGE_KEYS.currency, 'USD')
  );
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.promo, null)
  );
  const [user, setUser] = useState<UserAccount | null>(() =>
    readStorage<UserAccount | null>(STORAGE_KEYS.user, null)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, [])
  );
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.newsletter, false)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
    } catch {}
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {}
  }, [promoCode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(newsletterSubscribed));
    } catch {}
  }, [newsletterSubscribed]);

  // Close overlays on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setSearchOpen(false);
        setCartOpen(false);
        setAuthModalOpen(false);
        setContactModalOpen(false);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((text: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev.slice(-2), { id, text }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  const pushRoute = useCallback((path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState(null, '', path);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      const route = parseRoute(window.location.pathname);
      setActiveView(route.view);
      setActiveCollection(route.collection);
      setMenuOpen(false);
      setSearchOpen(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToHome = useCallback(() => {
    setActiveView('home');
    setMenuOpen(false);
    setSearchOpen(false);
    pushRoute('/');
  }, [pushRoute]);

  const navigateToCollection = useCallback((collection: CollectionKey) => {
    setActiveCollection(collection);
    setActiveView('catalog');
    setMenuOpen(false);
    setSearchOpen(false);
    pushRoute(routeForView('catalog', collection));
  }, [pushRoute]);

  const navigateToView = useCallback((view: ActiveView) => {
    setActiveView(view);
    setMenuOpen(false);
    setSearchOpen(false);
    setContactModalOpen(false);
    setAuthModalOpen(false);
    pushRoute(routeForView(view));
  }, [pushRoute]);

  const setCurrency = useCallback(
    (next: CurrencyCode) => {
      setCurrencyState(next);
      showToast(`Prices updated to ${next}`);
    },
    [showToast]
  );

  const displayPrice = useCallback(
    (usdAmount: number) => formatPrice(usdAmount, currency),
    [currency]
  );

  const addToCart = useCallback(
    (
      product: Product,
      size: string,
      metal: string,
      quantity = 1,
      engraving = '',
      openDrawer = true
    ) => {
      const cleanEngraving = engraving.trim();
      const key = `${product.id}__${size}__${metal}__${cleanEngraving}`;
      setCart((prev) => {
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: Math.min(20, i.quantity + quantity) } : i
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            title: product.title,
            price: product.salePrice,
            originalPrice: product.originalPrice,
            size,
            metal,
            engraving: cleanEngraving || undefined,
            quantity,
            media: product.media,
          },
        ];
      });
      showToast(`Added ${product.title} to your bag`);
      if (openDrawer) {
        setSelectedProduct(null);
        setCartOpen(true);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item))
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.quantity, 0), [cart]);
  const cartSubtotal = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [cart]
  );

  const { cartDiscount, promoNote } = useMemo(() => {
    if (!promoCode || cart.length === 0) {
      return { cartDiscount: 0, promoNote: null };
    }
    if (promoCode === 'NY10') {
      return {
        cartDiscount: Number((cartSubtotal * 0.1).toFixed(2)),
        promoNote: '10% off your entire order',
      };
    }
    if (promoCode === 'NY50') {
      // Expand units and apply 50% off each paired second lowest-priced item (BOGO 50% OFF)
      const units: number[] = [];
      cart.forEach((item) => {
        for (let k = 0; k < item.quantity; k++) units.push(item.price);
      });
      units.sort((a, b) => a - b);
      const halfOffCount = Math.floor(units.length / 2);
      if (halfOffCount === 0) {
        // Gracefully show guidance while keeping the code active
        return {
          cartDiscount: 0,
          promoNote: 'Add 1 more piece to unlock 50% off your second item',
        };
      }
      const savings = units.slice(0, halfOffCount).reduce((sum, p) => sum + p * 0.5, 0);
      return {
        cartDiscount: Number(savings.toFixed(2)),
        promoNote: `Buy 1 Get 1 50% Off applied (${halfOffCount} ${halfOffCount === 1 ? 'item' : 'items'})`,
      };
    }
    return { cartDiscount: 0, promoNote: null };
  }, [promoCode, cart, cartSubtotal]);

  const cartTotal = Math.max(0, Number((cartSubtotal - cartDiscount).toFixed(2)));

  const applyPromoCode = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      if (code === 'NY10') {
        setPromoCode('NY10');
        showToast('Promo code NY10 applied — 10% off');
        return { ok: true, message: 'Code NY10 applied: 10% off any order.' };
      }
      if (code === 'NY50') {
        setPromoCode('NY50');
        showToast('Promo code NY50 applied — 50% off Buy 1 Get 1');
        return {
          ok: true,
          message: 'Code NY50 applied: 50% off every second item.',
        };
      }
      return {
        ok: false,
        message: 'Invalid code. Try NY10 (10% off) or NY50 (Buy 1 Get 1 50% off).',
      };
    },
    [showToast]
  );

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
    showToast('Promo code removed');
  }, [showToast]);

  const login = useCallback(
    (email: string, name?: string) => {
      const displayName =
        name?.trim() ||
        email
          .split('@')[0]
          .replace(/[._-]/g, ' ')
          .replace(/\b\w/g, (c) => c.toUpperCase());
      setUser({
        name: displayName,
        email: email.trim(),
        points: 250,
        tier: 'Pearl Member',
      });
      setAuthModalOpen(false);
      showToast(`Welcome to PERLA, ${displayName}`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast('Signed out of your PERLA account');
  }, [showToast]);

  const placeOrder = useCallback(
    (info: {
      customerName: string;
      email: string;
      phone: string;
      address: string;
      postalCode: string;
      paymentMethod: string;
    }) => {
      const orderNumber = `PRL-${Math.floor(100000 + Math.random() * 899999)}`;
      const record: OrderRecord = {
        orderNumber,
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        items: [...cart],
        subtotal: cartSubtotal,
        discount: cartDiscount,
        total: cartTotal,
        promoCode,
        currency,
        customerName: info.customerName,
        shippingAddress: `${info.address}, ${info.postalCode}`,
        paymentMethod: info.paymentMethod,
      };
      // Email the full order to NOMAN (same Web3Forms as the contact form).
      // Fire-and-forget: never block or break the order confirmation.
      void sendWeb3FormsEmail({
        subject: `Order ${orderNumber}: ${info.customerName} - Perla Jewelry`,
        from_name: 'Perla Jewelry Checkout',
        replyto: info.email,
        'Order Number': orderNumber,
        'Order Date': record.date,
        Name: info.customerName,
        Email: info.email,
        Phone: info.phone || 'Not provided',
        Address: info.address,
        'Postal Code': info.postalCode,
        'Payment Method': info.paymentMethod,
        Items:
          record.items
            .map(
              (i) =>
                `${i.title} (${i.metal}, size ${i.size}) x${i.quantity} — ${formatPrice(i.price * i.quantity, currency)}` +
                (i.engraving ? ` [Engraving: ${i.engraving}]` : '')
            )
            .join('\n') || 'None',
        Subtotal: formatPrice(cartSubtotal, currency),
        Discount: cartDiscount > 0 ? `-${formatPrice(cartDiscount, currency)}` : 'None',
        'Promo Code': promoCode || 'None',
        Shipping: 'Free',
        Total: formatPrice(cartTotal, currency),
        Currency: currency,
      }).then((ok) => {
        if (!ok) console.warn('Order email could not be sent for', orderNumber);
      });
      setOrders((prev) => [record, ...prev]);
      if (user) {
        setUser({
          ...user,
          points: user.points + Math.round(cartTotal * 2),
        });
      }
      setCart([]);
      setPromoCode(null);
      showToast(`Order ${orderNumber} confirmed`);
      return record;
    },
    [cart, cartSubtotal, cartDiscount, cartTotal, promoCode, currency, user, showToast]
  );

  const subscribeNewsletter = useCallback(
    (email: string) => {
      if (email.trim()) {
        setNewsletterSubscribed(true);
        showToast('Subscribed to PERLA private offers');
      }
    },
    [showToast]
  );

  const value: StoreContextValue = {
    activeView,
    activeCollection,
    navigateToHome,
    navigateToCollection,
    navigateToView,
    menuOpen,
    setMenuOpen,
    searchOpen,
    setSearchOpen,
    cartOpen,
    setCartOpen,
    authModalOpen,
    setAuthModalOpen,
    contactModalOpen,
    setContactModalOpen,
    selectedProduct,
    setSelectedProduct,
    currency,
    setCurrency,
    displayPrice,
    cart,
    cartCount,
    cartSubtotal,
    cartDiscount,
    cartTotal,
    promoCode,
    promoNote,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyPromoCode,
    removePromoCode,
    user,
    login,
    logout,
    orders,
    placeOrder,
    newsletterSubscribed,
    subscribeNewsletter,
    toasts,
    showToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

export function getProductsByCollection(collection: CollectionKey): Product[] {
  if (collection === 'all') return PRODUCTS;
  return PRODUCTS.filter((p) => p.collections.includes(collection));
}
