import { useEffect } from 'react';
import { X, ShieldCheck, Check, MessageCircle } from 'lucide-react';
import { WatchProduct } from '../data/watches';
import { WatchImage } from './WatchImage';
import { buildSingleWatchWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';

interface WatchDetailModalProps {
  watch: WatchProduct | null;
  onClose: () => void;
  onAddToCart: (watch: WatchProduct) => void;
  justAddedId: number | null;
}

export function WatchDetailModal({
  watch,
  onClose,
  onAddToCart,
  justAddedId,
}: WatchDetailModalProps) {
  useEffect(() => {
    if (!watch) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [watch, onClose]);

  if (!watch) return null;

  const isAdded = justAddedId === watch.id;
  const whatsappUrl = buildSingleWatchWhatsAppUrl(watch);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={watch.name}
    >
      <div
        className="fixed inset-0 bg-black/65 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-4xl bg-[#F6F4EF] text-[#171715] border border-[#E2DDD3] shadow-2xl overflow-hidden grid md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/90 text-[#171715] flex items-center justify-center border border-[#E2DDD3] hover:bg-white transition-colors cursor-pointer"
          aria-label="Close details"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image */}
        <div className="aspect-[4/3] md:aspect-auto md:min-h-[420px] bg-[#141413]">
          <WatchImage watch={watch} />
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="p-7 sm:p-9 flex flex-col justify-between bg-white">
          <div>
            <div className="flex items-center gap-2 text-xs text-[#8A6929] uppercase tracking-widest font-medium">
              <span>{watch.category}</span>
              <span aria-hidden="true">·</span>
              <span>{watch.availability}</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2 text-[#171715]">
              {watch.name}
            </h2>

            <p className="text-2xl font-semibold tabular-nums mt-3 text-[#171715]">
              ${watch.price.toLocaleString()}
            </p>

            <p className="text-sm text-[#5C5850] leading-6 mt-4">
              {watch.description}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#ECE8DF] grid grid-cols-2 gap-y-3 gap-x-4 text-xs">
              <div>
                <dt className="text-[#78736A] uppercase tracking-wider">Case Diameter</dt>
                <dd className="text-[#171715] font-medium mt-0.5 tabular-nums">{watch.caseSize}</dd>
              </div>
              <div>
                <dt className="text-[#78736A] uppercase tracking-wider">Movement</dt>
                <dd className="text-[#171715] font-medium mt-0.5">{watch.movement}</dd>
              </div>
              <div>
                <dt className="text-[#78736A] uppercase tracking-wider">Crystal</dt>
                <dd className="text-[#171715] font-medium mt-0.5">{watch.crystal}</dd>
              </div>
              <div>
                <dt className="text-[#78736A] uppercase tracking-wider">Water Resistance</dt>
                <dd className="text-[#171715] font-medium mt-0.5 tabular-nums">{watch.waterResistance}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-7 pt-5 border-t border-[#ECE8DF] space-y-2.5">
            <button
              onClick={() => onAddToCart(watch)}
              className={`w-full py-3.5 px-6 text-xs uppercase tracking-widest font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                isAdded
                  ? 'bg-[#8A6929] text-white'
                  : 'bg-[#171715] text-[#F6F4EF] hover:bg-[#C8A96A] hover:text-[#141413]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" /> Added to Bag
                </>
              ) : (
                `Add to Bag — $${watch.price.toLocaleString()}`
              )}
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-6 border border-[#DCD6CB] text-[#171715] text-xs uppercase tracking-widest font-medium hover:border-[#171715] transition-colors flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#1F6B48]" />
              Order via WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
            </a>

            <p className="pt-1 flex items-center justify-center gap-1.5 text-xs text-[#5C5850]">
              <ShieldCheck className="w-4 h-4 text-[#8A6929]" />
              Complimentary insured shipping over $300 · 5-year warranty
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
