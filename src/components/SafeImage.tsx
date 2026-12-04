import { useState } from 'react';
import { HardHat } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  illustrativeLabel?: string;
  className?: string;
  aspectClassName?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  illustrativeLabel,
  className = '',
  aspectClassName = 'aspect-[16/9]',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-[#081C2C] ${aspectClassName}`}>
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${className}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#081C2C] p-6 text-center text-white/80 industrial-grid-dark">
          <HardHat className="mb-3 h-8 w-8 text-[#F4A900]" aria-hidden="true" />
          <p className="max-w-xs text-xs font-medium leading-relaxed text-slate-300">{alt}</p>
        </div>
      )}
      {illustrativeLabel && !hasError && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#081C2C]/85 via-[#081C2C]/40 to-transparent px-4 pb-2.5 pt-8">
          <p className="text-[11px] font-medium tracking-wide text-slate-200">
            {illustrativeLabel}
          </p>
        </div>
      )}
    </div>
  );
}
