'use client';

import Link from 'next/link';
import styles from './PreviewBuyButton.module.css';

export default function PreviewBuyButton({ 
  templateSlug, 
  templateName, 
  price = 349000, 
  originalPrice = 699000 
}) {
  const discount = Math.round((1 - price / originalPrice) * 100);

  return (
    <div className={styles.floatingPanel}>
      <div className={styles.panelContent}>
        <div className={styles.panelInfo}>
          <span className={styles.badge}>🔥 -{discount}%</span>
          <span className={styles.templateName}>{templateName}</span>
        </div>
        
        <div className={styles.panelPrice}>
          <span className={styles.originalPrice}>Rp {originalPrice.toLocaleString('id-ID')}</span>
          <span className={styles.currentPrice}>Rp {price.toLocaleString('id-ID')}</span>
        </div>

        <Link href={`/checkout/${templateSlug}`} className={styles.buyBtn}>
          🛒 Beli Sekarang
        </Link>
      </div>
      
      <Link href="/templates" className={styles.backLink}>
        ← Lihat Template Lain
      </Link>
    </div>
  );
}
