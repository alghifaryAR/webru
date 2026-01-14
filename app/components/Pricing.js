import Link from 'next/link';
import styles from './Pricing.module.css';

const plans = [
  {
    name: 'Starter',
    emoji: '🌸',
    price: 99000,
    originalPrice: 199000,
    duration: '1 acara',
    features: [
      '1 Template pilihan',
      'Custom nama & foto',
      'Link undangan',
      'RSVP terbatas (50 tamu)',
      'Gallery 5 foto',
      'Support via email',
    ],
    notIncluded: [
      'Custom domain',
      'Background music',
      'Statistik lengkap',
    ],
    color: 'yellow',
    popular: false
  },
  {
    name: 'Premium',
    emoji: '👑',
    price: 199000,
    originalPrice: 399000,
    duration: '1 acara',
    features: [
      'Semua template premium',
      'Custom nama, foto, & warna',
      'Link undangan custom',
      'RSVP unlimited',
      'Gallery 20 foto',
      'Background music',
      'Maps integration',
      'Support prioritas',
    ],
    notIncluded: [
      'Custom domain',
    ],
    color: 'primary',
    popular: true
  },
  {
    name: 'Elite',
    emoji: '💎',
    price: 349000,
    originalPrice: 599000,
    duration: '1 acara',
    features: [
      'Semua fitur Premium',
      'Custom domain (.com)',
      'Unlimited foto & video',
      'Countdown timer',
      'Love story section',
      'Digital gift registry',
      'Statistik lengkap',
      'Support 24/7',
      'Free revisi 3x',
    ],
    notIncluded: [],
    color: 'purple',
    popular: false
  }
];

export default function Pricing() {
  return (
    <section className={styles.pricing}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>💰 Harga Spesial</span>
          <h2 className={styles.title}>
            Pilih Paket yang 
            <span className={styles.highlight}> Sesuai Budgetmu</span>
          </h2>
          <p className={styles.subtitle}>
            Semua paket sudah termasuk hosting, SSL, dan bantuan teknis
          </p>
        </div>

        {/* Plans */}
        <div className={styles.grid}>
          {plans.map((plan) => (
            <div 
              key={plan.name} 
              className={`${styles.card} ${plan.popular ? styles.popular : ''} ${styles[`card${plan.color}`]}`}
            >
              {plan.popular && (
                <span className={styles.popularBadge}>⭐ Paling Populer</span>
              )}

              <span className={styles.emoji}>{plan.emoji}</span>
              <h3 className={styles.planName}>{plan.name}</h3>
              
              <div className={styles.priceWrapper}>
                <span className={styles.price}>
                  Rp {plan.price.toLocaleString('id-ID')}
                </span>
                <span className={styles.originalPrice}>
                  Rp {plan.originalPrice.toLocaleString('id-ID')}
                </span>
                <span className={styles.duration}>/ {plan.duration}</span>
              </div>

              <ul className={styles.features}>
                {plan.features.map((feature, index) => (
                  <li key={index} className={styles.featureIncluded}>
                    ✓ {feature}
                  </li>
                ))}
                {plan.notIncluded.map((feature, index) => (
                  <li key={index} className={styles.featureNotIncluded}>
                    ✗ {feature}
                  </li>
                ))}
              </ul>

              <Link 
                href={`/checkout?plan=${plan.name.toLowerCase()}`} 
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} ${styles.cta}`}
              >
                Pilih {plan.name}
              </Link>
            </div>
          ))}
        </div>

        {/* Guarantee */}
        <div className={styles.guarantee}>
          <span className={styles.guaranteeIcon}>🛡️</span>
          <div className={styles.guaranteeContent}>
            <strong>Garansi 100% Uang Kembali</strong>
            <p>Tidak puas dengan hasilnya? Kami kembalikan uangmu tanpa pertanyaan dalam 7 hari.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
