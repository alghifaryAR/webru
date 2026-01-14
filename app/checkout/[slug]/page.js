'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import styles from './page.module.css';

// Template data (simplified - in production, fetch from API)
const templates = {
  'neubrutalism-pop': { name: 'Neubrutalism Pop', price: 299000, originalPrice: 599000 },
  'midnight-groove': { name: 'Midnight Groove', price: 349000, originalPrice: 699000 },
  'pastel-dreams': { name: 'Pastel Dreams', price: 279000, originalPrice: 559000 },
  'retro-vibes': { name: 'Retro Vibes', price: 319000, originalPrice: 639000 },
  'candy-crush': { name: 'Candy Crush', price: 289000, originalPrice: 579000 },
  'neon-city': { name: 'Neon City', price: 369000, originalPrice: 739000 },
  'sunshine-yellow': { name: 'Sunshine Yellow', price: 259000, originalPrice: 519000 },
  'cotton-candy': { name: 'Cotton Candy', price: 269000, originalPrice: 539000 },
  'electric-blue': { name: 'Electric Blue', price: 299000, originalPrice: 599000 },
  'sunset-blaze': { name: 'Sunset Blaze', price: 309000, originalPrice: 619000 },
  'sea-adventure': { name: 'Sea Adventure', price: 349000, originalPrice: 699000 },
  'romantic-rose': { name: 'Romantic Rose', price: 199000, originalPrice: 399000 },
  'elegant-gold': { name: 'Elegant Gold', price: 249000, originalPrice: 499000 },
  'minimalist-white': { name: 'Minimalist White', price: 149000, originalPrice: 299000 },
  'garden-party': { name: 'Garden Party', price: 199000, originalPrice: 399000 },
  'modern-geometric': { name: 'Modern Geometric', price: 229000, originalPrice: 459000 }
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(price);
};

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug;
  const template = templates[slug];

  const [formData, setFormData] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    groomName: '',
    brideName: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Load Midtrans Snap script
    const script = document.createElement('script');
    script.src = 'https://app.sandbox.midtrans.com/snap/snap.js';
    script.setAttribute('data-client-key', process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || 'SB-Mid-client-xxx');
    document.head.appendChild(script);

    // Auto-fill form with logged in user data
    const session = localStorage.getItem('webru_session');
    if (session) {
      try {
        const userData = JSON.parse(session);
        setUser(userData);
        setFormData(prev => ({
          ...prev,
          customerName: userData.name || '',
          customerEmail: userData.email || '',
          customerPhone: userData.phone || ''
        }));
      } catch (e) {
        console.error('Invalid session');
      }
    }

    return () => {
      if (document.head.contains(script)) {
        document.head.removeChild(script);
      }
    };
  }, []);

  if (!template) {
    return (
      <div className={styles.container}>
        <div className={styles.errorCard}>
          <span className={styles.errorIcon}>❌</span>
          <h2>Template tidak ditemukan</h2>
          <p>Template yang Anda cari tidak tersedia.</p>
          <button onClick={() => router.push('/templates')} className={styles.backBtn}>
            Kembali ke Templates
          </button>
        </div>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Create order and get Midtrans token
      const response = await fetch('/api/payment/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          templateSlug: slug,
          templateName: template.name,
          amount: template.price,
          ...formData
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Gagal membuat pesanan');
      }

      // Check if it's demo mode (token starts with 'demo-')
      if (data.snapToken && data.snapToken.startsWith('demo-')) {
        // Demo mode - simulate successful payment
        const confirmPayment = confirm(
          `🎉 MODE DEMO\n\n` +
          `Order Number: ${data.orderNumber}\n` +
          `Template: ${template.name}\n` +
          `Total: ${formatPrice(template.price)}\n\n` +
          `Klik OK untuk simulasi pembayaran sukses.\n` +
          `Klik Cancel untuk batal.`
        );

        if (confirmPayment) {
          // Generate invitation slug
          const groomFirst = formData.groomName?.toLowerCase().split(' ')[0] || 'groom';
          const brideFirst = formData.brideName?.toLowerCase().split(' ')[0] || 'bride';
          const invitationSlug = `${groomFirst}-${brideFirst}-${data.orderNumber?.slice(-4) || 'xxxx'}`;
          
          // Get logged in user's email (for dashboard association)
          const session = localStorage.getItem('webru_session');
          let accountEmail = formData.customerEmail; // fallback to form email
          if (session) {
            try {
              const userData = JSON.parse(session);
              accountEmail = userData.email || formData.customerEmail;
            } catch (e) {}
          }
          
          // Store demo order in localStorage
          const demoOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
          demoOrders.push({
            orderNumber: data.orderNumber,
            templateSlug: slug,
            templateName: template.name,
            groomName: formData.groomName,
            brideName: formData.brideName,
            customerName: formData.customerName,
            customerEmail: formData.customerEmail, // email from form (for receipt/contact)
            customerPhone: formData.customerPhone,
            accountEmail: accountEmail, // email from logged in account (for dashboard)
            amount: template.price,
            paymentStatus: 'paid',
            createdAt: new Date().toISOString(),
            accessToken: data.accessToken,
            invitationSlug: invitationSlug
          });
          localStorage.setItem('webru_demo_orders', JSON.stringify(demoOrders));
          
          router.push(`/checkout/success?order=${data.orderNumber}`);
        } else {
          setIsLoading(false);
        }
        return;
      }

      // Real Midtrans payment
      if (window.snap) {
        window.snap.pay(data.snapToken, {
          onSuccess: function(result) {
            router.push(`/checkout/success?order=${data.orderNumber}`);
          },
          onPending: function(result) {
            router.push(`/checkout/pending?order=${data.orderNumber}`);
          },
          onError: function(result) {
            setError('Pembayaran gagal. Silakan coba lagi.');
          },
          onClose: function() {
            setIsLoading(false);
          }
        });
      } else {
        throw new Error('Payment gateway tidak tersedia');
      }
    } catch (err) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  const discount = Math.round((1 - template.price / template.originalPrice) * 100);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Left: Order Summary */}
        <div className={styles.summary}>
          <div className={styles.summaryCard}>
            <h2 className={styles.summaryTitle}>📦 Ringkasan Pesanan</h2>
            
            <div className={styles.templateInfo}>
              <div className={styles.templatePreview}>
                <span className={styles.previewIcon}>🎨</span>
              </div>
              <div className={styles.templateDetails}>
                <h3>{template.name}</h3>
                <span className={styles.discount}>-{discount}% OFF</span>
              </div>
            </div>

            <div className={styles.priceBreakdown}>
              <div className={styles.priceRow}>
                <span>Harga Normal</span>
                <span className={styles.strikethrough}>{formatPrice(template.originalPrice)}</span>
              </div>
              <div className={styles.priceRow}>
                <span>Diskon</span>
                <span className={styles.discountAmount}>-{formatPrice(template.originalPrice - template.price)}</span>
              </div>
              <div className={styles.divider}></div>
              <div className={styles.totalRow}>
                <span>Total Bayar</span>
                <span className={styles.totalPrice}>{formatPrice(template.price)}</span>
              </div>
            </div>

            <div className={styles.features}>
              <h4>✨ Yang Anda Dapatkan:</h4>
              <ul>
                <li>🎨 Template Premium</li>
                <li>📱 Mobile Responsive</li>
                <li>✏️ Unlimited Edit</li>
                <li>📸 Unlimited Gallery</li>
                <li>👥 Unlimited Tamu</li>
                <li>🔗 Shareable Link</li>
                <li>📊 RSVP & Analytics</li>
                <li>💝 Gift Registry</li>
                <li>🔒 Akses Selamanya</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Checkout Form */}
        <div className={styles.formSection}>
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>💳 Checkout</h2>
            <p className={styles.formSubtitle}>Isi data Anda untuk melanjutkan pembayaran</p>

            {error && (
              <div className={styles.errorAlert}>
                <span>⚠️</span> {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.formGroup}>
                <label htmlFor="customerName">Nama Lengkap *</label>
                <input
                  type="text"
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="Nama Anda"
                  required
                  className={styles.input}
                />
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="customerEmail">Email *</label>
                  <input
                    type="email"
                    id="customerEmail"
                    name="customerEmail"
                    value={formData.customerEmail}
                    onChange={handleChange}
                    placeholder="email@example.com"
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="customerPhone">No. WhatsApp *</label>
                  <input
                    type="tel"
                    id="customerPhone"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleChange}
                    placeholder="08xxxxxxxxxx"
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.separator}>
                <span>Data Pengantin</span>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label htmlFor="groomName">👤 Nama Mempelai Pria *</label>
                  <input
                    type="text"
                    id="groomName"
                    name="groomName"
                    value={formData.groomName}
                    onChange={handleChange}
                    placeholder="Nama mempelai pria"
                    required
                    className={styles.input}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="brideName">👤 Nama Mempelai Wanita *</label>
                  <input
                    type="text"
                    id="brideName"
                    name="brideName"
                    value={formData.brideName}
                    onChange={handleChange}
                    placeholder="Nama mempelai wanita"
                    required
                    className={styles.input}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className={styles.spinner}></span>
                    Memproses...
                  </>
                ) : (
                  <>
                    🔒 Bayar Sekarang - {formatPrice(template.price)}
                  </>
                )}
              </button>

              <div className={styles.paymentMethods}>
                <p>Metode Pembayaran:</p>
                <div className={styles.paymentIcons}>
                  <span title="BCA">🏦 BCA</span>
                  <span title="Mandiri">🏦 Mandiri</span>
                  <span title="BNI">🏦 BNI</span>
                  <span title="GoPay">💚 GoPay</span>
                  <span title="OVO">💜 OVO</span>
                  <span title="DANA">💙 DANA</span>
                  <span title="QRIS">📱 QRIS</span>
                </div>
              </div>

              <p className={styles.secureNote}>
                🔐 Pembayaran aman via <strong>Midtrans</strong>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
