import { useState } from 'react';
import { Watch } from 'lucide-react';
import { WatchProduct } from '../data/watches';
import { MidnightWatchArtwork } from './MidnightWatchArtwork';

interface WatchImageProps {
  watch: WatchProduct;
  className?: string;
}

export function WatchImage({ watch, className = '' }: WatchImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!watch.image) {
    return <MidnightWatchArtwork className={className} />;
  }

  if (hasError) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-[#232220] to-[#141413] text-[#F6F4EF] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Watch className="w-8 h-8 text-[#C8A96A] mb-3" strokeWidth={1.5} />
        <p className="font-display text-lg tracking-wide">{watch.name}</p>
        <p className="text-xs text-[#A39E93] mt-1">{watch.category} · {watch.caseSize}</p>
      </div>
    );
  }

  return (
    <img
      src={watch.image}
      alt={`${watch.name} — ${watch.category} wristwatch`}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
