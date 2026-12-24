import { useState } from 'react';
import { Camera } from 'lucide-react';

interface EditorialPhotoProps {
  src: string;
  alt: string;
  caption?: string;
  subcaption?: string;
  aspectClass?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}

export function EditorialPhoto({
  src,
  alt,
  caption,
  subcaption,
  aspectClass = 'aspect-[4/5]',
  priority = false,
  className = '',
  imgClassName = '',
}: EditorialPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-[#0d1629] shadow-2xl ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0f1a30] via-[#0a1120] to-[#111c33] p-6 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-sky-400/25 bg-sky-500/10 text-sky-300">
            <Camera className="h-7 w-7 stroke-[1.5]" />
          </div>
          <p className="font-display text-2xl tracking-wide text-slate-200">Praful Jain</p>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-slate-400">
            Photo Slot Ready
          </p>
          <p className="mt-1 rounded bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] text-sky-300/90 border border-slate-800">
            public{src}
          </p>
        </div>
      )}

      {/* Subtle editorial gradient scrim */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060b16]/90 via-[#060b16]/20 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-90" />

      {(caption || subcaption) && (
        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
          {caption && (
            <p className="text-sm font-medium tracking-wide text-slate-100 sm:text-base">
              {caption}
            </p>
          )}
          {subcaption && (
            <p className="mt-0.5 font-mono text-xs text-slate-300/80">{subcaption}</p>
          )}
        </figcaption>
      )}
    </figure>
  );
}
