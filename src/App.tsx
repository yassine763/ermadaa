import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Leaf,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  User,
} from 'lucide-react';
import {
  BEST_SELLER_SLIDES,
  CATEGORY_TABS,
  CartItem,
  CategoryId,
  FAQ_ITEMS,
  FRAME_OPTIONS,
  FrameOptionId,
  HERO_TAGS,
  IMAGES,
  MARQUEE_WORDS,
  PRODUCTS,
  PlacedOrder,
  PosterSizeId,
  Product,
  SIZE_OPTIONS,
} from './data/catalog';
import { BrandMark, FacebookIcon, InstagramIcon, TikTokIcon } from './components/BrandMark';
import { FaqGoldFrame } from './components/FaqGoldFrame';
import { PosterVisual } from './components/PosterVisual';
import { ReviewsSection } from './components/ReviewsSection';
import { CartDrawer } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';
import { WallBuilderModal } from './components/WallBuilderModal';
import { AccountModal, SearchModal } from './components/SearchAndAccountModals';

const CART_STORAGE_KEY = 'ermada_cart_v3';
const ORDERS_STORAGE_KEY = 'ermada_orders_v3';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [orders, setOrders] = useState<PlacedOrder[]>(() =>
    readStorage<PlacedOrder[]>(ORDERS_STORAGE_KEY, []),
  );

  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [featuredSizeId, setFeaturedSizeId] = useState<PosterSizeId>('25x35');
  const [openFaqId, setOpenFaqId] = useState<string>('formats');

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [wallBuilderOpen, setWallBuilderOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setCartOpen(false);
        setSearchOpen(false);
        setAccountOpen(false);
        setWallBuilderOpen(false);
        setSelectedProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const featuredProduct = filteredProducts[0] ?? PRODUCTS[0];
  const gridProducts = useMemo(
    () => filteredProducts.filter((p) => p.id !== featuredProduct.id),
    [filteredProducts, featuredProduct.id],
  );

  const currentSlide = BEST_SELLER_SLIDES[slideIndex];

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategory = (category: Exclude<CategoryId, 'all'>) => {
    setActiveCategory(category);
    scrollToSection('collections');
  };

  const handleAddToCart = (
    product: Product,
    sizeId: PosterSizeId = '25x35',
    frameId: FrameOptionId = 'noir-mat',
  ) => {
    const size = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[0];
    const frame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
    const key = `${product.id}__${size.id}__${frame.id}`;
    const unitPriceDt = size.priceDt + frame.extraPriceDt;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          title: product.title,
          image: product.image,
          artworkVariant: product.artworkVariant,
          sizeId: size.id,
          sizeLabel: size.label,
          frameId: frame.id,
          frameLabel: frame.label,
          unitPriceDt,
          quantity: 1,
        },
      ];
    });
    triggerToast(`${product.title} (${size.label}) ajouté au panier`);
  };

  const handleAddWallSet = (
    products: Product[],
    sizeId: PosterSizeId,
    frameId: FrameOptionId,
  ) => {
    products.forEach((product) => handleAddToCart(product, sizeId, frameId));
    setCartOpen(true);
  };

  const handleAddCustomDesign = (
    imageDataUrl: string,
    customTitle: string,
    sizeId: PosterSizeId,
    frameId: FrameOptionId,
    withMat: boolean,
  ) => {
    const size = SIZE_OPTIONS.find((s) => s.id === sizeId) ?? SIZE_OPTIONS[1];
    const frame = FRAME_OPTIONS.find((f) => f.id === frameId) ?? FRAME_OPTIONS[0];
    const unitPriceDt = size.priceDt + frame.extraPriceDt;
    const matLabel = frameId === 'sans-cadre' ? '' : withMat ? ' · Passe-partout' : ' · Plein cadre';
    const key = `custom__${Date.now()}__${size.id}__${frame.id}`;

    setCart((prev) => [
      ...prev,
      {
        key,
        productId: `custom-${Date.now()}`,
        title: customTitle,
        image: imageDataUrl,
        sizeId: size.id,
        sizeLabel: size.label,
        frameId: frame.id,
        frameLabel: `${frame.label}${matLabel}`,
        unitPriceDt,
        quantity: 1,
      },
    ]);
    triggerToast(`${customTitle} (${size.label}) ajouté au panier`);
    setCartOpen(true);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const handlePlaceOrder = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const openProductById = (productId: string) => {
    const found = PRODUCTS.find((p) => p.id === productId);
    if (found) setSelectedProduct(found);
  };

  const getCategoryCount = (catId: CategoryId) => {
    if (catId === 'all') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.category === catId).length;
  };

  const marqueeLoop = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div id="top" className="min-h-screen bg-white text-[#191816]">
      {/* HERO SECTION */}
      <section className="w-full">
        <div className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#9E8A75]">
          <img
            src={IMAGES.hero}
            alt="Intérieur minimaliste Ermada avec affiches botaniques et abstraites encadrées"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(28,22,16,0.34) 0%, rgba(28,22,16,0.06) 38%, rgba(24,19,14,0.14) 70%, rgba(24,19,14,0.46) 100%)',
            }}
          />

          {/* Floating Hero Header */}
          <header className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7 lg:px-14 lg:pt-8">
            <a href="#top" aria-label="Ermada Accueil" className="shrink-0">
              <BrandMark size="md" />
            </a>

            <nav
              aria-label="Navigation principale"
              className="hidden items-center gap-7 rounded-full border border-white/25 bg-white/15 px-7 py-2.5 text-[13px] font-normal text-white/95 backdrop-blur-md md:flex"
            >
              <a href="#top" className="whitespace-nowrap transition-opacity hover:opacity-75">
                Accueil
              </a>
              <a
                href="#collections"
                className="whitespace-nowrap transition-opacity hover:opacity-75"
              >
                Collections
              </a>
              <a
                href="#formats"
                className="whitespace-nowrap transition-opacity hover:opacity-75"
              >
                Nos Formats
              </a>
              <a href="#avis" className="whitespace-nowrap transition-opacity hover:opacity-75">
                Avis Clients
              </a>
            </nav>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Rechercher"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/18 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/30"
              >
                <Search className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setAccountOpen(true)}
                aria-label="Mes commandes"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/18 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/30"
              >
                <User className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Ouvrir le panier"
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/18 text-white backdrop-blur-md transition-all duration-200 hover:bg-white/30"
              >
                <ShoppingBag className="h-4 w-4" />
                {totalItems > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#DFB54B] px-1 text-[10px] font-bold tabular-nums text-[#191816]">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </header>

          {/* Hero Foreground */}
          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-7 pt-10 sm:px-8 sm:pb-9 lg:px-14 lg:pb-11">
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
              <div className="animate-soft-fade pt-4 sm:pt-8">
                <h1 className="font-serif text-[clamp(4.2rem,9.2vw,8.2rem)] font-light leading-[0.88] tracking-[-0.025em] text-[#FBF5EC] drop-shadow-[0_2px_18px_rgba(32,24,16,0.18)]">
                  Ermada
                </h1>
                <button
                  type="button"
                  onClick={() => scrollToSection('collections')}
                  className="mt-7 inline-flex items-center gap-4 rounded-full bg-[#161513] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 ease-luxury hover:scale-[1.02] hover:bg-[#272420]"
                >
                  <span className="whitespace-nowrap">Voir la collection</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
              </div>

              <div className="flex flex-col items-start gap-6 lg:items-end lg:pt-8">
                <div className="relative max-w-[270px]">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-24 top-1/2 hidden -translate-y-1/2 items-center lg:flex"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FBF7F2] ring-[5px] ring-white/25" />
                    <span className="h-px w-20 bg-white/60" />
                  </span>
                  <p className="text-[13.5px] font-light leading-[1.58] text-[#FAF5EE] drop-shadow-[0_1px_10px_rgba(24,18,12,0.38)] lg:text-right">
                    Cadres botaniques, automobiles et calligraphies imprimés sur papier premium 230g
                    pour sublimer chaque intérieur en Tunisie.
                  </p>
                </div>

                <div className="relative mt-4 lg:mt-28 lg:mr-6">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-20 bottom-[55%] hidden items-center lg:flex"
                  >
                    <span className="h-2.5 w-2.5 rounded-full bg-[#FBF7F2] ring-[5px] ring-white/25" />
                    <span className="h-px w-16 bg-white/60" />
                  </span>
                  <button
                    type="button"
                    onClick={() => scrollToSection('formats')}
                    className="block w-[212px] overflow-hidden rounded-2xl border border-white/35 text-left shadow-lg transition-transform duration-300 ease-luxury hover:-translate-y-0.5"
                  >
                    <div className="bg-white/25 px-4 py-3 text-white backdrop-blur-md">
                      <p className="font-sans text-[13.5px] font-medium leading-tight">
                        Papier premium
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-white/90">
                        <Leaf className="h-3.5 w-3.5" />
                        <span>230g · Cadre inclus</span>
                      </p>
                    </div>
                    <div className="bg-[#F2E6D6] px-4 py-2 text-[12.5px] text-[#40372E]">
                      À partir de{' '}
                      <span className="font-semibold tabular-nums text-[#191816]">45 DT</span>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="flex max-w-[460px] flex-col gap-2.5">
                <div className="flex flex-wrap gap-2">
                  {HERO_TAGS.slice(0, 3).map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onClick={() => handleSelectCategory(tag.category)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/15 px-4 py-1.5 text-[12px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25 whitespace-nowrap"
                    >
                      <span>{tag.label}</span>
                      <Plus className="h-3 w-3 opacity-80" />
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  {HERO_TAGS.slice(3).map((tag) => (
                    <button
                      key={tag.label}
                      type="button"
                      onClick={() => handleSelectCategory(tag.category)}
                      className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-black/15 px-4 py-1.5 text-[12px] font-medium text-white backdrop-blur-md transition-colors hover:bg-white/25 whitespace-nowrap"
                    >
                      <span>{tag.label}</span>
                      <Plus className="h-3 w-3 opacity-80" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-start sm:self-end">
                <a
                  href="#footer"
                  aria-label="Instagram Ermada"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href="#footer"
                  aria-label="Facebook Ermada"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                >
                  <FacebookIcon className="h-4 w-4" />
                </a>
                <a
                  href="#footer"
                  aria-label="TikTok Ermada"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/15 text-white backdrop-blur-sm transition-colors hover:bg-white/25"
                >
                  <TikTokIcon className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEST SELLERS SECTION */}
      <section className="mx-auto max-w-[1260px] px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-[clamp(2.5rem,4.4vw,3.75rem)] font-normal leading-none tracking-[-0.015em] text-[#191816]">
            Best Sellers
          </h2>
          <div className="flex items-center gap-4">
            <span className="hidden h-px w-10 bg-[#C89B2B]/65 sm:inline-block" aria-hidden="true" />
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                scrollToSection('collections');
              }}
              className="inline-flex items-center gap-3.5 rounded-full bg-[#161513] py-1.5 pl-6 pr-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#2A2824]"
            >
              <span className="whitespace-nowrap">Voir tout</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Asymmetric Staircase 3-Card Layout */}
        <div className="mt-10 grid grid-cols-1 items-end gap-6 lg:grid-cols-[1.06fr_1.52fr]">
          {currentSlide[0] && (
            <article className="group relative h-[460px] overflow-hidden rounded-[26px] bg-[#ECE8E2] shadow-[0_14px_34px_rgba(24,20,16,0.06)] lg:h-[520px]">
              <button
                type="button"
                onClick={() => openProductById(currentSlide[0].productId)}
                className="block h-full w-full text-left"
                aria-label={`Découvrir ${currentSlide[0].title}`}
              >
                <img
                  src={currentSlide[0].image}
                  alt={currentSlide[0].imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent"
                />
              </button>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                {currentSlide[0].showTags && (
                  <div className="pointer-events-auto mb-4 flex flex-wrap gap-1.5">
                    {CATEGORY_TABS.slice(1).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => handleSelectCategory(tab.id as Exclude<CategoryId, 'all'>)}
                        className="inline-flex items-center gap-1 rounded-full border border-white/35 bg-black/22 px-3 py-1 text-[11px] text-white backdrop-blur-sm transition-colors hover:bg-white/28 whitespace-nowrap"
                      >
                        <span>{tab.label}</span>
                        <Plus className="h-2.5 w-2.5" />
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-medium text-white sm:text-xl">
                      {currentSlide[0].title}
                    </h3>
                    {currentSlide[0].subtitle && (
                      <p className="mt-0.5 text-[12px] text-white/85 tabular-nums">
                        {currentSlide[0].subtitle}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => openProductById(currentSlide[0].productId)}
                    aria-label={`Voir ${currentSlide[0].title}`}
                    className="pointer-events-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#191816] transition-transform duration-300 ease-luxury group-hover:translate-x-0.5"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          <div className="flex h-full flex-col justify-between gap-8">
            <div className="flex flex-col justify-between gap-5 pt-2 sm:flex-row sm:items-end lg:px-2">
              <div className="max-w-[390px]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B2B]">
                  Depuis 2022
                </p>
                <p className="mt-2 text-[13.5px] leading-[1.64] text-[#4E4740]">
                  Trois univers signatures — botanique apaisante, automobile de prestige et
                  calligraphie moderne — photographiés et encadrés avec soin en Tunisie.
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex(
                      (prev) => (prev - 1 + BEST_SELLER_SLIDES.length) % BEST_SELLER_SLIDES.length,
                    )
                  }
                  aria-label="Collection précédente"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EFECE7] text-[#8E867E] transition-colors hover:bg-[#E2DBD1] hover:text-[#191816]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev + 1) % BEST_SELLER_SLIDES.length)
                  }
                  aria-label="Collection suivante"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D4A537] text-white transition-colors hover:bg-[#C19129]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 items-end gap-6 sm:grid-cols-[1.16fr_0.94fr]">
              {currentSlide.slice(1).map((card) => (
                <article
                  key={card.id}
                  onClick={() => openProductById(card.productId)}
                  className={`group relative cursor-pointer overflow-hidden rounded-[26px] bg-[#ECE8E2] shadow-[0_14px_34px_rgba(24,20,16,0.06)] ${
                    card.heightVariant === 'medium'
                      ? 'h-[330px] lg:h-[365px]'
                      : 'h-[268px] lg:h-[290px]'
                  }`}
                >
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-luxury group-hover:scale-[1.035]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                    <div>
                      <h3 className="text-[15.5px] font-medium leading-snug text-white">
                        {card.title}
                      </h3>
                      {card.subtitle && (
                        <p className="mt-0.5 text-[12px] text-white/85 tabular-nums">
                          {card.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#191816] transition-transform duration-300 ease-luxury group-hover:translate-x-0.5">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CATALOG SECTION — TROUVE TON TABLEAU PARFAIT */}
      <section
        id="collections"
        className="mx-auto max-w-[1260px] px-4 pb-16 sm:px-6 md:pb-24 lg:px-8"
      >
        <div className="rounded-[32px] bg-[#F8F2EC] px-5 py-12 sm:px-10 md:px-14 md:py-16">
          <div className="text-center">
            <h2 className="mx-auto max-w-2xl font-serif text-[clamp(2.3rem,4.1vw,3.45rem)] font-normal leading-[1.06] text-[#191816] text-balance">
              Trouve ton tableau parfait
            </h2>
            <p className="mx-auto mt-4 max-w-[540px] text-[13.5px] leading-[1.64] text-[#5C554D]">
              Collection haute définition de 12 créations encadrées, disponibles en trois dimensions
              harmonieuses livrées prêtes à accrocher partout en Tunisie.
            </p>

            {/* Official Pricing Line */}
            <div
              id="formats"
              className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-[#E6DCD0] py-3.5 text-[13px] text-[#4C453E] tabular-nums"
            >
              {SIZE_OPTIONS.map((opt, idx) => (
                <span key={opt.id} className="inline-flex items-center gap-2 whitespace-nowrap">
                  <span>{opt.label}</span>
                  <span className="font-semibold text-[#191816]">{opt.priceDt} DT</span>
                  {idx < SIZE_OPTIONS.length - 1 && (
                    <span className="ml-4 hidden text-[#C89B2B] sm:inline" aria-hidden="true">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            {/* Category Filter Tabs */}
            <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
              {CATEGORY_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveCategory(tab.id)}
                    className={`rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                      active
                        ? 'bg-[#161513] text-white'
                        : 'border border-[#E3D8CC] bg-white/80 text-[#5C554D] hover:border-[#C89B2B] hover:text-[#191816]'
                    }`}
                  >
                    {tab.label} ({getCategoryCount(tab.id)})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Spotlight Item */}
          <div className="mt-12 grid grid-cols-1 items-center gap-8 border-b border-[#E6DCD0] pb-12 md:mt-14 md:grid-cols-[0.95fr_1.05fr] md:gap-14">
            <button
              type="button"
              onClick={() => setSelectedProduct(featuredProduct)}
              className="group mx-auto w-full max-w-[420px] overflow-hidden rounded-[24px] bg-[#ECE8E2] shadow-[0_14px_30px_rgba(24,20,16,0.08)]"
              aria-label={`Voir ${featuredProduct.title}`}
            >
              <PosterVisual
                product={featuredProduct}
                className="aspect-[3/4] w-full"
                imageClassName="transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-col items-start">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#C89B2B]">
                À la une · {featuredProduct.category}
              </p>
              <button
                type="button"
                onClick={() => setSelectedProduct(featuredProduct)}
                className="mt-2 text-left"
              >
                <h3
                  dir={featuredProduct.isRtlTitle ? 'rtl' : 'ltr'}
                  className={`text-[clamp(2rem,3.2vw,2.85rem)] font-normal leading-tight text-[#191816] ${
                    featuredProduct.isRtlTitle ? 'font-arabic text-right' : 'font-serif'
                  }`}
                >
                  {featuredProduct.title}
                </h3>
              </button>
              <p className="mt-3 max-w-[420px] text-[14px] leading-[1.68] text-[#5C554D]">
                {featuredProduct.longDesc}
              </p>

              {/* Format & Price Selector */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5">
                {SIZE_OPTIONS.map((opt) => {
                  const active = featuredSizeId === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setFeaturedSizeId(opt.id)}
                      className={`flex items-baseline gap-1.5 border-b-2 pb-1 text-[13px] whitespace-nowrap tabular-nums transition-colors ${
                        active
                          ? 'border-[#C89B2B] text-[#191816]'
                          : 'border-transparent text-[#6E675F] hover:text-[#191816]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      <span className="font-semibold text-[#191816]">{opt.priceDt} DT</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleAddToCart(featuredProduct, featuredSizeId, 'noir-mat')}
                  className="inline-flex items-center gap-3 rounded-full bg-[#161513] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-white transition-all duration-200 hover:bg-[#2A2824]"
                >
                  <span>Ajouter au panier</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#161513]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProduct(featuredProduct)}
                  className="px-4 py-2 text-xs font-medium text-[#5C554D] underline underline-offset-4 hover:text-[#191816]"
                >
                  Voir les finitions
                </button>
              </div>
            </div>
          </div>

          {/* Crisp Uniform Gallery Grid */}
          <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-11 sm:grid-cols-2 lg:grid-cols-3">
            {gridProducts.map((product) => (
              <article key={product.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(product)}
                  className="relative overflow-hidden rounded-[22px] bg-[#ECE8E2] shadow-[0_8px_24px_rgba(24,20,16,0.05)] transition-shadow duration-500 ease-luxury group-hover:shadow-[0_18px_36px_rgba(24,20,16,0.11)]"
                  aria-label={`Ouvrir ${product.title}`}
                >
                  <PosterVisual
                    product={product}
                    className="aspect-[3/4] w-full"
                    imageClassName="transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-4 flex flex-1 flex-col justify-between px-1">
                  <div>
                    <p className="text-[11.5px] text-[#7D7367]">{product.subLabel}</p>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="mt-1 text-left"
                    >
                      <h3
                        dir={product.isRtlTitle ? 'rtl' : 'ltr'}
                        className={`text-[22px] font-normal leading-snug text-[#191816] transition-colors group-hover:text-[#9C7618] ${
                          product.isRtlTitle ? 'font-arabic text-right' : 'font-serif'
                        }`}
                      >
                        {product.title}
                      </h3>
                    </button>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#5C554D]">
                      {product.shortDesc}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6DCD0] pt-3">
                    <span className="text-[13px] font-semibold tabular-nums text-[#191816]">
                      45 DT{' '}
                      <span className="font-normal text-[#7D7367]">· dès 25×35 cm</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(product, '25x35', 'noir-mat')}
                      className="rounded-full bg-[#161513] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white transition-colors duration-200 hover:bg-[#9C7618] whitespace-nowrap"
                    >
                      Ajouter
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FULL-WIDTH MODERN EDITORIAL MARQUEE */}
      <div
        className="relative w-full overflow-hidden border-y border-[#C89B2B]/20 bg-[#1C1916]/85 py-3.5 backdrop-blur-md md:py-4"
        aria-hidden="true"
      >
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(90deg, rgba(28,25,22,0.88) 0%, rgba(28,25,22,0) 100%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28"
          style={{
            background: 'linear-gradient(270deg, rgba(28,25,22,0.88) 0%, rgba(28,25,22,0) 100%)',
          }}
        />
        <div className="animate-marquee flex items-center">
          {marqueeLoop.map((word, idx) => (
            <span key={`${word}-${idx}`} className="flex items-center whitespace-nowrap">
              <span className="font-serif text-[clamp(1.2rem,2.1vw,1.8rem)] font-light uppercase tracking-[0.22em] text-[#F2EAE0]/75 transition-opacity duration-300">
                {word}
              </span>
              <span className="mx-8 h-3.5 w-px bg-[#D4A537]/40 md:mx-12" />
            </span>
          ))}
        </div>
      </div>

      {/* FULL-WIDTH "CRÉEZ VOTRE MUR" LIFESTYLE BANNER */}
      <section className="relative h-[420px] w-full overflow-hidden bg-[#C7B7A6] sm:h-[470px] md:h-[520px]">
        <img
          src={IMAGES.bannerWall}
          alt="Salon minimaliste beige avec grand cadre abstrait terracotta au-dessus du canapé"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(28,22,16,0.12) 0%, rgba(28,22,16,0.34) 55%, rgba(24,19,14,0.62) 100%)',
          }}
        />
        <div className="relative z-10 mx-auto flex h-full max-w-[1260px] items-center justify-end px-6 sm:px-10 lg:px-14">
          <div className="max-w-md text-left text-white">
            <h2 className="font-serif text-[clamp(2.6rem,4.6vw,4rem)] font-light leading-[1.02] tracking-[-0.015em] drop-shadow-sm">
              Créez votre mur
            </h2>
            <p className="mt-3 max-w-[330px] text-[14px] font-light leading-[1.6] text-white/90">
              Importez votre propre photo ou design, prévisualisez-le dans un cadre et commandez en
              quelques secondes.
            </p>
            <button
              type="button"
              onClick={() => setWallBuilderOpen(true)}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-[#FBF7F2] py-2 pl-6 pr-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#191816] shadow-md transition-transform duration-300 ease-luxury hover:scale-[1.02]"
            >
              <span className="whitespace-nowrap">Importer mon design</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#161513] text-white">
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* VERIFIED CUSTOMER REVIEWS SECTION */}
      <ReviewsSection />

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-[960px] px-4 pb-20 pt-6 sm:px-6 md:pb-24">
        <h2 className="text-center font-serif text-[clamp(2.15rem,3.6vw,3rem)] font-normal text-[#191816]">
          Questions Fréquentes
        </h2>

        <div className="mt-10 grid grid-cols-1 items-center gap-10 md:mt-12 md:grid-cols-[0.78fr_1.22fr]">
          <FaqGoldFrame />

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    isOpen
                      ? 'border-[#C89B2B]/80 bg-[#FBF6F0]'
                      : 'border-[#EAE2D8] bg-white hover:border-[#D7CCBE]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[13.5px] font-medium text-[#191816]"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-[#9C7618]" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#6E675F]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-[13px] leading-[1.65] text-[#5C554D]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DARK MATTE FOOTER */}
      <footer id="footer" className="w-full bg-[#111110] px-6 py-14 text-center text-[#EAE2D7]">
        <div className="mx-auto flex max-w-[1260px] flex-col items-center">
          <BrandMark size="lg" />

          <nav
            aria-label="Liens du pied de page"
            className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-[12.5px] text-[#BFB6AA]"
          >
            <a href="#collections" className="transition-colors hover:text-white">
              Collections
            </a>
            <a href="#formats" className="transition-colors hover:text-white">
              Formats & Tarifs
            </a>
            <a href="#avis" className="transition-colors hover:text-white">
              Avis Clients
            </a>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              className="transition-colors hover:text-white"
            >
              Suivi Commande
            </button>
          </nav>

          <div className="mt-6 flex items-center justify-center gap-4 text-[#DFD6CB]">
            <a
              href="#footer"
              aria-label="Instagram"
              className="transition-colors hover:text-[#DFB54B]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href="#footer"
              aria-label="Facebook"
              className="transition-colors hover:text-[#DFB54B]"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href="#footer"
              aria-label="TikTok"
              className="transition-colors hover:text-[#DFB54B]"
            >
              <TikTokIcon className="h-4 w-4" />
            </a>
          </div>

          <p className="mt-8 text-[11.5px] text-[#8E867B]">
            © 2026 ERMADA — Art mural minimaliste, Tunisie.
          </p>
          <p className="mt-1.5 text-[11.5px] tabular-nums text-[#7A7268]">
            25×35 cm : 45 DT · 35×45 cm : 59 DT · 40×60 cm : 79 DT
          </p>
        </div>
      </footer>

      {/* TOAST FEEDBACK */}
      {toastMessage && (
        <div className="animate-soft-fade fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#161513] px-5 py-3 text-xs font-medium text-white shadow-xl">
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="text-[#DFB54B] underline underline-offset-2"
          >
            Voir
          </button>
        </div>
      )}

      {/* INTERACTIVE MODALS & DRAWERS */}
      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <WallBuilderModal
        open={wallBuilderOpen}
        onClose={() => setWallBuilderOpen(false)}
        onAddSet={handleAddWallSet}
        onAddCustomDesign={handleAddCustomDesign}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
      />
    </div>
  );
}
