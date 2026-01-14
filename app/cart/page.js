'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import styles from './page.module.css';

export default function CartPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { 
    items, 
    itemCount, 
    subtotal, 
    originalTotal,
    savings, 
    removeItem, 
    clearCart,
    formatPrice 
  } = useCart();

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleApplyCoupon = () => {
    // Demo coupon codes
    const coupons = {
      'DISKON10': { discount: 0.1, name: '10% OFF' },
      'HEMAT50K': { discount: 50000, name: 'Rp50.000 OFF', isFixed: true },
      'NEWUSER': { discount: 0.15, name: '15% OFF untuk user baru' }
    };

    const coupon = coupons[couponCode.toUpperCase()];
    if (coupon) {
      setCouponApplied(coupon);
    } else {
      alert('Kode kupon tidak valid');
    }
  };

  const getCouponDiscount = () => {
    if (!couponApplied) return 0;
    if (couponApplied.isFixed) {
      return Math.min(couponApplied.discount, subtotal);
    }
    return subtotal * couponApplied.discount;
  };

  const total = subtotal - getCouponDiscount();

  const handleCheckout = () => {
    if (items.length === 0) return;
    
    if (!user) {
      // Save redirect and go to login
      localStorage.setItem('webru_redirect', '/cart');
      router.push('/login');
      return;
    }

    // Navigate to checkout with first item (or multi-item checkout)
    if (items.length === 1) {
      router.push(`/checkout/${items[0].slug}`);
    } else {
      // For multiple items, we'll pass cart data
      localStorage.setItem('webru_checkout_items', JSON.stringify(items));
      router.push('/checkout/bundle');
    }
  };

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <div className={styles.emptyCart}>
          <div className={styles.emptyIcon}>🛒</div>
          <h1 className={styles.emptyTitle}>Keranjang Kosong</h1>
          <p className={styles.emptyDesc}>
            Belum ada template di keranjang Anda. Yuk, pilih template undangan impianmu!
          </p>
          <Link href="/templates" className={styles.browseBtn}>
            Lihat Semua Template
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>🛒 Keranjang Belanja</h1>
          <p className={styles.subtitle}>{itemCount} template siap di-checkout</p>
        </div>

        <div className={styles.content}>
          {/* Cart Items */}
          <div className={styles.cartSection}>
            <div className={styles.cartItems}>
              {items.map((item, index) => (
                <div key={item.id} className={styles.cartItem}>
                  <div className={styles.itemNumber}>{index + 1}</div>
                  <div className={styles.itemPreview}>
                    <div className={styles.itemThumb}>
                      {item.badge && <span className={styles.itemBadge}>{item.badge}</span>}
                      <span className={styles.templateIcon}>💒</span>
                    </div>
                  </div>
                  <div className={styles.itemInfo}>
                    <h3 className={styles.itemName}>{item.name}</h3>
                    <span className={styles.itemCategory}>{item.category}</span>
                    <Link href={`/preview/${item.slug}`} className={styles.previewLink}>
                      Lihat Preview →
                    </Link>
                  </div>
                  <div className={styles.itemPricing}>
                    {item.originalPrice > item.price && (
                      <span className={styles.originalPrice}>
                        {formatPrice(item.originalPrice)}
                      </span>
                    )}
                    <span className={styles.price}>{formatPrice(item.price)}</span>
                  </div>
                  <button
                    className={styles.removeBtn}
                    onClick={() => removeItem(item.id)}
                    title="Hapus dari keranjang"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>

            <button className={styles.clearBtn} onClick={clearCart}>
              Kosongkan Keranjang
            </button>
          </div>

          {/* Order Summary */}
          <div className={styles.summarySection}>
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Ringkasan Pesanan</h2>

              {/* Pricing Details */}
              <div className={styles.pricingDetails}>
                <div className={styles.pricingRow}>
                  <span>Subtotal ({itemCount} item)</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                
                {savings > 0 && (
                  <div className={`${styles.pricingRow} ${styles.savings}`}>
                    <span>Hemat</span>
                    <span>-{formatPrice(savings)}</span>
                  </div>
                )}

                {couponApplied && (
                  <div className={`${styles.pricingRow} ${styles.couponDiscount}`}>
                    <span>
                      Kupon: {couponApplied.name}
                      <button 
                        className={styles.removeCoupon}
                        onClick={() => setCouponApplied(null)}
                      >
                        ✕
                      </button>
                    </span>
                    <span>-{formatPrice(getCouponDiscount())}</span>
                  </div>
                )}
              </div>

              {/* Coupon Input */}
              {!couponApplied && (
                <div className={styles.couponSection}>
                  <input
                    type="text"
                    placeholder="Kode kupon"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className={styles.couponInput}
                  />
                  <button 
                    className={styles.couponBtn}
                    onClick={handleApplyCoupon}
                    disabled={!couponCode}
                  >
                    Pakai
                  </button>
                </div>
              )}

              {/* Total */}
              <div className={styles.totalSection}>
                <div className={styles.totalRow}>
                  <span>Total</span>
                  <span className={styles.totalPrice}>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <button 
                className={styles.checkoutBtn}
                onClick={handleCheckout}
                disabled={loading}
              >
                {loading ? 'Memproses...' : (
                  user ? 'Lanjut ke Pembayaran →' : 'Login untuk Checkout'
                )}
              </button>

              {!user && (
                <p className={styles.loginNote}>
                  Sudah punya akun? <Link href="/login">Masuk di sini</Link>
                </p>
              )}

              {/* Benefits */}
              <div className={styles.benefits}>
                <div className={styles.benefit}>
                  <span>✅</span> Akses selamanya
                </div>
                <div className={styles.benefit}>
                  <span>✅</span> Free revisi unlimited
                </div>
                <div className={styles.benefit}>
                  <span>✅</span> Support 24/7
                </div>
                <div className={styles.benefit}>
                  <span>✅</span> RSVP & Analytics
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className={styles.paymentMethods}>
              <p>Metode Pembayaran:</p>
              <div className={styles.methodIcons}>
                <span title="BCA">🏦</span>
                <span title="Mandiri">🏦</span>
                <span title="BNI">🏦</span>
                <span title="GoPay">📱</span>
                <span title="OVO">📱</span>
                <span title="DANA">📱</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className={styles.recommendations}>
          <h3>💡 Template Lainnya yang Mungkin Kamu Suka</h3>
          <Link href="/templates" className={styles.viewMoreBtn}>
            Lihat Semua Template
          </Link>
        </div>
      </div>
    </div>
  );
}
