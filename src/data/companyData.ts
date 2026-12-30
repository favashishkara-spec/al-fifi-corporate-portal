export interface ProductCategory {
  id: string;
  name: string;
  shortDesc: string;
  editorialDesc: string;
  surfaceTint: string;
  textTone: 'dark' | 'light';
  image: string;
  highlights: string[];
  featuredBrands: string[];
}

export interface ServiceDivision {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  metrics: string;
  image: string;
}

export const COMPANY_CONTACT = {
  name: 'Al FiFi Trading Company',
  addressLine1: 'Modern Stores, King Faisal Street',
  addressLine2: 'Al Mahjar District, Jeddah',
  country: 'Kingdom of Saudi Arabia',
  whatsappDisplay: '+966 53 005 3668',
  whatsappUrl: 'https://wa.me/966530053668',
  email: 'foodfeefee@gmail.com',
  website: 'Alfifico.com',
  social: {
    facebook: 'https://www.facebook.com/p/Al-FIFI-Trading-CO-61581986474538/',
    linkedin: 'https://www.linkedin.com/company/al-fifi-trading-company/home/',
    instagram: 'https://www.instagram.com/fifitradingcompany/',
  },
};

export const HOME_STATS = [
  { value: '1,000+', label: 'Active SKUs' },
  { value: '50+', label: 'Branded Products' },
  { value: '25+', label: 'International Suppliers' },
  { value: '9+', label: 'Sourcing Countries' },
];

export const LOGISTICS_STATS = [
  { value: '125+', label: 'Containers Delivered' },
  { value: '6+', label: 'Warehouses' },
  { value: '50+', label: 'Employees' },
  { value: '3+', label: 'Cities Served' },
];

export const ALL_VERIFIED_STATS = [
  { value: '50+', label: 'Employees' },
  { value: '7+', label: 'Van Sales Operations' },
  { value: '6+', label: 'Warehouses' },
  { value: '3+', label: 'Cities Served' },
  { value: '1', label: 'Retail Outlet' },
  { value: '125+', label: 'Containers Delivered' },
  { value: '9+', label: 'Sourcing Countries' },
  { value: '25+', label: 'International Suppliers' },
  { value: '50+', label: 'Branded Products' },
  { value: '1,000+', label: 'SKUs' },
];

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: 'chocolates',
    name: 'Chocolates & Sweets',
    shortDesc:
      'Internationally recognised chocolate bars, boxed pralines, gift assortments, and everyday confectionery favourites curated for Saudi retail.',
    editorialDesc:
      'From impulse single-serve bars to seasonal gift boxes, we import and distribute the world’s most sought-after chocolate brands with climate-controlled care from port to shelf.',
    surfaceTint: '#F8F7F3',
    textTone: 'dark',
    image: `${import.meta.env.BASE_URL}images/cat-chocolates.jpg`,
    highlights: [
      'Fine milk, dark, and hazelnut chocolate bars',
      'Individually wrapped pralines and gift assortments',
      'Multipacks and wholesale display cartons',
    ],
    featuredBrands: ['Kinder', 'Ferrero Rocher', 'Cadbury', 'Mars', 'Toblerone', 'Bounty'],
  },
  {
    id: 'biscuits',
    name: 'Biscuits & Wafers',
    shortDesc:
      'Crisp layered wafers, European butter biscuits, and chocolate-coated treats tailored for supermarkets, cafés, and wholesale buyers.',
    editorialDesc:
      'A high-velocity selection of crisp wafers, filled biscuits, and tea-time favourites sourced from leading international bakeries and confectionery houses.',
    surfaceTint: '#DFF5F1',
    textTone: 'dark',
    image: `${import.meta.env.BASE_URL}images/cat-biscuits.jpg`,
    highlights: [
      'Chocolate-enrobed wafer fingers and bars',
      'Family-pack butter biscuits and shortbread',
      'Portion-packed café and hospitality formats',
    ],
    featuredBrands: ['Kinder', 'Nestlé', 'Cadbury', 'The Hershey Company'],
  },
  {
    id: 'snacks',
    name: 'Savoury Snacks',
    shortDesc:
      'Crisp savoury snacks, baked bites, and packaged impulse items delivering consistent shelf turnover across modern and traditional trade.',
    editorialDesc:
      'Carefully selected savoury snacks and packaged convenience foods engineered for strong retail velocity, dependable shelf life, and broad consumer appeal.',
    surfaceTint: '#F3F1EA',
    textTone: 'dark',
    image: `${import.meta.env.BASE_URL}images/cat-snacks.jpg`,
    highlights: [
      'Packaged crisps, pretzels, and baked snacks',
      'Single-serve impulse and sharing formats',
      'Consistent wholesale carton availability',
    ],
    featuredBrands: ['The Hershey Company', 'Mars', 'Nestlé'],
  },
  {
    id: 'spreads',
    name: 'Chocolate Spreads',
    shortDesc:
      'Velvety hazelnut, cocoa, and confectionery spreads in retail jars and foodservice formats for households, bakeries, and patisseries.',
    editorialDesc:
      'Rich, smooth chocolate and hazelnut spreads sourced from trusted European and international producers, available across family retail jars and wholesale cases.',
    surfaceTint: '#003B3B',
    textTone: 'light',
    image: `${import.meta.env.BASE_URL}images/cat-spreads.jpg`,
    highlights: [
      'Hazelnut cocoa spreads in retail glass jars',
      'Dual-flavour and white chocolate varieties',
      'Foodservice and bakery supply packs',
    ],
    featuredBrands: ['Ferrero Rocher', 'The Hershey Company', 'Cadbury'],
  },
];

export const SERVICE_DIVISIONS: ServiceDivision[] = [
  {
    id: 'sourcing',
    title: 'International Sourcing',
    subtitle: 'Global supplier network across 9+ countries',
    description:
      'We partner directly with over 25 international suppliers and confectionery manufacturers across nine or more sourcing countries, securing authentic branded products, competitive pricing, and reliable supply continuity.',
    metrics: '25+ international suppliers · 9+ countries',
    image: `${import.meta.env.BASE_URL}images/jeddah-port.jpg`,
  },
  {
    id: 'import',
    title: 'Import & Distribution',
    subtitle: 'Seamless Red Sea gateway into Jeddah',
    description:
      'With more than 125 containers delivered, our import operations manage international freight coordination, customs clearance, and regulatory compliance to bring global FMCG brands smoothly into the Kingdom.',
    metrics: '125+ containers delivered · Jeddah headquarters',
    image: `${import.meta.env.BASE_URL}images/jeddah-port.jpg`,
  },
  {
    id: 'wholesale',
    title: 'Wholesale Supply',
    subtitle: 'Structured B2B supply for regional trade',
    description:
      'Our B2B wholesale division serves supermarkets, hypermarkets, regional traders, and institutional buyers with consistent inventory across 1,000+ SKUs and 50+ branded products.',
    metrics: '1,000+ SKUs · 50+ branded products',
    image: `${import.meta.env.BASE_URL}images/logistics-warehouse.jpg`,
  },
  {
    id: 'warehousing',
    title: 'Warehousing',
    subtitle: 'Climate-conscious storage infrastructure',
    description:
      'Operating 6+ warehouses, we maintain organised, temperature-appropriate storage and inventory management so delicate chocolates and packaged foods retain peak quality from arrival to dispatch.',
    metrics: '6+ warehouses · Organised pallet operations',
    image: `${import.meta.env.BASE_URL}images/logistics-warehouse.jpg`,
  },
  {
    id: 'vansales',
    title: 'Van Sales',
    subtitle: 'Direct-to-store fleet agility',
    description:
      'Our 7+ dedicated van sales operations deliver directly to retail storefronts across 3+ Saudi cities, ensuring rapid replenishment, attentive account service, and dependable shelf presence.',
    metrics: '7+ van sales operations · 3+ cities served',
    image: `${import.meta.env.BASE_URL}images/hero-van.jpg`,
  },
  {
    id: 'retail',
    title: 'Retail Operations',
    subtitle: 'Direct consumer connection & merchandising',
    description:
      'Alongside our B2B distribution network, we operate a dedicated retail outlet that keeps us closely attuned to consumer preferences, seasonal demand, and modern merchandising standards.',
    metrics: '1 dedicated retail outlet · Direct market insight',
    image: `${import.meta.env.BASE_URL}images/retail-shelf.jpg`,
  },
];
