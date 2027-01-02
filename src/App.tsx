import { StoreProvider, useStore } from './components/StoreContext';
import { Header } from './components/Header';
import { SideDrawerMenu } from './components/SideDrawerMenu';
import { SearchOverlay } from './components/SearchOverlay';
import { CartDrawer } from './components/CartDrawer';
import { HomeView } from './components/HomeView';
import { CatalogView } from './components/CatalogView';
import { GalleryView, AboutView, RewardsView } from './components/SecondaryViews';
import { ContactOrderView, AccountView } from './components/ContactOrderView';
import { ProductModal } from './components/ProductModal';
import { AuthModal, ContactModal } from './components/AuthContactModals';
import { Footer } from './components/Footer';
import { LiveChatWidget } from './components/LiveChatWidget';
import { ToastContainer } from './components/ToastContainer';

function PerlaStorefront() {
  const { activeView } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1A1A1A]">
      <Header />

      <div className="flex-1">
        {activeView === 'home' && <HomeView />}
        {activeView === 'catalog' && <CatalogView />}
        {activeView === 'gallery' && <GalleryView />}
        {activeView === 'about' && <AboutView />}
        {activeView === 'rewards' && <RewardsView />}
        {activeView === 'contact' && <ContactOrderView />}
        {activeView === 'account' && <AccountView />}
      </div>

      <Footer />

      {/* Global Interactive Overlays */}
      <SideDrawerMenu />
      <SearchOverlay />
      <CartDrawer />
      <ProductModal />
      <AuthModal />
      <ContactModal />
      <LiveChatWidget />
      <ToastContainer />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <PerlaStorefront />
    </StoreProvider>
  );
}
