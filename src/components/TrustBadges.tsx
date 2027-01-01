import { Truck, RotateCcw, ShieldCheck, Lock } from 'lucide-react';

const BADGES = [
  {
    icon: Truck,
    title: 'Free Shipping',
    subtitle: 'Any Order',
  },
  {
    icon: RotateCcw,
    title: '60-Day Returns',
    subtitle: 'Hassle-Free Guarantee',
  },
  {
    icon: ShieldCheck,
    title: 'One-Year Warranty',
    subtitle: 'Protected Craftsmanship',
  },
  {
    icon: Lock,
    title: '100% Secure Payment',
    subtitle: 'Encrypted Checkout',
  },
];

export function TrustBadges({ className = '' }: { className?: string }) {
  return (
    <section
      aria-label="PERLA Promises"
      className={`w-full bg-[#F8F8F8] border-y border-neutral-200/70 ${className}`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 gap-x-4 sm:gap-x-8">
          {BADGES.map(({ icon: Icon, title, subtitle }) => (
            <div key={title} className="flex flex-col items-center text-center">
              <div className="w-11 h-11 flex items-center justify-center text-[#1A1A1A] mb-2.5">
                <Icon className="w-7 h-7 stroke-[1.2]" />
              </div>
              <p className="text-[12px] sm:text-[13px] font-semibold text-[#1A1A1A] tracking-[0.02em]">
                {title}
              </p>
              <p className="text-[11px] sm:text-[12px] text-[#777777] mt-0.5">{subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
