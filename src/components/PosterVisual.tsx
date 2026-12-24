import { Product } from '../data/catalog';

interface PosterVisualProps {
  product: Product;
  className?: string;
  imageClassName?: string;
  compact?: boolean;
}

export function PosterVisual({
  product,
  className = '',
  imageClassName = '',
  compact = false,
}: PosterVisualProps) {
  if (product.artworkVariant === 'tawakkul' || product.artworkVariant === 'alhamdulillah') {
    const isTawakkul = product.artworkVariant === 'tawakkul';
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#ECEAE6] ${className}`}
      >
        {/* Subtle studio wall sunlight shadows matching generated 8K photos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(128deg, rgba(255,255,255,0.45) 0%, rgba(232,229,224,0.18) 42%, rgba(196,191,184,0.32) 70%, rgba(242,240,236,0.4) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-8 top-1/4 h-24 w-[140%] -rotate-[22deg] bg-white/30 blur-md"
        />

        {/* Slim matte black gallery frame */}
        <div
          className={`relative flex aspect-[3/4.1] flex-col items-center justify-center bg-[#181715] shadow-[0_18px_36px_rgba(24,20,16,0.18)] ${
            compact ? 'w-[68%] p-[3px]' : 'w-[62%] p-[7px] sm:p-[8px]'
          }`}
        >
          <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-[#E7C9AF]">
            {/* Warm cotton paper texture tone */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(circle at 25% 20%, rgba(255,248,240,0.45), transparent 62%), linear-gradient(145deg, rgba(220,185,155,0.15), rgba(145,105,82,0.12))',
              }}
            />

            {/* Background stacked typography */}
            <div
              className={`relative flex flex-col items-center justify-center text-center select-none font-serif font-semibold uppercase leading-[0.86] tracking-[-0.02em] text-[#9A6E6B]/85 ${
                compact ? 'text-[10px]' : 'text-[clamp(1.7rem,3.4vw,2.65rem)]'
              }`}
            >
              <span>{isTawakkul ? 'TRUST' : 'ALWAYS'}</span>
              <span>{isTawakkul ? 'HIS PLAN' : 'GRATEFUL'}</span>
            </div>

            {/* Razor-sharp centered Arabic calligraphy */}
            <span
              dir="rtl"
              className={`font-arabic absolute inset-0 flex items-center justify-center font-bold text-[#3D1418] drop-shadow-[0_1px_1px_rgba(255,245,235,0.35)] ${
                compact ? 'text-[14px]' : 'text-[clamp(2.2rem,4.6vw,3.55rem)]'
              }`}
            >
              {isTawakkul ? 'تَوَكَّل' : 'الحَمدُ لِلّٰه'}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#ECE8E2] ${className}`}>
      <img
        src={product.image}
        alt={product.imageAlt}
        referrerPolicy="no-referrer"
        loading="lazy"
        className={`h-full w-full object-cover object-center ${imageClassName}`}
      />
    </div>
  );
}
