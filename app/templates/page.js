'use client';

import { useState } from 'react';
import TemplateCard from '../components/TemplateCard';
import styles from './page.module.css';

// Complete template data - Neubrutalism Collection
const allTemplates = [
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
    features: ['Bold Colors', 'Cover Opening', 'Floating Nav']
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
    features: ['Dark Theme', 'Neon Glow', 'Music Player']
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
    features: ['Soft Colors', 'Sticky Header', 'Timeline']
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
    features: ['90s Style', 'Pixel Art', 'Retro Fonts']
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
    features: ['Sweet Colors', 'Playful Icons', 'Bold Shadow']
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
    features: ['Cyberpunk Style', 'Neon Effects', 'Futuristic']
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
    features: ['Bright Yellow', 'Happy Vibes', 'Bold Design']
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
    features: ['Pink & Blue', 'Dreamy', 'Soft Shadows']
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
    features: ['Bold Blue', 'Sharp Edges', 'Modern Look']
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
    features: ['Orange Gradient', 'Warm Tones', 'Bold Typography']
  },
  {
    id: 11,
    name: 'Mint Fresh',
    slug: 'mint-fresh',
    price: 249000,
    originalPrice: 499000,
    category: 'Pastel',
    badge: null,
    isPopular: false,
    features: ['Fresh Green', 'Clean Layout', 'Minimalist']
  },
  {
    id: 12,
    name: 'Purple Haze',
    slug: 'purple-haze',
    price: 329000,
    originalPrice: 659000,
    category: 'Dark Mode',
    badge: 'New',
    isPopular: true,
    features: ['Purple Theme', 'Gradient Glow', 'Modern']
  },
  {
    id: 13,
    name: 'Coral Reef',
    slug: 'coral-reef',
    price: 279000,
    originalPrice: 559000,
    category: 'Neubrutalism',
    badge: 'Sale',
    isPopular: false,
    features: ['Coral Pink', 'Ocean Vibes', 'Fresh Look']
  },
  {
    id: 14,
    name: 'Monochrome Bold',
    slug: 'monochrome-bold',
    price: 269000,
    originalPrice: 539000,
    category: 'Minimalis',
    badge: null,
    isPopular: false,
    features: ['Black & White', 'Typography Focus', 'Clean']
  },
  {
    id: 15,
    name: 'Tropical Punch',
    slug: 'tropical-punch',
    price: 299000,
    originalPrice: 599000,
    category: 'Neubrutalism',
    badge: 'Hot',
    isPopular: true,
    features: ['Tropical Colors', 'Fun Pattern', 'Vibrant']
  },
  {
    id: 16,
    name: 'Lavender Bliss',
    slug: 'lavender-bliss',
    price: 259000,
    originalPrice: 519000,
    category: 'Pastel',
    badge: 'New',
    isPopular: false,
    features: ['Lavender Theme', 'Elegant', 'Soft Aesthetic']
  },
  {
    id: 17,
    name: 'Cherry Pop',
    slug: 'cherry-pop',
    price: 289000,
    originalPrice: 579000,
    category: 'Neubrutalism',
    badge: null,
    isPopular: false,
    features: ['Cherry Red', 'Bold Accents', 'Playful']
  },
  {
    id: 18,
    name: 'Galaxy Night',
    slug: 'galaxy-night',
    price: 389000,
    originalPrice: 779000,
    category: 'Dark Mode',
    badge: 'Premium',
    isPopular: true,
    features: ['Space Theme', 'Star Animation', 'Cosmic']
  },
  {
    id: 19,
    name: 'Peach Perfect',
    slug: 'peach-perfect',
    price: 249000,
    originalPrice: 499000,
    category: 'Pastel',
    badge: 'Sale',
    isPopular: false,
    features: ['Peach Tones', 'Warm Feel', 'Romantic']
  },
  {
    id: 20,
    name: 'Lime Twist',
    slug: 'lime-twist',
    price: 279000,
    originalPrice: 559000,
    category: 'Neubrutalism',
    badge: 'New',
    isPopular: false,
    features: ['Lime Green', 'Fresh Energy', 'Bold Lines']
  },
  // === CLASSIC COLLECTION ===
  {
    id: 21,
    name: 'Romantic Rose',
    slug: 'romantic-rose',
    price: 199000,
    originalPrice: 399000,
    category: 'Romantis',
    badge: null,
    isPopular: false,
    features: ['RSVP Online', 'Gallery Foto', 'Maps Integration']
  },
  {
    id: 22,
    name: 'Elegant Gold',
    slug: 'elegant-gold',
    price: 249000,
    originalPrice: 499000,
    category: 'Elegan',
    badge: null,
    isPopular: false,
    features: ['Background Music', 'Countdown Timer', 'Love Story']
  },
  {
    id: 23,
    name: 'Minimalist White',
    slug: 'minimalist-white',
    price: 149000,
    originalPrice: 299000,
    category: 'Minimalis',
    badge: 'Sale',
    isPopular: false,
    features: ['Clean Design', 'Fast Loading', 'Mobile Friendly']
  },
  {
    id: 24,
    name: 'Garden Party',
    slug: 'garden-party',
    price: 199000,
    originalPrice: 399000,
    category: 'Nature',
    badge: null,
    isPopular: false,
    features: ['Floral Animation', 'Guest Book', 'Photo Gallery']
  },
  {
    id: 25,
    name: 'Modern Geometric',
    slug: 'modern-geometric',
    price: 229000,
    originalPrice: 459000,
    category: 'Modern',
    badge: null,
    isPopular: false,
    features: ['Bold Shapes', 'Animation', 'Dark Mode']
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
    features: ['Pirate Theme', 'Neubrutalism', 'Cover Animation']
  },
];

const categories = ['Semua', 'Neubrutalism', 'Dark Mode', 'Pastel', 'Minimalis', 'Modern', 'Romantis', 'Elegan', 'Nature', 'Nautical'];

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [sortBy, setSortBy] = useState('popular');

  // Filter templates
  const filteredTemplates = allTemplates.filter(template => {
    if (activeCategory === 'Semua') return true;
    return template.category === activeCategory;
  });

  // Sort templates
  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      case 'popular':
      default:
        return b.isPopular - a.isPopular;
    }
  });

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.badge}>🔥 Koleksi Neubrutalism Terbaru!</span>
          <h1 className={styles.title}>
            Template Undangan 
            <span className={styles.highlight}> Trendy & Modern</span>
          </h1>
          <p className={styles.subtitle}>
            25+ template dengan desain Neubrutalism yang bold, colorful, dan super kekinian!
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className={styles.filters}>
        <div className={styles.container}>
          <div className={styles.filterRow}>
            {/* Categories */}
            <div className={styles.categories}>
              {categories.map((category) => (
                <button
                  key={category}
                  className={`${styles.categoryBtn} ${activeCategory === category ? styles.active : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className={styles.sort}>
              <label>Urutkan:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="popular">Populer</option>
                <option value="newest">Terbaru</option>
                <option value="price-low">Harga Terendah</option>
                <option value="price-high">Harga Tertinggi</option>
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className={styles.resultsCount}>
            Menampilkan <strong>{sortedTemplates.length}</strong> template
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section className={styles.templates}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {sortedTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>

          {sortedTemplates.length === 0 && (
            <div className={styles.noResults}>
              <span className={styles.noResultsEmoji}>😕</span>
              <h3>Tidak ada template ditemukan</h3>
              <p>Coba pilih kategori lain</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
