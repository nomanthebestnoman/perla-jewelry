import { useState } from 'react';
import { Gem } from 'lucide-react';
import type { ProductMediaConfig } from '../data/catalog';

interface JewelryImageProps {
  media: ProductMediaConfig;
  className?: string;
  imgClassName?: string;
  hoverZoom?: boolean;
}

export function JewelryImage({
  media,
  className = '',
  imgClassName = '',
  hoverZoom = true,
}: JewelryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#4A040F] to-[#2B0208] text-white/80 p-4 text-center ${className}`}
      >
        <Gem className="w-8 h-8 mb-2 stroke-[1.25] text-white/70" />
        <span className="text-[11px] font-serif tracking-wide">{media.alt}</span>
      </div>
    );
  }

  const baseScale = media.scale ?? 1;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: media.bgTone ?? '#F8F8F8' }}
    >
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        width={800}
        height={800}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition: media.objectPosition ?? '50% 50%',
          transform: `scale(${baseScale})`,
          filter: media.filter,
        }}
        className={`w-full h-full object-cover transition-transform duration-500 ease-out ${
          hoverZoom ? 'group-hover:brightness-[1.03]' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
