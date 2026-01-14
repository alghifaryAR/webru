import Link from 'next/link';
import TemplateCard from './TemplateCard';
import styles from './TemplateShowcase.module.css';

// Sample template data
const templates = [
  {
    id: 1,
    name: 'Neubrutalism Pop',
    slug: 'neubrutalism-pop',
    price: 299000,
    originalPrice: 599000,
    category: 'Trendy',
    badge: 'Hot',
    isPopular: true,
    features: ['Bold Design', 'Cover Opening', 'Floating Navigation']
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
    features: ['Dark Theme', 'Neon Glow Effects', 'Music Player']
  },
  {
    id: 3,
    name: 'Pastel Dreams',
    slug: 'pastel-dreams',
    price: 279000,
    originalPrice: 559000,
    category: 'Soft & Sweet',
    badge: 'Hot',
    isPopular: true,
    features: ['Soft Pastel Colors', 'Sticky Header', 'Love Story Timeline']
  },
  {
    id: 4,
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
    id: 5,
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
    id: 6,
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
    id: 7,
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
    id: 8,
    name: 'Modern Geometric',
    slug: 'modern-geometric',
    price: 229000,
    originalPrice: 459000,
    category: 'Modern',
    badge: null,
    isPopular: false,
    features: ['Bold Shapes', 'Animation', 'Dark Mode']
  },
];

export default function TemplateShowcase() {
  return (
    <section className={styles.showcase}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>🎨 Template Populer</span>
          <h2 className={styles.title}>
            Temukan Template 
            <span className={styles.highlight}> Favoritmu</span>
          </h2>
          <p className={styles.subtitle}>
            Koleksi template undangan digital yang cantik dan mudah dikustomisasi
          </p>
        </div>

        {/* Filter */}
        <div className={styles.filter}>
          <button className={`${styles.filterBtn} ${styles.active}`}>Semua</button>
          <button className={styles.filterBtn}>Trendy 🔥</button>
          <button className={styles.filterBtn}>Dark Mode</button>
          <button className={styles.filterBtn}>Romantis</button>
          <button className={styles.filterBtn}>Minimalis</button>
          <button className={styles.filterBtn}>Modern</button>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {templates.map((template) => (
            <TemplateCard key={template.id} template={template} />
          ))}
        </div>

        {/* View All */}
        <div className={styles.viewAll}>
          <Link href="/templates" className="btn btn-primary btn-lg">
            Lihat Semua Template →
          </Link>
        </div>
      </div>
    </section>
  );
}
