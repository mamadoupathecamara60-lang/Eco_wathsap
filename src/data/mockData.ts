import { CountryDialCode, Currency, PaymentMethod, Product, Shop, VendorAccount } from '@/types';

export const COUNTRY_CODES: CountryDialCode[] = [
  { code: '+224', country: 'Guinée', flag: '🇬🇳', placeholder: '622 12 34 56' },
  { code: '+225', country: "Côte d'Ivoire", flag: '🇨🇮', placeholder: '07 12 34 56 78' },
  { code: '+221', country: 'Sénégal', flag: '🇸🇳', placeholder: '77 123 45 67' },
  { code: '+223', country: 'Mali', flag: '🇲🇱', placeholder: '76 12 34 56' },
  { code: '+226', country: 'Burkina Faso', flag: '🇧🇫', placeholder: '70 12 34 56' },
  { code: '+237', country: 'Cameroun', flag: '🇨🇲', placeholder: '6 77 12 34 56' },
  { code: '+228', country: 'Togo', flag: '🇹🇬', placeholder: '90 12 34 56' },
  { code: '+229', country: 'Bénin', flag: '🇧🇯', placeholder: '97 12 34 56' },
  { code: '+33', country: 'France', flag: '🇫🇷', placeholder: '6 12 34 56 78' },
];

export const CURRENCIES: { value: Currency; label: string }[] = [
  { value: 'GNF', label: 'Franc Guinéen (GNF)' },
  { value: 'FCFA', label: 'Franc CFA (FCFA)' },
  { value: 'EUR', label: 'Euro (€ / EUR)' },
  { value: 'USD', label: 'Dollar ($ / USD)' },
];

export const PAYMENT_OPTIONS: PaymentMethod[] = [
  'Espèces',
  'Orange Money',
  'MTN MoMo',
  'Wave',
];

export const PRODUCT_CATEGORIES: string[] = [
  'Mode & Accessoires',
  'Électronique',
  'Beauté & Soins',
  'Alimentation',
  'Maison & Déco',
  'Chaussures',
];

export const MOCK_SHOPS: Shop[] = [
  {
    id: 'shop-1',
    slug: 'chez-aicha',
    name: 'Chez Aïcha Mode & Beauté',
    description:
      'Boutique tendance à Conakry : sacs de luxe, robes wax modernes, parfums originaux et accessoires livrés en moins de 2h.',
    logoUrl:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    countryCode: '+224',
    whatsappPhone: '622112233',
    currency: 'GNF',
    paymentMethods: ['Espèces', 'Orange Money', 'MTN MoMo'],
    isVerified: true,
    email: 'aicha@ecowatshap.com',
  },
  {
    id: 'shop-2',
    slug: 'dakar-tech-store',
    name: 'Dakar Tech Store',
    description:
      'Accessoires smartphones, montres connectées et écouteurs sans fil garantis 6 mois avec paiement à la livraison à Dakar.',
    logoUrl:
      'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=300&q=80',
    countryCode: '+221',
    whatsappPhone: '771234567',
    currency: 'FCFA',
    paymentMethods: ['Espèces', 'Wave', 'Orange Money'],
    isVerified: true,
    email: 'tech@ecowatshap.com',
  },
];

export const MOCK_VENDORS: VendorAccount[] = [
  {
    id: 'vendor-1',
    email: 'aicha@ecowatshap.com',
    password: 'password123',
    shopId: 'shop-1',
  },
  {
    id: 'vendor-2',
    email: 'tech@ecowatshap.com',
    password: 'password123',
    shopId: 'shop-2',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    shopId: 'shop-1',
    name: 'Sac à main Cuir Élégance',
    price: 350000,
    category: 'Mode & Accessoires',
    description: 'Sac bandoulière finition dorée, parfait pour vos sorties et événements.',
    imageUrl:
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-01T10:00:00Z',
  },
  {
    id: 'prod-2',
    shopId: 'shop-1',
    name: 'Robe Wax Royale Chic',
    price: 420000,
    category: 'Mode & Accessoires',
    description: 'Coupe cintrée moderne en tissu wax 100% coton haute qualité.',
    imageUrl:
      'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-02T10:00:00Z',
  },
  {
    id: 'prod-3',
    shopId: 'shop-1',
    name: 'Coffret Parfum Oud Intense 100ml',
    price: 280000,
    category: 'Beauté & Soins',
    description: 'Tenue longue durée 24h aux notes boisées et ambrées.',
    imageUrl:
      'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-03T10:00:00Z',
  },
  {
    id: 'prod-4',
    shopId: 'shop-1',
    name: 'Sneakers Confort Blanc',
    price: 390000,
    category: 'Chaussures',
    description: 'Semelle souple ultra légère, pointures disponibles du 37 au 42.',
    imageUrl:
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-04T10:00:00Z',
  },
  {
    id: 'prod-5',
    shopId: 'shop-1',
    name: 'Sérum Éclat Vitamine C',
    price: 165000,
    category: 'Beauté & Soins',
    description: 'Illumine le teint et hydrate intensément au quotidien.',
    imageUrl:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80',
    inStock: false,
    createdAt: '2026-12-05T10:00:00Z',
  },
  {
    id: 'prod-6',
    shopId: 'shop-1',
    name: 'Lunettes de Soleil Polarisées',
    price: 120000,
    category: 'Mode & Accessoires',
    description: 'Protection UV400 avec étui rigide offert.',
    imageUrl:
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-06T10:00:00Z',
  },
  {
    id: 'prod-7',
    shopId: 'shop-2',
    name: 'Écouteurs Sans Fil Pro ANC',
    price: 25000,
    category: 'Électronique',
    description: 'Réduction active du bruit, autonomie 24h avec boîtier de charge.',
    imageUrl:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-06T12:00:00Z',
  },
  {
    id: 'prod-8',
    shopId: 'shop-2',
    name: 'Montre Connectée Sport AMOLED',
    price: 35000,
    category: 'Électronique',
    description: 'Étanche IP68, appels Bluetooth et suivi cardiaque.',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
    inStock: true,
    createdAt: '2026-12-07T12:00:00Z',
  },
];
