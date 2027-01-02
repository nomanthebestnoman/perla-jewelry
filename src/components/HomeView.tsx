import { useState } from 'react';
import { ChevronRight, ChevronDown, ChevronUp, Star, ChevronLeft } from 'lucide-react';
import {
  BRAND_IMAGES,
  PRODUCTS,
  SHOP_BY_CATEGORIES,
  CUSTOMER_REVIEWS,
  SOCIAL_GALLERY_ITEMS,
  type CollectionKey,
} from '../data/catalog';
import { useStore } from './StoreContext';
import { TrustBadges } from './TrustBadges';
import { ProductCard } from './ProductCard';
import { JewelryImage } from './JewelryImage';

interface EditorialBannerProps {
  title: string;
  subtitle?: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  imageFilter?: string;
  overlayGradient?: string;
  align?: 'left' | 'center';
  onAction: () => void;
}

function EditorialBanner({
  title,
  subtitle,
  ctaLabel,
  image,
  imageAlt,
  imagePosition = '70% 50%',
  imageFilter,
  overlayGradient = 'from-[#2E0208]/95 via-[#4A040F]/75 to-transparent',
  align = 'left',
  onAction,
}: EditorialBannerProps) {
  return (
    <section className="relative w-full h-[300px] sm:h-[360px] lg:h-[420px] bg-[#3A030B] overflow-hidden group">
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        style={{ objectPosition: imagePosition, filter: imageFilter }}
        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className={`absolute inset-0 bg-gradient-to-r ${overlayGradient}`} />
      <div
        className={`relative z-10 max-w-[1280px] mx-auto h-full px-6 sm:px-10 lg:px-14 flex flex-col justify-center ${
          align === 'center' ? 'items-center text-center' : 'items-start text-left'
        }`}
      >
        <h2 className="font-serif text-[32px] sm:text-[42px] lg:text-[48px] text-white font-normal leading-tight max-w-xl [text-wrap:balance]">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-[14px] sm:text-[15px] text-white/90 max-w-md leading-relaxed">
            {subtitle}
          </p>
        )}
        <button
          type="button"
          onClick={onAction}
          className="mt-6 inline-flex items-center gap-1.5 bg-white hover:bg-[#F4F0EE] text-[#1A1A1A] px-6 py-2.5 text-[11px] sm:text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap"
        >
          <span>{ctaLabel}</span>
          <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
        </button>
      </div>
    </section>
  );
}

export function HomeView() {
  const {
    navigateToCollection,
    navigateToView,
    setAuthModalOpen,
    applyPromoCode,
    user,
  } = useStore();

  const [hotExpanded, setHotExpanded] = useState(false);
  const [newExpanded, setNewExpanded] = useState(false);
  const [reviewStart, setReviewStart] = useState(0);

  const hotProducts = PRODUCTS.filter((p) => p.isHotSelling);
  const visibleHot = hotExpanded ? hotProducts : hotProducts.slice(0, 4);

  const newProducts = PRODUCTS.filter((p) => p.isWhatsNew);
  const visibleNew = newExpanded ? newProducts : newProducts.slice(0, 4);

  const handlePromoClick = (code: 'NY10' | 'NY50') => {
    applyPromoCode(code);
    navigateToCollection('new-year-sale');
  };

  const handleBannerShop = (collection: CollectionKey) => {
    navigateToCollection(collection);
  };

  const prevReview = () =>
    setReviewStart((prev) => (prev === 0 ? CUSTOMER_REVIEWS.length - 1 : prev - 1));
  const nextReview = () =>
    setReviewStart((prev) => (prev + 1) % CUSTOMER_REVIEWS.length);

  const orderedReviews = [
    CUSTOMER_REVIEWS[reviewStart % CUSTOMER_REVIEWS.length],
    CUSTOMER_REVIEWS[(reviewStart + 1) % CUSTOMER_REVIEWS.length],
    CUSTOMER_REVIEWS[(reviewStart + 2) % CUSTOMER_REVIEWS.length],
  ];

  return (
    <main>
      {/* 1. HERO BANNER */}
      <section className="relative w-full h-[460px] sm:h-[520px] lg:h-[600px] bg-[#2D0209] overflow-hidden">
        <img
          src={BRAND_IMAGES.heroBurgundy}
          fetchPriority="high"
          decoding="async"
          alt="PERLA New Year Sale luxury rings, sapphire tennis bracelet, and stud earrings on deep burgundy velvet"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-[72%_50%] sm:object-center"
        />
        {/* Seamless gradient fade over left edge so headline sits cleanly on deep burgundy */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#280207] via-[#3A030B]/92 to-transparent sm:w-[70%]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#280207]/60 via-transparent to-transparent sm:hidden" />

        <div className="relative z-10 max-w-[1320px] mx-auto h-full px-6 sm:px-10 lg:px-16 flex flex-col justify-center items-start">
          <p className="text-[11px] sm:text-[12px] tracking-[0.26em] uppercase text-white/80 font-medium mb-3">
            PERLA Atelier · Limited Event
          </p>
          <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[68px] font-normal text-white leading-[1.06] tracking-[0.01em] max-w-lg [text-wrap:balance]">
            New Year Sale
          </h1>
          <p className="mt-4 text-[14px] sm:text-[16px] text-white/85 max-w-md leading-relaxed">
            Heirloom-inspired rings, sapphire tennis bracelets, and luminous studs — up to 50% off for the new season.
          </p>
          <button
            type="button"
            onClick={() => navigateToCollection('new-year-sale')}
            className="mt-8 inline-flex items-center gap-2 bg-white hover:bg-[#F3ECE9] text-[#1A1A1A] px-8 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap shadow-sm"
          >
            <span>SHOP NOW</span>
            <ChevronRight className="w-4 h-4 stroke-[2]" />
          </button>
        </div>
      </section>

      {/* 2. PROMO COUPON STRIP */}
      <section aria-label="New Year Promo Codes" className="w-full bg-white py-6 sm:py-8">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-200 border border-neutral-200">
            <button
              type="button"
              onClick={() => handlePromoClick('NY50')}
              className="group py-6 px-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 hover:bg-[#FAF6F6] transition-colors cursor-pointer text-center"
            >
              <span className="font-serif text-[30px] sm:text-[34px] font-semibold text-[#6B0F1A] leading-none tabular-nums">
                50% OFF
              </span>
              <span className="hidden sm:inline text-neutral-300 text-2xl font-light" aria-hidden="true">
                |
              </span>
              <div className="text-center sm:text-left">
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1A1A1A]">
                  BUY 1 GET 1
                </p>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#777777] mt-0.5">
                  CODE <strong className="text-[#6B0F1A] group-hover:underline">NY50</strong>
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handlePromoClick('NY10')}
              className="group py-6 px-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 hover:bg-[#FAF6F6] transition-colors cursor-pointer text-center"
            >
              <span className="font-serif text-[30px] sm:text-[34px] font-semibold text-[#6B0F1A] leading-none tabular-nums">
                10% OFF
              </span>
              <span className="hidden sm:inline text-neutral-300 text-2xl font-light" aria-hidden="true">
                |
              </span>
              <div className="text-center sm:text-left">
                <p className="text-[12px] font-semibold tracking-[0.14em] uppercase text-[#1A1A1A]">
                  ANY ORDER
                </p>
                <p className="text-[11px] tracking-[0.12em] uppercase text-[#777777] mt-0.5">
                  CODE <strong className="text-[#6B0F1A] group-hover:underline">NY10</strong>
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 3. TRUST BADGES STRIP */}
      <TrustBadges />

      {/* 4. HOT SELLING SECTION */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="text-center mb-9 sm:mb-11">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B0F1A] font-medium mb-1.5">
            Most Loved
          </p>
          <h2 className="font-serif text-[30px] sm:text-[38px] font-normal text-[#1A1A1A]">
            Hot Selling
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8 sm:gap-y-10">
          {visibleHot.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setHotExpanded((prev) => !prev)}
            aria-label={hotExpanded ? 'Show fewer hot selling products' : 'Load more hot selling products'}
            className="w-11 h-11 rounded-full border border-[#1A1A1A]/30 hover:border-[#6B0F1A] hover:bg-[#6B0F1A] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {hotExpanded ? (
              <ChevronUp className="w-5 h-5 stroke-[1.6]" />
            ) : (
              <ChevronDown className="w-5 h-5 stroke-[1.6]" />
            )}
          </button>
          <span className="text-[11px] tracking-[0.14em] uppercase text-[#777777]">
            {hotExpanded ? 'Show Less' : 'View More'}
          </span>
        </div>
      </section>

      {/* 5. SHOP BY CATEGORY (2-Column Luxury Grid) */}
      <section className="w-full bg-[#F8F8F8] py-14 sm:py-18 border-t border-neutral-200/70">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-9 sm:mb-11">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B0F1A] font-medium mb-1.5">
              Curated Edits
            </p>
            <h2 className="font-serif text-[30px] sm:text-[38px] font-normal text-[#1A1A1A]">
              Shop By Category
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-8">
            {SHOP_BY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => navigateToCollection(cat.collection)}
                className="group text-center flex flex-col items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6B0F1A]"
              >
                <div className="w-full aspect-square bg-[#4A040F] overflow-hidden relative">
                  <JewelryImage
                    media={{ ...cat.media, bgTone: '#4A040F' }}
                    className="w-full h-full"
                    imgClassName="group-hover:opacity-95"
                  />
                  <div className="absolute inset-0 bg-[#4A040F]/15 group-hover:bg-transparent transition-colors pointer-events-none" />
                </div>
                <h3 className="mt-3.5 font-serif text-[18px] sm:text-[21px] text-[#1A1A1A] group-hover:text-[#6B0F1A] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-[12px] text-[#777777] mt-0.5 hidden sm:block">
                  {cat.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FULL-WIDTH EDITORIAL BANNERS (Stacked) */}
      <div className="w-full flex flex-col gap-3 sm:gap-4 bg-white py-3 sm:py-4">
        <EditorialBanner
          title="Eternity Bands"
          ctaLabel="Shop Now"
          image={BRAND_IMAGES.bandsBurgundy}
          imageAlt="Diamond Eternity Bands on deep burgundy silk"
          imagePosition="64% 25%"
          onAction={() => handleBannerShop('bands-eternity')}
        />
        <EditorialBanner
          title="Classic Bands"
          ctaLabel="Shop Now"
          image={BRAND_IMAGES.bandsBurgundy}
          imageAlt="Mirror-polished Classic Bands on dark wine velvet"
          imagePosition="74% 52%"
          overlayGradient="from-[#240207]/95 via-[#3F040C]/80 to-transparent"
          onAction={() => handleBannerShop('bands-classic')}
        />
        <EditorialBanner
          title="Multi Row Bands"
          ctaLabel="Shop Now"
          image={BRAND_IMAGES.bandsBurgundy}
          imageAlt="Multi-row pavé diamond bands on burgundy velvet"
          imagePosition="82% 78%"
          onAction={() => handleBannerShop('bands-multi-row')}
        />
        <EditorialBanner
          title="Birthstone Jewelry"
          subtitle="Celebrate your story with the brilliance of your birthstone."
          ctaLabel="Shop Now"
          image={BRAND_IMAGES.sapphireEmerald}
          imageAlt="Emerald and sapphire birthstone rings and bracelet"
          imagePosition="60% 50%"
          overlayGradient="from-[#35030A]/92 via-[#560B15]/78 to-[#35030A]/25"
          onAction={() => handleBannerShop('birthstone')}
        />
        <EditorialBanner
          title="Gift Guide"
          subtitle="Thoughtful Gifts. Timeless Sparkle."
          ctaLabel="Shop Now"
          image={BRAND_IMAGES.earringsNecklace}
          imageAlt="Luxury gift suite necklace and stud earrings on velvet"
          imagePosition="55% 48%"
          overlayGradient="from-[#2B0208]/92 via-[#4A040F]/72 to-transparent"
          onAction={() => handleBannerShop('gifts')}
        />
        <section className="relative w-full py-16 sm:py-20 bg-gradient-to-r from-[#4A040F] via-[#6B0F1A] to-[#4A040F] text-white text-center px-6">
          <div className="max-w-xl mx-auto">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/75 mb-2 font-medium">
              PERLA Rewards Club
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] font-normal leading-tight [text-wrap:balance]">
              Unlock Exclusive Rewards
            </h2>
            <p className="mt-3 text-[14px] sm:text-[15px] text-white/85 leading-relaxed">
              Join today to earn points, enjoy member-only offers, and receive exclusive benefits.
            </p>
            <button
              type="button"
              onClick={() => (user ? navigateToView('rewards') : navigateToView('account'))}
              className="mt-7 inline-flex items-center gap-1.5 bg-white hover:bg-[#F3ECE9] text-[#1A1A1A] px-8 py-3 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{user ? 'View My Rewards' : 'Join Now'}</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
            </button>
          </div>
        </section>
      </div>

      {/* 7. WHAT'S NEW SECTION */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="text-center mb-9 sm:mb-11">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B0F1A] font-medium mb-1.5">
            Just Arrived
          </p>
          <h2 className="font-serif text-[30px] sm:text-[38px] font-normal text-[#1A1A1A]">
            What&apos;s New
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 sm:gap-x-6 gap-y-8 sm:gap-y-10">
          {visibleNew.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={() => setNewExpanded((prev) => !prev)}
            aria-label={newExpanded ? 'Show fewer new arrivals' : 'Load more new arrivals'}
            className="w-11 h-11 rounded-full border border-[#1A1A1A]/30 hover:border-[#6B0F1A] hover:bg-[#6B0F1A] text-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {newExpanded ? (
              <ChevronUp className="w-5 h-5 stroke-[1.6]" />
            ) : (
              <ChevronDown className="w-5 h-5 stroke-[1.6]" />
            )}
          </button>
          <span className="text-[11px] tracking-[0.14em] uppercase text-[#777777]">
            {newExpanded ? 'Show Less' : 'View More'}
          </span>
        </div>
      </section>

      {/* 8. DESIGNED FOR EVERY MOMENT SPLIT BANNER */}
      <section className="w-full bg-[#4A040F] text-white">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 items-stretch">
          <div className="min-h-[300px] sm:min-h-[380px] lg:min-h-[480px] overflow-hidden">
            <img
              src={BRAND_IMAGES.lifestyleHands}
              alt="Woman wearing stacked rings and diamond tennis bracelet"
              loading="lazy"
        decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="px-6 sm:px-12 lg:px-16 py-12 sm:py-16 flex flex-col justify-center items-start">
            <p className="text-[11px] uppercase tracking-[0.22em] text-white/70 font-medium mb-2.5">
              Effortless Brilliance
            </p>
            <h2 className="font-serif text-[32px] sm:text-[42px] font-normal leading-tight [text-wrap:balance]">
              Designed for Every Moment
            </h2>
            <ul className="mt-6 space-y-3 text-[15px] text-white/90">
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75 shrink-0" />
                <span>Everyday Moments</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75 shrink-0" />
                <span>Adventure &amp; Travels</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75 shrink-0" />
                <span>Special Occasions</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-white/75 shrink-0" />
                <span>Celebrating Love</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => navigateToCollection('jewelry')}
              className="mt-8 inline-flex items-center gap-1.5 bg-white hover:bg-[#F3ECE9] text-[#1A1A1A] px-7 py-3 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Shop Now</span>
              <ChevronRight className="w-3.5 h-3.5 stroke-[2]" />
            </button>
          </div>
        </div>
      </section>

      {/* 9. LOVED BY OVER 300K CUSTOMERS (Reviews Carousel) */}
      <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9 sm:mb-11">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-1 text-[#D9A441] mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#D9A441] text-[#D9A441]" />
              ))}
            </div>
            <h2 className="font-serif text-[28px] sm:text-[36px] font-normal text-[#1A1A1A] [text-wrap:balance]">
              Loved By Over 300k Customers
            </h2>
          </div>
          <div className="flex items-center justify-center gap-2 shrink-0">
            <button
              type="button"
              onClick={prevReview}
              aria-label="Previous customer review"
              className="w-10 h-10 border border-neutral-300 hover:border-[#6B0F1A] hover:text-[#6B0F1A] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={nextReview}
              aria-label="Next customer review"
              className="w-10 h-10 border border-neutral-300 hover:border-[#6B0F1A] hover:text-[#6B0F1A] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {orderedReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col bg-[#F8F8F8] border border-neutral-200/70 overflow-hidden"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <JewelryImage media={review.media} className="w-full h-full" hoverZoom={false} />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <div className="flex items-center gap-0.5 text-[#D9A441] mb-3" aria-label="5 out of 5 stars">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D9A441] text-[#D9A441]" />
                  ))}
                </div>
                <p className="text-[13px] sm:text-[14px] text-[#333333] leading-relaxed italic flex-1">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <div className="mt-5 pt-3.5 border-t border-neutral-200 flex items-baseline justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold text-[#1A1A1A]">{review.name}</p>
                    <p className="text-[11px] text-[#777777]">{review.location}</p>
                  </div>
                  <span className="text-[11px] text-[#6B0F1A] font-medium truncate">
                    {review.product}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. SHARE HOW YOU SPARKLE (Social Gallery) */}
      <section className="w-full bg-[#F8F8F8] border-t border-neutral-200/70 py-14 sm:py-18">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#777777] font-medium mb-1.5">
            @perlajewelry
          </p>
          <h2 className="font-serif text-[28px] sm:text-[36px] font-normal text-[#1A1A1A] mb-8 sm:mb-10">
            Share How You Sparkle
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {SOCIAL_GALLERY_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateToCollection(item.collection)}
                className="group relative aspect-square overflow-hidden bg-[#4A040F] text-left cursor-pointer"
              >
                <JewelryImage media={item.media} className="w-full h-full" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  <p className="text-[11px] font-semibold tracking-wide">{item.handle}</p>
                  <p className="text-[11px] text-white/85 line-clamp-2 mt-0.5">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => navigateToView('gallery')}
            className="mt-9 inline-flex items-center justify-center bg-[#6B0F1A] hover:bg-[#530912] text-white px-9 py-3 text-[12px] font-semibold tracking-[0.14em] uppercase transition-colors cursor-pointer whitespace-nowrap"
          >
            View Gallery
          </button>
        </div>
      </section>
    </main>
  );
}
