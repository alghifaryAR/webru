// Template data with prices
export const templates = [
  // === NEUBRUTALISM COLLECTION (FEATURED) ===
  {
    id: 1,
    name: 'Neubrutalism Pop',
    slug: 'neubrutalism-pop',
    price: 299000,
    originalPrice: 599000,
    category: 'Neubrutalism',
    badge: 'Hot',
    isPopular: true,
    features: ['Bold Colors', 'Cover Opening', 'Floating Nav'],
    description: 'Template dengan desain Neubrutalism yang bold dan colorful.'
  },
  {
    id: 2,
    name: 'Midnight Groove',
    slug: 'midnight-groove',
    price: 349000,
    originalPrice: 699000,
    category: 'Dark Mode',
    badge: 'New',
    isPopular: true,
    features: ['Dark Theme', 'Neon Glow', 'Music Player'],
    description: 'Tema gelap dengan efek neon yang memukau.'
  },
  {
    id: 3,
    name: 'Pastel Dreams',
    slug: 'pastel-dreams',
    price: 279000,
    originalPrice: 559000,
    category: 'Pastel',
    badge: 'Hot',
    isPopular: true,
    features: ['Soft Colors', 'Sticky Header', 'Timeline'],
    description: 'Warna pastel yang lembut dan romantis.'
  },
  {
    id: 4,
    name: 'Retro Vibes',
    slug: 'retro-vibes',
    price: 319000,
    originalPrice: 639000,
    category: 'Neubrutalism',
    badge: 'New',
    isPopular: true,
    features: ['90s Style', 'Pixel Art', 'Retro Fonts'],
    description: 'Gaya retro 90an yang nostalgic.'
  },
  {
    id: 5,
    name: 'Candy Crush',
    slug: 'candy-crush',
    price: 289000,
    originalPrice: 579000,
    category: 'Neubrutalism',
    badge: 'Hot',
    isPopular: true,
    features: ['Sweet Colors', 'Playful Icons', 'Bold Shadow'],
    description: 'Warna-warna manis yang playful.'
  },
  {
    id: 6,
    name: 'Neon City',
    slug: 'neon-city',
    price: 369000,
    originalPrice: 739000,
    category: 'Dark Mode',
    badge: 'Premium',
    isPopular: true,
    features: ['Cyberpunk Style', 'Neon Effects', 'Futuristic'],
    description: 'Gaya cyberpunk dengan efek neon futuristik.'
  },
  {
    id: 7,
    name: 'Sunshine Yellow',
    slug: 'sunshine-yellow',
    price: 259000,
    originalPrice: 519000,
    category: 'Neubrutalism',
    badge: null,
    isPopular: false,
    features: ['Bright Yellow', 'Happy Vibes', 'Bold Design'],
    description: 'Warna kuning cerah yang ceria.'
  },
  {
    id: 8,
    name: 'Cotton Candy',
    slug: 'cotton-candy',
    price: 269000,
    originalPrice: 539000,
    category: 'Pastel',
    badge: 'Sale',
    isPopular: false,
    features: ['Pink & Blue', 'Dreamy', 'Soft Shadows'],
    description: 'Kombinasi pink dan biru yang dreamy.'
  },
  {
    id: 9,
    name: 'Electric Blue',
    slug: 'electric-blue',
    price: 299000,
    originalPrice: 599000,
    category: 'Neubrutalism',
    badge: 'New',
    isPopular: true,
    features: ['Bold Blue', 'Sharp Edges', 'Modern Look'],
    description: 'Biru elektrik yang bold dan modern.'
  },
  {
    id: 10,
    name: 'Sunset Blaze',
    slug: 'sunset-blaze',
    price: 309000,
    originalPrice: 619000,
    category: 'Neubrutalism',
    badge: 'Hot',
    isPopular: false,
    features: ['Orange Gradient', 'Warm Tones', 'Bold Typography'],
    description: 'Gradien sunset yang hangat.'
  },
  {
    id: 26,
    name: 'Sea Adventure',
    slug: 'sea-adventure',
    price: 349000,
    originalPrice: 699000,
    category: 'Nautical',
    badge: 'New',
    isPopular: true,
    features: ['Pirate Theme', 'Neubrutalism', 'Cover Animation'],
    description: 'Tema petualangan laut dengan gaya Neubrutalism.'
  }
];

// Get template by slug
export const getTemplateBySlug = (slug) => {
  return templates.find(t => t.slug === slug);
};

// Get all templates
export const getAllTemplates = () => {
  return templates;
};

// Format price to IDR
export const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

// Generate order number
export const generateOrderNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `WED-${year}${month}-${random}`;
};

// Generate access token
export const generateAccessToken = () => {
  return Math.random().toString(36).substring(2) + 
         Math.random().toString(36).substring(2) + 
         Date.now().toString(36);
};

// Generate invitation slug
export const generateInvitationSlug = (groomName, brideName) => {
  const groom = groomName.toLowerCase().split(' ')[0] || 'groom';
  const bride = brideName.toLowerCase().split(' ')[0] || 'bride';
  const random = Math.random().toString(36).substring(2, 6);
  return `${groom}-${bride}-${random}`;
};
