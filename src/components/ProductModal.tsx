import { useState, useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import {
  Product,
  SIZE_OPTIONS,
  FRAME_OPTIONS,
  PosterSizeId,
  FrameOptionId,
} from '../data/catalog';
import { PosterVisual } from './PosterVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, sizeId: PosterSizeId, frameId: FrameOptionId) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [sizeId, setSizeId] = useState<PosterSizeId>('25x35');
  const [frameId, setFrameId] = useState<FrameOptionId>('noir-mat');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    setSizeId('25x35');
    setFrameId('noir-mat');
    setAdded(false);
  }, [product?.id]);

  if (!product) return null;

  const selectedSize = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];
  const selectedFrame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
  const totalPrice = selectedSize.priceDt + selectedFrame.extraPriceDt;

  const handleAdd = () => {
    onAddToCart(product, sizeId, frameId);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 550);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.title}
      onClick={onClose}
    >
      <div
        className="animate-soft-fade relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[28px] bg-[#FBF8F4] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche produit"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#191816] shadow-sm transition-colors hover:bg-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative flex items-center justify-center bg-[#EFEAE4] p-6 md:p-8">
          <div className="w-full max-w-[310px] overflow-hidden rounded-2xl bg-[#ECE8E2] shadow-[0_18px_36px_rgba(24,20,16,0.12)]">
            <PosterVisual product={product} className="aspect-[3/4] w-full" />
          </div>
        </div>

        <div className="flex flex-col justify-between p-6 md:p-8">
          <div>
            <p className="text-xs text-[#857C72]">
              {product.category} · {product.subLabel}
            </p>
            <h2
              dir={product.isRtlTitle ? 'rtl' : 'ltr'}
              className={`mt-2 text-3xl font-normal text-[#191816] md:text-4xl ${
                product.isRtlTitle ? 'font-arabic text-right' : 'font-serif'
              }`}
            >
              {product.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5F5850]">
              {product.longDesc}
            </p>
            <p className="mt-3 text-xs text-[#7B7268]">
              {product.paperSpec} · {product.origin}
            </p>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                Format
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {SIZE_OPTIONS.map((opt) => {
                  const active = opt.id === sizeId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSizeId(opt.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap tabular-nums transition-all duration-200 ${
                        active
                          ? 'bg-[#161513] text-white'
                          : 'border border-[#DDD4C9] bg-white text-[#191816] hover:border-[#C89B2B]'
                      }`}
                    >
                      {opt.label} · {opt.priceDt} DT
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                Finition
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {FRAME_OPTIONS.map((opt) => {
                  const active = opt.id === frameId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFrameId(opt.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap tabular-nums transition-all duration-200 ${
                        active
                          ? 'border border-[#C89B2B] bg-[#C89B2B]/12 text-[#191816]'
                          : 'border border-[#DDD4C9] bg-white text-[#5F5850] hover:border-[#BFB4A6]'
                      }`}
                    >
                      {opt.label}
                      {opt.extraPriceDt > 0 ? ` (+${opt.extraPriceDt} DT)` : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-4 border-t border-[#E7DFD5] pt-5">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#7B7268]">Total</p>
              <p className="font-serif text-3xl font-medium leading-none tabular-nums text-[#191816]">
                {totalPrice} DT
              </p>
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-3 rounded-full bg-[#161513] py-2 pl-6 pr-2 text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap transition-all duration-200 hover:bg-[#2A2824]"
            >
              <span>{added ? 'Ajouté au panier' : 'Ajouter au panier'}</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                {added ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
