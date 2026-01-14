'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { generateOrderNumber, generateAccessToken } from '../../lib/templates';
import styles from '../[slug]/page.module.css';

export default function BundleCheckoutPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { items, subtotal, clearCart, formatPrice } = useCart();
  
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    groomName: '',
    brideName: '',
    customerName: user?.name || '',
    customerEmail: user?.email || '',
    customerPhone: user?.phone || '',
    coupleNames: [] // Array for each template
  });

  useEffect(() => {
    if (items.length === 0) {
      router.push('/cart');
      return;
    }

    // Initialize couple names for each template
    setFormData(prev => ({
      ...prev,
      customerName: user?.name || prev.customerName,
      customerEmail: user?.email || prev.customerEmail,
      customerPhone: user?.phone || prev.customerPhone,
      coupleNames: items.map(item => ({
        slug: item.slug,
        groomName: '',
        brideName: ''
      }))
    }));
  }, [items, user, router]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCoupleChange = (index, field, value) => {
    const newCoupleNames = [...formData.coupleNames];
    newCoupleNames[index] = { ...newCoupleNames[index], [field]: value };
    setFormData({ ...formData, coupleNames: newCoupleNames });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create orders for each item
      const orders = items.map((item, index) => {
        const orderNumber = generateOrderNumber();
        const accessToken = generateAccessToken();
        const coupleData = formData.coupleNames[index] || {};

        return {
          orderNumber,
          accessToken,
          templateSlug: item.slug,
          templateName: item.name,
          groomName: coupleData.groomName || 'Groom',
          brideName: coupleData.brideName || 'Bride',
          customerName: formData.customerName,
          customerEmail: formData.customerEmail,
          customerPhone: formData.customerPhone,
          accountEmail: user?.email || formData.customerEmail,
          amount: item.price,
          paymentStatus: 'pending',
          paymentMethod: 'Demo',
          createdAt: new Date().toISOString()
        };
      });

      // Save to localStorage (demo mode)
      const existingOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
      localStorage.setItem('webru_demo_orders', JSON.stringify([...existingOrders, ...orders]));

      // Simulate demo payment
      setStep(2);

      // After 2 seconds, mark as paid
      setTimeout(() => {
        const allOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
        const updatedOrders = allOrders.map(order => {
          const isNewOrder = orders.find(o => o.orderNumber === order.orderNumber);
          if (isNewOrder) {
            return { ...order, paymentStatus: 'paid', paidAt: new Date().toISOString() };
          }
          return order;
        });
        localStorage.setItem('webru_demo_orders', JSON.stringify(updatedOrders));

        // Clear cart
        clearCart();

        // Go to success step
        setStep(3);
      }, 2000);

    } catch (error) {
      console.error('Checkout error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <Link href="/cart" className={styles.backBtn}>
            ← Kembali ke Keranjang
          </Link>
          <h1 className={styles.title}>🛒 Checkout Bundle</h1>
          <p className={styles.subtitle}>{items.length} template dipilih</p>
        </header>

        {step === 1 && (
          <div className={styles.content}>
            {/* Order Summary */}
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>📦 Ringkasan Pesanan</h2>
              
              {items.map((item, index) => (
                <div key={item.id} className={styles.summaryItem}>
                  <div className={styles.itemInfo}>
                    <span className={styles.itemNum}>{index + 1}</span>
                    <div>
                      <h4>{item.name}</h4>
                      <span className={styles.itemCat}>{item.category}</span>
                    </div>
                  </div>
                  <span className={styles.itemPrice}>{formatPrice(item.price)}</span>
                </div>
              ))}

              <div className={styles.totalRow}>
                <span>Total ({items.length} item)</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className={styles.form}>
              {/* Customer Info */}
              <div className={styles.formSection}>
                <h3>👤 Informasi Pemesan</h3>
                
                <div className={styles.formGroup}>
                  <label>Nama Lengkap</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleChange}
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label>Email</label>
                    <input
                      type="email"
                      name="customerEmail"
                      value={formData.customerEmail}
                      onChange={handleChange}
                      required
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formGroup}>
                    <label>WhatsApp</label>
                    <input
                      type="tel"
                      name="customerPhone"
                      value={formData.customerPhone}
                      onChange={handleChange}
                      required
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>

              {/* Couple Names for Each Template */}
              <div className={styles.formSection}>
                <h3>💑 Nama Pasangan (untuk setiap undangan)</h3>
                
                {items.map((item, index) => (
                  <div key={item.id} className={styles.coupleCard}>
                    <h4>
                      <span className={styles.coupleNum}>{index + 1}</span>
                      {item.name}
                    </h4>
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Nama Mempelai Pria</label>
                        <input
                          type="text"
                          value={formData.coupleNames[index]?.groomName || ''}
                          onChange={(e) => handleCoupleChange(index, 'groomName', e.target.value)}
                          placeholder="Nama lengkap pria"
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup}>
                        <label>Nama Mempelai Wanita</label>
                        <input
                          type="text"
                          value={formData.coupleNames[index]?.brideName || ''}
                          onChange={(e) => handleCoupleChange(index, 'brideName', e.target.value)}
                          placeholder="Nama lengkap wanita"
                          className={styles.input}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button type="submit" className={styles.submitBtn} disabled={loading}>
                {loading ? 'Memproses...' : `💳 Bayar ${formatPrice(subtotal)}`}
              </button>
            </form>
          </div>
        )}

        {step === 2 && (
          <div className={styles.processingCard}>
            <div className={styles.spinner}></div>
            <h2>Memproses Pembayaran...</h2>
            <p>Mohon tunggu sebentar</p>
          </div>
        )}

        {step === 3 && (
          <div className={styles.successCard}>
            <span className={styles.successIcon}>🎉</span>
            <h2>Pembayaran Berhasil!</h2>
            <p>{items.length} undangan telah aktif dan siap diedit</p>
            <div className={styles.successActions}>
              <Link href="/dashboard" className={styles.dashboardBtn}>
                📋 Lihat Dashboard
              </Link>
              <Link href="/dashboard/orders" className={styles.ordersBtn}>
                📦 Lihat Pesanan
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
