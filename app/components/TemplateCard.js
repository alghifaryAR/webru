'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import styles from './TemplateCard.module.css';

export default function TemplateCard({ template }) {
  const { addItem, isInCart } = useCart();
  const {
    id,
    name,
    slug,
    image,
    price,
    originalPrice,
    category,
    badge,
    features,
    isPopular
  } = template;

  const inCart = isInCart(slug);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!inCart) {
      addItem(template);
    }
  };

  return (
    <article className={`${styles.card} ${isPopular ? styles.popular : ''}`}>
      {/* Badge */}
      {badge && (
        <span className={`${styles.badge} ${styles[`badge${badge}`]}`}>
          {badge === 'Hot' && '🔥 '}
          {badge === 'New' && '✨ '}
          {badge === 'Sale' && '💰 '}
          {badge === 'Premium' && '⭐ '}
          {badge}
        </span>
      )}

      {/* Image */}
      <div className={styles.imageWrapper}>
        <div className={styles.imagePlaceholder} style={{ backgroundColor: getRandomColor(id) }}>
          <span className={styles.imageEmoji}>💒</span>
          <span className={styles.imageName}>{name}</span>
        </div>
        <div className={styles.overlay}>
          <Link href={`/templates/${slug}`} className="btn btn-primary">
            Lihat Detail
          </Link>
          <Link href={`/preview/${slug}`} className="btn btn-outline" target="_blank">
            Live Preview
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <span className={styles.category}>{category}</span>
        <h3 className={styles.title}>{name}</h3>
        
        {/* Features */}
        <ul className={styles.features}>
          {features?.slice(0, 3).map((feature, index) => (
            <li key={index}>✓ {feature}</li>
          ))}
        </ul>

        {/* Price */}
        <div className={styles.priceRow}>
          <div className={styles.prices}>
            <span className={styles.price}>Rp {price.toLocaleString('id-ID')}</span>
            {originalPrice && (
              <span className={styles.originalPrice}>
                Rp {originalPrice.toLocaleString('id-ID')}
              </span>
            )}
          </div>
          {originalPrice && (
            <span className={styles.discount}>
              -{Math.round((1 - price / originalPrice) * 100)}%
            </span>
          )}
        </div>

        {/* Actions */}
        <div className={styles.cardActions}>
          <button 
            className={`${styles.cartBtn} ${inCart ? styles.inCart : ''}`}
            onClick={handleAddToCart}
            disabled={inCart}
          >
            {inCart ? '✓ Di Keranjang' : '🛒'}
          </button>
          <Link href={`/checkout/${slug}`} className={styles.buyBtn}>
            Beli Sekarang
          </Link>
        </div>
      </div>
    </article>
  );
}

// Helper function for placeholder colors - Neubrutalism palette
function getRandomColor(id) {
  const colors = [
    '#FF6B9D', // Pink
    '#B76CFD', // Purple
    '#FFE066', // Yellow
    '#7DFFB3', // Mint
    '#6BD4FF', // Cyan
    '#FF7F7F', // Coral
    '#A855F7', // Violet
    '#08d9d6', // Teal
    '#FFB366', // Orange
    '#e94560', // Red
    '#52de97', // Green
    '#1a1a2e', // Dark
  ];
  return colors[id % colors.length];
}
