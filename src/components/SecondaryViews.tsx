import { ArrowLeft, Award, Gift, Sparkles, CheckCircle2 } from 'lucide-react';
import { BRAND_IMAGES, SOCIAL_GALLERY_ITEMS } from '../data/catalog';
import { useStore } from './StoreContext';
import { JewelryImage } from './JewelryImage';

export function GalleryView() {
  const { navigateToHome, navigateToCollection } = useStore();

  const expandedGallery = [
    ...SOCIAL_GALLERY_ITEMS,
    {
      id: 'gal-5',
      handle: '@camille.luxe',
      caption: 'Cushion-cut halo paired with our midnight sapphire bracelet.',
      collection: 'engagement' as const,
      media: {
        src: BRAND_IMAGES.heroBurgundy,
        alt: 'Cushion halo ring and sapphire bracelet on velvet',
        objectPosition: '70% 50%',
        scale: 1.05,
      },
    },
    {
      id: 'gal-6',
      handle: '@maya.rose',
      caption: 'Clean bridal minimalism — flush-fit oval halo wedding set.',
      collection: 'wedding-sets' as const,
      media: {
        src: BRAND_IMAGES.ringsWhite,
        alt: 'Oval halo wedding set on white marble',
        objectPosition: '50% 50%',
        scale: 1.02,
      },
    },
  ];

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
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/80 mb-2">@perlajewelry</p>
          <h1 className="font-serif text-[34px] sm:text-[46px] font-normal">
            Share How You Sparkle
          </h1>
          <p className="mt-3 text-[14px] sm:text-[15px] text-white/90">
            Real moments styled by our community of over 300,000 PERLA collectors worldwide.
          </p>
        </div>
      </div>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expandedGallery.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => navigateToCollection(item.collection)}
              className="group text-left flex flex-col border border-neutral-200 overflow-hidden bg-[#F8F8F8] cursor-pointer"
            >
              <div className="aspect-square w-full overflow-hidden">
                <JewelryImage media={item.media} className="w-full h-full" />
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <p className="text-[12px] font-semibold text-[#1A1A1A]">{item.handle}</p>
                  <p className="text-[12px] text-[#666666] mt-0.5 leading-snug">{item.caption}</p>
                </div>
                <span className="text-[11px] font-semibold text-[#6B0F1A] whitespace-nowrap shrink-0 mt-0.5 group-hover:underline">
                  Shop Look
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export function AboutView() {
  const { navigateToHome, navigateToCollection } = useStore();

  return (
    <main className="bg-white">
      <section className="relative w-full h-[280px] sm:h-[340px] bg-[#3A030B] overflow-hidden">
        <img
          src={BRAND_IMAGES.lifestyleHands}
          alt="About PERLA Jewelry craftsmanship"
          referrerPolicy="no-referrer"
          decoding="async"
          className="w-full h-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D0209]/90 via-[#4A040F]/65 to-transparent" />
        <div className="relative z-10 max-w-[1100px] mx-auto h-full px-6 flex flex-col justify-center items-center text-center text-white">
          <button
            type="button"
            onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-serif text-[36px] sm:text-[48px] font-normal">About Perla Jewelry</h1>
          <p className="mt-2 text-[14px] sm:text-[16px] text-white/85 max-w-xl">
            Timeless design, ethically crafted brilliance, and honest luxury for every chapter.
          </p>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto px-6 py-14 sm:py-20 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B0F1A] font-semibold mb-2">
              Our Craft
            </p>
            <h2 className="font-serif text-[28px] sm:text-[34px] text-[#1A1A1A] leading-tight mb-4">
              Fine-jewelry finish without the traditional markup
            </h2>
            <p className="text-[15px] text-[#444444] leading-relaxed mb-4">
              PERLA was founded on a simple promise: unforgettable sparkle should be accessible, durable, and effortless to wear anywhere — from morning espresso to destination weddings.
            </p>
            <p className="text-[15px] text-[#444444] leading-relaxed">
              Every ring, tennis bracelet, and stud pair begins with solid 925 sterling silver or cobalt-free tungsten, finished in triple rhodium or 18K vermeil plating and hand-set with AAAAA optical-grade simulated stones.
            </p>
          </div>
          <div className="aspect-square overflow-hidden bg-[#F8F8F8]">
            <img
              src={BRAND_IMAGES.ringsWhite}
              alt="PERLA precision halo setting"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-neutral-200">
          <div>
            <p className="font-serif text-[34px] text-[#6B0F1A] tabular-nums">300k+</p>
            <p className="text-[13px] font-semibold text-[#1A1A1A] mt-1">Happy Collectors</p>
            <p className="text-[12px] text-[#777777] mt-1">Worldwide delivery with 4.9-star average satisfaction.</p>
          </div>
          <div>
            <p className="font-serif text-[34px] text-[#6B0F1A] tabular-nums">60 Days</p>
            <p className="text-[13px] font-semibold text-[#1A1A1A] mt-1">Hassle-Free Returns</p>
            <p className="text-[12px] text-[#777777] mt-1">Easy exchanges for ring sizing and gifting peace of mind.</p>
          </div>
          <div>
            <p className="font-serif text-[34px] text-[#6B0F1A] tabular-nums">1 Year</p>
            <p className="text-[13px] font-semibold text-[#1A1A1A] mt-1">Full Warranty</p>
            <p className="text-[12px] text-[#777777] mt-1">Protected against stone loosening and premature tarnishing.</p>
          </div>
        </div>

        <div className="text-center pt-4">
          <button
            type="button"
            onClick={() => navigateToCollection('new-year-sale')}
            className="bg-[#6B0F1A] hover:bg-[#530912] text-white px-8 py-3.5 text-[12px] font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
          >
            Explore the Collection
          </button>
        </div>
      </section>
    </main>
  );
}

export function RewardsView() {
  const { user, navigateToView, navigateToHome, navigateToCollection } = useStore();

  return (
    <main className="bg-white min-h-[65vh]">
      <section className="bg-gradient-to-r from-[#4A040F] via-[#6B0F1A] to-[#4A040F] text-white py-14 sm:py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <button
            type="button"
            onClick={navigateToHome}
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-white/80 hover:text-white mb-4 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          <h1 className="font-serif text-[34px] sm:text-[46px] font-normal">
            PERLA Rewards Club
          </h1>
          <p className="mt-3 text-[15px] text-white/85">
            {user
              ? `Welcome back, ${user.name}. You currently have ${user.points} Pearl Points.`
              : 'Earn points on every purchase, unlock birthday gifts, and enjoy early access to seasonal launches.'}
          </p>
          {!user && (
            <button
              type="button"
              onClick={() => navigateToView('account')}
              className="mt-7 bg-white hover:bg-[#F3ECE9] text-[#1A1A1A] px-8 py-3 text-[12px] font-semibold tracking-[0.16em] uppercase cursor-pointer"
            >
              Join Free &amp; Get 250 Points
            </button>
          )}
        </div>
      </section>

      <section className="max-w-[1060px] mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border border-neutral-200 p-6 bg-[#FAFAFA]">
          <Sparkles className="w-6 h-6 text-[#6B0F1A] mb-3 stroke-[1.5]" />
          <h2 className="font-serif text-xl text-[#1A1A1A] mb-2">Earn on Every Order</h2>
          <p className="text-sm text-[#555555] leading-relaxed">
            Collect 2 Pearl Points for every dollar spent and redeem points directly for savings and complimentary velvet travel cases.
          </p>
        </div>
        <div className="border border-neutral-200 p-6 bg-[#FAFAFA]">
          <Gift className="w-6 h-6 text-[#6B0F1A] mb-3 stroke-[1.5]" />
          <h2 className="font-serif text-xl text-[#1A1A1A] mb-2">Birthday &amp; VIP Gifts</h2>
          <p className="text-sm text-[#555555] leading-relaxed">
            Enjoy a special birthstone reward code every year plus priority invitations to limited New Year and Bridal previews.
          </p>
        </div>
        <div className="border border-neutral-200 p-6 bg-[#FAFAFA]">
          <Award className="w-6 h-6 text-[#6B0F1A] mb-3 stroke-[1.5]" />
          <h2 className="font-serif text-xl text-[#1A1A1A] mb-2">Extended Protection</h2>
          <p className="text-sm text-[#555555] leading-relaxed">
            Members receive instant digital warranty records and expedited 60-day size exchanges across all collections.
          </p>
        </div>
      </section>

      {user && (
        <section className="max-w-[1060px] mx-auto px-6 pb-16">
          <div className="bg-[#F8F8F8] border border-neutral-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#6B0F1A] mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-[#1A1A1A]">Active Status: {user.tier}</p>
                <p className="text-sm text-[#666666]">
                  {user.email} · {user.points} points ready to grow with your next order
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigateToCollection('new-year-sale')}
              className="px-6 py-2.5 bg-[#6B0F1A] hover:bg-[#530912] text-white text-[11px] uppercase tracking-[0.14em] font-semibold cursor-pointer whitespace-nowrap"
            >
              Shop New Year Sale
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
