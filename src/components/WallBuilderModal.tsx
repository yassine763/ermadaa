import { useRef, useState } from 'react';
import {
  ArrowRight,
  ImagePlus,
  Maximize2,
  Minimize2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  FRAME_OPTIONS,
  FrameOptionId,
  PRODUCTS,
  PosterSizeId,
  Product,
  SIZE_OPTIONS,
} from '../data/catalog';
import { PosterVisual } from './PosterVisual';

interface WallBuilderModalProps {
  open: boolean;
  onClose: () => void;
  onAddSet: (products: Product[], sizeId: PosterSizeId, frameId: FrameOptionId) => void;
  onAddCustomDesign: (
    imageDataUrl: string,
    customTitle: string,
    sizeId: PosterSizeId,
    frameId: FrameOptionId,
    withMat: boolean,
  ) => void;
}

type BuilderMode = 'gallery' | 'upload';

export function WallBuilderModal({
  open,
  onClose,
  onAddSet,
  onAddCustomDesign,
}: WallBuilderModalProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [mode, setMode] = useState<BuilderMode>('upload');
  const [count, setCount] = useState<2 | 3>(3);
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'feuillage-arche-terracotta',
    'vases-terracotta-pampas',
    'ar-rahman-calligraphie',
  ]);

  const [frameId, setFrameId] = useState<FrameOptionId>('noir-mat');
  const [sizeId, setSizeId] = useState<PosterSizeId>('35x45');

  // Custom upload state
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [customFileName, setCustomFileName] = useState('');
  const [customTitle, setCustomTitle] = useState('');
  const [withMat, setWithMat] = useState(true);
  const [fitMode, setFitMode] = useState<'cover' | 'contain'>('cover');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');

  if (!open) return null;

  const activeProducts = selectedIds
    .slice(0, count)
    .map((id) => PRODUCTS.find((p) => p.id === id) ?? PRODUCTS[0]);

  const frame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
  const size = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[1];
  const unitPrice = size.priceDt + frame.extraPriceDt;
  const totalPrice = mode === 'upload' ? unitPrice : unitPrice * count;

  const handleFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Veuillez importer une image valide (JPG, PNG ou WebP).');
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      setUploadError('Image trop volumineuse (maximum 12 Mo).');
      return;
    }
    setUploadError('');
    setCustomFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCustomImage(reader.result);
        setMode('upload');
      }
    };
    reader.onerror = () => {
      setUploadError('Impossible de lire ce fichier image.');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const cyclePrintAtSlot = (slotIndex: number) => {
    setSelectedIds((prev) => {
      const next = [...prev];
      const currentIdx = PRODUCTS.findIndex((p) => p.id === next[slotIndex]);
      const nextProduct = PRODUCTS[(currentIdx + 1) % PRODUCTS.length];
      next[slotIndex] = nextProduct.id;
      return next;
    });
  };

  const handleConfirm = () => {
    if (mode === 'upload') {
      if (!customImage) {
        setUploadError('Importez d’abord votre image pour la voir dans le cadre.');
        return;
      }
      const title = customTitle.trim() || 'Création personnalisée';
      onAddCustomDesign(customImage, title, sizeId, frameId, withMat);
      onClose();
      return;
    }
    onAddSet(activeProducts, sizeId, frameId);
    onClose();
  };

  const frameBorderStyle =
    frameId === 'noir-mat'
      ? 'bg-[#171614] p-[11px] sm:p-[13px] shadow-[0_24px_50px_rgba(24,20,16,0.28)]'
      : frameId === 'chene-naturel'
        ? 'bg-[#B6936C] p-[11px] sm:p-[13px] shadow-[0_24px_50px_rgba(62,42,22,0.25)]'
        : 'bg-white p-0 shadow-[0_18px_40px_rgba(24,20,16,0.16)] ring-1 ring-[#D9CFC2]';

  const previewAspectClass =
    sizeId === '40x60'
      ? 'w-[225px] sm:w-[255px] aspect-[2/3]'
      : sizeId === '35x45'
        ? 'w-[225px] sm:w-[260px] aspect-[3.5/4.5]'
        : 'w-[210px] sm:w-[240px] aspect-[2.5/3.5]';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-3 backdrop-blur-[3px] sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Créez votre mur Ermada"
      onClick={onClose}
    >
      <div
        className="animate-soft-fade relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-[#FBF8F4] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Clean Mode Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E7DFD5] px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <h2 className="font-serif text-2xl font-normal text-[#191816] sm:text-3xl">
              Créez votre mur
            </h2>
            <p className="mt-0.5 text-xs text-[#6E675F]">
              {mode === 'upload'
                ? 'Importez votre photo ou design et visualisez-le instantanément dans un cadre.'
                : 'Cliquez sur un cadre pour changer d’affiche parmi nos 12 créations.'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <div className="flex items-center rounded-full border border-[#DDD4C9] bg-[#F2ECE4] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('upload');
                  setUploadError('');
                }}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  mode === 'upload'
                    ? 'bg-[#161513] text-white'
                    : 'text-[#5C554D] hover:text-[#191816]'
                }`}
              >
                Votre design
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('gallery');
                  setUploadError('');
                }}
                className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold whitespace-nowrap transition-colors ${
                  mode === 'gallery'
                    ? 'bg-[#161513] text-white'
                    : 'text-[#5C554D] hover:text-[#191816]'
                }`}
              >
                Nos créations
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le configurateur"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DDD4C9] text-[#191816] hover:bg-[#EFE7DE]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.95fr]">
          {/* Left Preview Stage */}
          <div
            onDragOver={(e) => {
              if (mode !== 'upload') return;
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`relative flex min-h-[340px] items-center justify-center px-6 py-10 transition-colors sm:min-h-[430px] md:px-10 ${
              isDragging ? 'ring-2 ring-inset ring-[#C89B2B]' : ''
            }`}
            style={{
              background:
                'linear-gradient(155deg, #EAE2D7 0%, #DED2C4 58%, #D3C4B4 100%)',
            }}
          >
            {/* Subtle diagonal daylight shadow matching studio gallery aesthetic */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(125deg, rgba(255,252,248,0.34) 0%, transparent 45%, rgba(65,50,36,0.10) 100%)',
              }}
            />

            {mode === 'upload' ? (
              <div className="relative flex flex-col items-center">
                <div
                  className={`relative transition-all duration-300 ease-luxury ${frameBorderStyle} ${previewAspectClass}`}
                >
                  <div
                    className={`flex h-full w-full items-center justify-center overflow-hidden bg-[#FAF6F0] transition-all duration-200 ${
                      withMat && frameId !== 'sans-cadre' ? 'p-4 sm:p-5' : 'p-0'
                    }`}
                  >
                    {customImage ? (
                      <img
                        src={customImage}
                        alt={customTitle || 'Aperçu de votre design encadré'}
                        className={`h-full w-full ${
                          fitMode === 'cover' ? 'object-cover' : 'object-contain bg-[#FAF6F0]'
                        }`}
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="flex h-full w-full flex-col items-center justify-center border border-dashed border-[#CBBFAF] bg-[#F5EFE8] px-4 text-center text-[#6E675F] transition-colors hover:border-[#C89B2B] hover:text-[#191816]"
                      >
                        <ImagePlus className="h-7 w-7 text-[#9C7618]" />
                        <span className="mt-2.5 font-serif text-lg leading-tight text-[#191816]">
                          Votre design ici
                        </span>
                        <span className="mt-1 text-[11px] leading-snug text-[#7B7268]">
                          Cliquez ou glissez une photo (JPG, PNG, WebP)
                        </span>
                      </button>
                    )}
                  </div>
                </div>

                {customImage && (
                  <div className="mt-4 flex items-center gap-2 rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-medium text-[#191816] shadow-sm backdrop-blur-sm">
                    <button
                      type="button"
                      onClick={() =>
                        setFitMode((prev) => (prev === 'cover' ? 'contain' : 'cover'))
                      }
                      className="inline-flex items-center gap-1 hover:text-[#9C7618]"
                    >
                      {fitMode === 'cover' ? (
                        <>
                          <Minimize2 className="h-3 w-3" />
                          <span>Afficher en entier</span>
                        </>
                      ) : (
                        <>
                          <Maximize2 className="h-3 w-3" />
                          <span>Remplir le cadre</span>
                        </>
                      )}
                    </button>
                    <span className="text-[#CBBFAF]" aria-hidden="true">
                      |
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomImage(null);
                        setCustomFileName('');
                      }}
                      className="inline-flex items-center gap-1 text-[#7D665C] hover:text-[#191816]"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Retirer</span>
                    </button>
                  </div>
                )}

                <p className="mt-3 text-[11px] tracking-wide text-[#5C5145]">
                  Aperçu · {size.label} · {frame.label}
                </p>
              </div>
            ) : (
              <div className="relative flex w-full items-center justify-center gap-4 md:gap-5">
                {activeProducts.map((product, index) => (
                  <button
                    key={`${product.id}-${index}`}
                    type="button"
                    onClick={() => cyclePrintAtSlot(index)}
                    title="Cliquer pour changer d’affiche"
                    className={`group relative overflow-hidden rounded-lg shadow-[0_14px_28px_rgba(24,20,16,0.16)] transition-transform duration-300 ease-luxury hover:-translate-y-1 ${
                      count === 3 ? 'w-1/3 max-w-[165px]' : 'w-1/2 max-w-[195px]'
                    }`}
                  >
                    <PosterVisual product={product} compact className="aspect-[3/4] w-full" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/70 px-2 py-1.5 text-[10px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      Changer
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Controls Panel */}
          <div className="flex flex-col justify-between p-6 md:p-7">
            <div className="space-y-5">
              {mode === 'upload' ? (
                <>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                      1. Importez votre image
                    </p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handleFile(e.target.files?.[0])}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="mt-2.5 flex w-full items-center justify-center gap-2.5 rounded-2xl border border-dashed border-[#CBBFAF] bg-white px-4 py-3.5 text-xs font-semibold text-[#191816] transition-colors hover:border-[#C89B2B] hover:bg-[#FBF6F0]"
                    >
                      <Upload className="h-4 w-4 text-[#9C7618]" />
                      <span className="truncate">
                        {customFileName ? `Changer : ${customFileName}` : 'Choisir un fichier image'}
                      </span>
                    </button>
                    {uploadError && (
                      <p className="mt-2 text-[11.5px] font-medium text-[#8C5B12]">
                        {uploadError}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-design-title"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]"
                    >
                      Nom de votre tableau (optionnel)
                    </label>
                    <input
                      id="custom-design-title"
                      type="text"
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="Ex: Photo souvenir, Illustration salon..."
                      className="mt-2 w-full rounded-xl border border-[#DDD4C9] bg-white px-3.5 py-2.5 text-xs text-[#191816] outline-none placeholder:text-[#9D9388] focus:border-[#C89B2B]"
                    />
                  </div>
                </>
              ) : (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                    Disposition
                  </p>
                  <div className="mt-2 flex gap-2">
                    {[2, 3].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setCount(n as 2 | 3)}
                        className={`rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                          count === n
                            ? 'bg-[#161513] text-white'
                            : 'border border-[#DDD4C9] bg-white text-[#191816]'
                        }`}
                      >
                        {n === 2 ? 'Diptyque (2)' : 'Triptyque (3)'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                  {mode === 'upload' ? '2. Format' : 'Format de chaque affiche'}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSizeId(opt.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium tabular-nums transition-colors ${
                        sizeId === opt.id
                          ? 'bg-[#161513] text-white'
                          : 'border border-[#DDD4C9] bg-white text-[#191816] hover:border-[#C89B2B]'
                      }`}
                    >
                      {opt.label} · {opt.priceDt} DT
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#6E675F]">
                  {mode === 'upload' ? '3. Finition du cadre' : 'Finition des cadres'}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {FRAME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFrameId(opt.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors ${
                        frameId === opt.id
                          ? 'border border-[#C89B2B] bg-[#C89B2B]/12 text-[#191816]'
                          : 'border border-[#DDD4C9] bg-white text-[#5F5850]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {mode === 'upload' && frameId !== 'sans-cadre' && (
                  <div className="mt-2.5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setWithMat(true)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                        withMat
                          ? 'bg-[#EFE6DB] text-[#191816] ring-1 ring-[#C89B2B]/60'
                          : 'text-[#6E675F] hover:text-[#191816]'
                      }`}
                    >
                      Passe-partout blanc
                    </button>
                    <button
                      type="button"
                      onClick={() => setWithMat(false)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors ${
                        !withMat
                          ? 'bg-[#EFE6DB] text-[#191816] ring-1 ring-[#C89B2B]/60'
                          : 'text-[#6E675F] hover:text-[#191816]'
                      }`}
                    >
                      Plein cadre
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Footer CTA */}
            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E7DFD5] pt-5">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#7B7268]">
                  {mode === 'upload' ? 'Cadre sur mesure' : `Ensemble ${count} cadres`}
                </p>
                <p className="font-serif text-3xl font-medium leading-none tabular-nums text-[#191816]">
                  {totalPrice} DT
                </p>
              </div>
              <button
                type="button"
                onClick={handleConfirm}
                className="inline-flex items-center gap-3 rounded-full bg-[#161513] py-2 pl-5 pr-2 text-xs font-semibold uppercase tracking-[0.1em] text-white whitespace-nowrap transition-colors hover:bg-[#2A2824]"
              >
                <span>{mode === 'upload' ? 'Commander ce cadre' : 'Ajouter l’ensemble'}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
