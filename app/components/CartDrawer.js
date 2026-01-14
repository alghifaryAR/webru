'use client';

import { useCart } from '../context/CartContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import styles from './CartDrawer.module.css';

export default function CartDrawer() {
  const router = useRouter();
  const { 
    items, 
    itemCount, 
    subtotal, 
    savings, 
    isOpen, 
    closeCart, 
    removeItem, 
    clearCart,
    formatPrice 
  } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    router.push('/cart');
  };

  return (
    <>
      {/* Overlay */}
      <div className={styles.overlay} onClick={closeCart} />
      
      {/* Drawer */}
      <div className={styles.drawer}>
        {/* Header */}
        <div className={styles.header}>
          <h3 className={styles.title}>
            🛒 Keranjang
            {itemCount > 0 && <span className={styles.count}>{itemCount}</span>}
          </h3>
          <button className={styles.closeBtn} onClick={closeCart}>✕</button>
        </div>

        {/* Content */}
        <div className={styles.content}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🛒</span>
              <p>Keranjang kosong</p>
              <Link href="/templates" className={styles.browseBtn} onClick={closeCart}>
                Lihat Template
              </Link>
            </div>
          ) : (
            <div className={styles.items}>
              {items.map((item) => (
                <div key={item.id} className={styles.item}>
                  <div className={styles.itemPreview}>
                    <div className={styles.itemThumb}>
                      {item.badge && <span className={styles.itemBadge}>{item.badge}</span>}
                    </div>
                  </div>
                  <div className={styles.itemInfo}>
                    <h4 className={styles.itemName}>{item.name}</h4>
                    <span className={styles.itemCategory}>{item.category}</span>
                    <div className={styles.itemPrices}>
                      <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
                      {item.originalPrice > item.price && (
                        <span className={styles.itemOriginalPrice}>
                          {formatPrice(item.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                  <button 
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.id)}
                    title="Hapus"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={styles.footer}>
            {savings > 0 && (
              <div className={styles.savings}>
                🎉 Hemat {formatPrice(savings)}!
              </div>
            )}
            <div className={styles.subtotal}>
              <span>Subtotal:</span>
              <strong>{formatPrice(subtotal)}</strong>
            </div>
            <button className={styles.checkoutBtn} onClick={handleCheckout}>
              Lanjut Checkout →
            </button>
            <button className={styles.clearBtn} onClick={clearCart}>
              Kosongkan Keranjang
            </button>
          </div>
        )}
      </div>
    </>
  );
}
