export type CategoryId =
  | 'all'
  | 'Botanique'
  | 'Automobile'
  | 'Calligraphie';

export type PosterSizeId = '25x35' | '35x45' | '40x60';

export type FrameOptionId = 'noir-mat' | 'chene-naturel' | 'sans-cadre';

export interface SizeOption {
  id: PosterSizeId;
  label: string;
  priceDt: number;
}

export interface FrameOption {
  id: FrameOptionId;
  label: string;
  extraPriceDt: number;
  borderClass: string;
}

export interface Product {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  image: string;
  imageAlt: string;
  category: Exclude<CategoryId, 'all'>;
  subLabel: string;
  basePriceDt: number;
  featured?: boolean;
  paperSpec: string;
  origin: string;
  isRtlTitle?: boolean;
  artworkVariant?: 'photo' | 'tawakkul' | 'alhamdulillah';
}

export interface BestSellerCard {
  id: string;
  productId: string;
  title: string;
  subtitle?: string;
  image: string;
  imageAlt: string;
  heightVariant: 'tall' | 'medium' | 'compact';
  showTags?: boolean;
}

export interface CustomerReview {
  id: string;
  quote: string;
  originalMessage: string;
  author: string;
  context: string;
  screenshot: string;
  screenshotAlt: string;
  isArabic?: boolean;
  hasCustomerPhoto?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  title: string;
  image: string;
  artworkVariant?: 'photo' | 'tawakkul' | 'alhamdulillah';
  sizeId: PosterSizeId;
  sizeLabel: string;
  frameId: FrameOptionId;
  frameLabel: string;
  unitPriceDt: number;
  quantity: number;
}

export interface PlacedOrder {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  governorate: string;
  address: string;
  totalDt: number;
  itemsCount: number;
  itemsSummary: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const IMAGES = {
  hero: '/src/assets/images/hero_ermada_interior_1798132336722.jpg',
  bannerWall: '/src/assets/images/poster_abstract_terracotta_1798132337011.jpg',
  botanicalSun: '/src/assets/images/frame_botanical_terracotta_sun_1798133241058.jpg',
  vasesPampas: '/src/assets/images/frame_terracotta_vases_pampas_1798133241305.jpg',
  porscheMono: '/src/assets/images/frame_porsche_911_gt3_mono_1798133243002.jpg',
  mercedesG63: '/src/assets/images/frame_mercedes_g63_minimal_1798133244256.jpg',
  calligraphyVerse: '/src/assets/images/frame_calligraphy_trust_plan_1798133241768.jpg',
  eucalyptus: '/src/assets/images/poster_botanical_eucalyptus_1798132337001.jpg',
  abstract: '/src/assets/images/poster_abstract_terracotta_1798132337011.jpg',
  sunset: '/src/assets/images/poster_coastal_sunset_1798132338920.jpg',
  lilies: '/src/assets/images/poster_pink_lilies_1798132339908.jpg',
  olive: '/src/assets/images/poster_dark_olive_leaf_1798132340717.jpg',
} as const;

export const CATEGORY_TABS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Toutes' },
  { id: 'Botanique', label: 'Botanique & Terracotta' },
  { id: 'Automobile', label: 'Automobile & Horizons' },
  { id: 'Calligraphie', label: 'Calligraphie' },
];

export const HERO_TAGS: { label: string; category: Exclude<CategoryId, 'all'> }[] = [
  { label: 'Botanique', category: 'Botanique' },
  { label: 'Terracotta', category: 'Botanique' },
  { label: 'Automobile', category: 'Automobile' },
  { label: 'Calligraphie', category: 'Calligraphie' },
  { label: 'Horizons', category: 'Automobile' },
];

export const SIZE_OPTIONS: SizeOption[] = [
  { id: '25x35', label: '25×35 cm', priceDt: 45 },
  { id: '35x45', label: '35×45 cm', priceDt: 59 },
  { id: '40x60', label: '40×60 cm', priceDt: 79 },
];

export const FRAME_OPTIONS: FrameOption[] = [
  {
    id: 'noir-mat',
    label: 'Cadre noir mat (inclus)',
    extraPriceDt: 0,
    borderClass: 'border-[6px] border-[#1A1918] shadow-md',
  },
  {
    id: 'chene-naturel',
    label: 'Cadre chêne naturel',
    extraPriceDt: 10,
    borderClass: 'border-[6px] border-[#B6936C] shadow-md',
  },
  {
    id: 'sans-cadre',
    label: 'Affiche seule',
    extraPriceDt: 0,
    borderClass: 'border border-[#DDD5CC]',
  },
];

export const PRODUCTS: Product[] = [
  // BOTANIQUE & TERRACOTTA (6 ultra-sharp 8K photos)
  {
    id: 'lys-roses',
    title: 'Lys Roses',
    shortDesc: 'Douceur florale poudrée pour une ambiance sereine et lumineuse.',
    longDesc:
      'Une composition florale délicate peinte à l’aquarelle sur papier coton texturé. Ses teintes poudrées et sauge illuminent un salon épuré ou une chambre baignée de lumière naturelle.',
    image: IMAGES.lilies,
    imageAlt: 'Cadre Ermada Lys Roses avec vase de lys frais sur mur clair',
    category: 'Botanique',
    subLabel: 'Floral · Rose poudré',
    basePriceDt: 45,
    featured: true,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'feuillage-arche-terracotta',
    title: 'Feuillage & Arche Terracotta',
    shortDesc: 'Feuillage olive profond, soleil ocre et arche terracotta épurée.',
    longDesc:
      'La pièce signature Ermada : une étude végétale sur fond sable rehaussée d’un soleil doré texturé et d’une arche terracotta aux lignes architecturales fines.',
    image: IMAGES.botanicalSun,
    imageAlt: 'Cadre Ermada Feuillage et Arche Terracotta sur mur lumineux',
    category: 'Botanique',
    subLabel: 'Signature · Terracotta',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'vases-terracotta-pampas',
    title: 'Vases Terracotta & Pampas',
    shortDesc: 'Céramiques sculpturales, herbe de pampa et eucalyptus doux.',
    longDesc:
      'Une nature morte minimaliste aux tonalités chaudes de terre cuite et de lin. Elle habille instantanément une salle à manger ou un coin lecture.',
    image: IMAGES.vasesPampas,
    imageAlt: 'Cadre Ermada Vases Terracotta et Pampas',
    category: 'Botanique',
    subLabel: 'Minimaliste · Terracotta',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'eucalyptus-vert',
    title: 'Eucalyptus Vert',
    shortDesc: 'Feuillages frais, esprit naturel et respiration apaisante.',
    longDesc:
      'Une branche d’eucalyptus dessinée avec finesse sur fond ivoire chaleureux. Idéale au-dessus d’une console en bois clair pour un rendu scandinave méditerranéen.',
    image: IMAGES.eucalyptus,
    imageAlt: 'Cadre Ermada Eucalyptus Vert au-dessus d’une console en chêne',
    category: 'Botanique',
    subLabel: 'Botanique · Sauge',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'feuilles-olivier',
    title: 'Feuilles d’Olivier',
    shortDesc: 'Teintes olive et terre profonde pour un intérieur chaleureux.',
    longDesc:
      'Inspirée des vergers méditerranéens, cette affiche superpose des feuilles d’olivier vert mousse et ombre brûlée pour une profondeur graphique raffinée.',
    image: IMAGES.olive,
    imageAlt: 'Cadre Ermada Feuilles d’Olivier sur mur vert profond',
    category: 'Botanique',
    subLabel: 'Botanique · Olive',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'arches-terracotta',
    title: 'Arches Terracotta',
    shortDesc: 'Formes organiques, argile chaude et ocre doux sur mur beige.',
    longDesc:
      'Un équilibre architectural d’arches courbes et de textures minérales en terracotta, rouille douce et sable clair. Idéal en grand format au-dessus du canapé.',
    image: IMAGES.abstract,
    imageAlt: 'Cadre Ermada Arches Terracotta au-dessus d’un canapé en lin beige',
    category: 'Botanique',
    subLabel: 'Abstrait · Argile',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },

  // AUTOMOBILE & HORIZONS (3 ultra-sharp 8K photos)
  {
    id: 'porsche-911-gt',
    title: 'Porsche 911 GT — Monochrome',
    shortDesc: 'Édition studio anthracite, lignes iconiques et éclairage dramatique.',
    longDesc:
      'Un tirage d’exception dédié aux passionnés d’automobile : silhouette 911 GT sur dégradé studio monochrome, encadrée en noir mat avec passe-partout blanc.',
    image: IMAGES.porscheMono,
    imageAlt: 'Cadre Ermada Porsche 911 GT Monochrome sur mur clair',
    category: 'Automobile',
    subLabel: 'Édition Collector',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'mercedes-g63',
    title: 'Mercedes-AMG G 63 — Studio',
    shortDesc: 'Silhouette boxy noire brillante sur fond albâtre minimaliste.',
    longDesc:
      'Présentation galerie épurée célébrant l’allure intemporelle du Classe G 63 sur fond clair contrasté. Finition mate anti-reflet prête à accrocher.',
    image: IMAGES.mercedesG63,
    imageAlt: 'Cadre Ermada Mercedes-AMG G 63 Studio Minimaliste',
    category: 'Automobile',
    subLabel: 'Luxe · G-Class',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },
  {
    id: 'coucher-soleil-cote',
    title: 'Coucher de Soleil Côte',
    shortDesc: 'Lumière dorée et horizon méditerranéen paisible.',
    longDesc:
      'L’instant suspendu où le soleil rase la mer calme. Un tirage photographique doux mêlant ambre doré, pêche tendre et reflets bleu gris.',
    image: IMAGES.sunset,
    imageAlt: 'Cadre Ermada Coucher de Soleil Côte sur mur beige minimaliste',
    category: 'Automobile',
    subLabel: 'Horizon · Méditerranée',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
  },

  // CALLIGRAPHIE & SPIRITIEL (1 crisp 8K photo + 2 Retina-sharp calligraphy frames)
  {
    id: 'ar-rahman-calligraphie',
    title: 'فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ',
    shortDesc: 'Calligraphie coranique élégante sur géométrie sable et mauve doux.',
    longDesc:
      'Verset de sourate Ar-Rahman tracé avec finesse en brun espresso profond sur fond sable pêche et étoile géométrique poudrée. Livré encadré prêt à offrir.',
    image: IMAGES.calligraphyVerse,
    imageAlt: 'Cadre Ermada Calligraphie Ar-Rahman sur mur clair',
    category: 'Calligraphie',
    subLabel: 'Calligraphie · Ar-Rahman',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
    isRtlTitle: true,
    artworkVariant: 'photo',
  },
  {
    id: 'trust-his-plan',
    title: 'Trust His Plan — تَوَكَّل',
    shortDesc: 'Calligraphie arabe profonde sur typographie terracotta poudrée.',
    longDesc:
      'Une pièce inspirante mêlant l’élégance du mot « تَوَكَّل » à une composition typographique minimaliste sur fond sable chaleureux.',
    image: '',
    imageAlt: 'Cadre Ermada Trust His Plan Tawakkul',
    category: 'Calligraphie',
    subLabel: 'Calligraphie · Sable',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
    artworkVariant: 'tawakkul',
  },
  {
    id: 'always-grateful',
    title: 'Always Grateful — الحَمدُ لِلّٰه',
    shortDesc: 'Duo bilingue apaisant aux teintes argile et brun espresso.',
    longDesc:
      'Un rappel quotidien de gratitude dessiné dans des tons naturels qui s’intègrent harmonieusement dans une entrée, un bureau ou un salon lumineux.',
    image: '',
    imageAlt: 'Cadre Ermada Always Grateful Alhamdulillah',
    category: 'Calligraphie',
    subLabel: 'Calligraphie · Gratitude',
    basePriceDt: 45,
    paperSpec: 'Papier mat premium 230g',
    origin: 'Imprimé & encadré en Tunisie',
    artworkVariant: 'alhamdulillah',
  },
];

export const BEST_SELLER_SLIDES: BestSellerCard[][] = [
  [
    {
      id: 'bs-1',
      productId: 'feuillage-arche-terracotta',
      title: 'Botanique & Terracotta',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.botanicalSun,
      imageAlt: 'Cadre Feuillage et Arche Terracotta Ermada',
      heightVariant: 'tall',
      showTags: true,
    },
    {
      id: 'bs-2',
      productId: 'porsche-911-gt',
      title: 'Collection Automobile',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.porscheMono,
      imageAlt: 'Cadre Porsche 911 GT Monochrome',
      heightVariant: 'medium',
    },
    {
      id: 'bs-3',
      productId: 'ar-rahman-calligraphie',
      title: 'Calligraphie & Spirituel',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.calligraphyVerse,
      imageAlt: 'Cadre Calligraphie Ar-Rahman Ermada',
      heightVariant: 'compact',
    },
  ],
  [
    {
      id: 'bs-4',
      productId: 'vases-terracotta-pampas',
      title: 'Vases & Pampas',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.vasesPampas,
      imageAlt: 'Cadre Vases Terracotta et Pampas',
      heightVariant: 'tall',
      showTags: true,
    },
    {
      id: 'bs-5',
      productId: 'mercedes-g63',
      title: 'Mercedes-AMG G 63',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.mercedesG63,
      imageAlt: 'Cadre Mercedes-AMG G 63 Studio',
      heightVariant: 'medium',
    },
    {
      id: 'bs-6',
      productId: 'coucher-soleil-cote',
      title: 'Horizons & Côte',
      subtitle: 'À partir de 45 DT',
      image: IMAGES.sunset,
      imageAlt: 'Cadre Coucher de Soleil Côte',
      heightVariant: 'compact',
    },
  ],
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    quote:
      '« Bien reçus ! Machallah, ils sont magnifiques en vrai, exactement comme sur les photos. »',
    originalMessage: 'Eyy woslouuna — Machallah jeww mahleehom aalekheer wllh',
    author: 'Client vérifié',
    context: 'Duo Botanique · Photo reçue',
    screenshot: '/assets/aistudio/image_988b73e3.png',
    screenshotAlt: 'Capture originale du message client avec photo des cadres accrochés',
    hasCustomerPhoto: true,
  },
  {
    id: 'rev-2',
    quote:
      '« Merci beaucoup, le rendu me plaît énormément. Que Dieu vous accorde réussite et bon courage ! »',
    originalMessage: 'Ey yaatik essaha aajebni barcha raby yjiblkom l9asem w bon courage',
    author: 'Cliente vérifiée',
    context: 'Calligraphie · Salon',
    screenshot: '/assets/aistudio/image_4b54aab3.png',
    screenshotAlt: 'Capture originale de l’avis client avec photo au-dessus du canapé',
    hasCustomerPhoto: true,
  },
  {
    id: 'rev-3',
    quote:
      '« Honnêtement, un travail d’une propreté et d’une finesse exceptionnelles. Bravo à toute l’équipe. »',
    originalMessage: 'Ama blhak Mashallah, Kadeh khdemaa ndhifaa w haja mashallah',
    author: 'Cliente vérifiée',
    context: 'Commande sur mesure · Tunisie',
    screenshot: '/assets/aistudio/image_e5c1adeb.png',
    screenshotAlt: 'Capture originale du retour client sur la finition soignée',
  },
  {
    id: 'rev-4',
    quote:
      '« Une qualité incroyable ! Même en format moyen (35×45 cm), le cadre est grand et impressionnant. Je recommande. »',
    originalMessage: 'El calite mech 3ediye — Me7lehe bsarra7a — kbir belgde ra8m eli ene 5thit el motwaset',
    author: 'Cliente vérifiée',
    context: 'Format 35×45 cm · Réachat prévu',
    screenshot: '/assets/aistudio/image_97fb8b75.png',
    screenshotAlt: 'Capture originale du message client soulignant la qualité et la taille',
  },
  {
    id: 'rev-5',
    quote:
      '« Que Dieu vous bénisse pour cette magnifique création, une vraie œuvre pleine de sens. »',
    originalMessage: 'بارك الله فيك و جعله في ميزان حسناتك',
    author: 'Cliente vérifiée',
    context: 'Cœur de Calligraphie & Tulipes',
    screenshot: '/assets/aistudio/image_d07d2c40.png',
    screenshotAlt: 'Capture originale du message client en arabe avec photo du cadre',
    isArabic: true,
    hasCustomerPhoto: true,
  },
  {
    id: 'rev-6',
    quote:
      '« Commande bien livrée, le rendu est vraiment au top. Merci beaucoup pour le sérieux ! »',
    originalMessage: 'Hahom wslouni wlhi kas7et hh — Yaatik saha',
    author: 'Client vérifié',
    context: 'Collection Automobile · Livraison rapide',
    screenshot: '/assets/aistudio/image_2f6a7b1d.png',
    screenshotAlt: 'Capture originale du retour client après réception',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'formats',
    question: 'Quels sont les formats et tarifs disponibles ?',
    answer:
      'Toutes nos affiches Ermada sont proposées en trois formats standards : 25×35 cm à 45 DT, 35×45 cm à 59 DT et 40×60 cm à 79 DT. Impression haute définition sur papier mat épais 230g.',
  },
  {
    id: 'cadre',
    question: 'Le cadre est-il inclus ?',
    answer:
      'Oui, chaque tableau est livré avec son cadre noir mat prêt à accrocher et sa protection frontale. Une finition chêne naturel (+10 DT) ou affiche seule sont également disponibles sur demande.',
  },
  {
    id: 'livraison',
    question: 'Quels sont les délais de livraison en Tunisie ?',
    answer:
      'Expédition rapide sous 24h à 48h ouvrées partout en Tunisie. Livraison offerte à partir de 150 DT d’achat et paiement sécurisé à la livraison.',
  },
];

export const TUNISIA_GOVERNORATES = [
  'Tunis',
  'Ariana',
  'Ben Arous',
  'Manouba',
  'Nabeul',
  'Bizerte',
  'Sousse',
  'Monastir',
  'Mahdia',
  'Sfax',
  'Kairouan',
  'Gabès',
  'Médenine',
  'Djerba',
  'Béja',
  'Jendouba',
  'Kasserine',
  'Sidi Bouzid',
  'Gafsa',
  'Tozeur',
];

export const MARQUEE_WORDS = [
  'ART',
  'BOTANIQUE',
  'AUTOMOBILE',
  'CALLIGRAPHIE',
  'DÉCO',
  'TUNISIE',
];
