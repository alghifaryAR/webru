'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import styles from './page.module.css';

// Template data
const templatesData = {
  'romantic-rose': {
    id: 1,
    name: 'Romantic Rose',
    slug: 'romantic-rose',
    price: 199000,
    originalPrice: 399000,
    category: 'Romantis',
    badge: 'Hot',
    description: 'Template undangan dengan nuansa romantis, warna pink lembut, dan animasi kelopak bunga yang menawan. Cocok untuk pasangan yang menginginkan kesan elegan dan penuh cinta.',
    features: [
      'Animasi kelopak bunga jatuh',
      'RSVP Online',
      'Gallery Foto hingga 10 foto',
      'Maps Integration',
      'Countdown Timer',
      'Love Story Timeline',
      'Digital Gift/Amplop',
      'Guest Book / Ucapan',
      'Background Music',
      'Responsive Mobile Design'
    ],
    colors: ['#FF6B6B', '#D4A5A5', '#FFF5F5', '#8B4557'],
  },
  'elegant-gold': {
    id: 2,
    name: 'Elegant Gold',
    slug: 'elegant-gold',
    price: 249000,
    originalPrice: 499000,
    category: 'Elegan',
    badge: 'New',
    description: 'Template mewah dengan tema hitam dan emas. Ornamen klasik dengan sentuhan modern. Perfect untuk pasangan yang menginginkan kesan premium dan sophisticated.',
    features: [
      'Desain Black & Gold Premium',
      'Sparkle Effects Animation',
      'RSVP Online',
      'Gallery Foto Masonry',
      'Maps Integration',
      'Countdown Timer',
      'Love Story Timeline',
      'Digital Gift/Amplop',
      'Guest Book / Ucapan',
      'Background Music',
      'Responsive Mobile Design'
    ],
    colors: ['#D4AF37', '#1a1a1a', '#0d0d0d', '#c9b896'],
  },
  'minimalist-white': {
    id: 3,
    name: 'Minimalist White',
    slug: 'minimalist-white',
    price: 149000,
    originalPrice: 299000,
    category: 'Minimalis',
    badge: null,
    description: 'Template dengan desain bersih dan minimalis. Warna putih dominan dengan typography modern. Ideal untuk pasangan yang menyukai kesederhanaan yang elegan.',
    features: [
      'Clean & Modern Design',
      'Fast Loading Speed',
      'RSVP Online',
      'Gallery Foto Grid',
      'Maps Integration',
      'Countdown Timer',
      'Story Section',
      'Digital Gift/Amplop',
      'Guest Book / Ucapan',
      'Responsive Mobile Design'
    ],
    colors: ['#ffffff', '#1a1a1a', '#f5f5f5', '#888888'],
  },
  'garden-party': {
    id: 4,
    name: 'Garden Party',
    slug: 'garden-party',
    price: 199000,
    originalPrice: 399000,
    category: 'Nature',
    badge: 'Sale',
    description: 'Template dengan tema taman dan alam. Warna hijau segar dengan elemen floral yang cantik. Sempurna untuk outdoor wedding atau garden party.',
    features: [
      'Floating Leaves Animation',
      'Floral Decorations',
      'RSVP Online',
      'Gallery Foto',
      'Maps Integration',
      'Countdown Timer',
      'Love Story Timeline',
      'Digital Gift/Amplop',
      'Guest Book / Ucapan',
      'Background Music',
      'Responsive Mobile Design'
    ],
    colors: ['#4CAF50', '#81C784', '#E8F5E9', '#2E7D32'],
  },
  'modern-geometric': {
    id: 5,
    name: 'Modern Geometric',
    slug: 'modern-geometric',
    price: 229000,
    originalPrice: 459000,
    category: 'Modern',
    badge: 'New',
    description: 'Template dengan desain bold dan geometris. Fitur dark mode dan light mode toggle. Cocok untuk pasangan modern dan tech-savvy.',
    features: [
      'Dark/Light Mode Toggle',
      'Geometric Shapes Animation',
      'Bold Typography',
      'RSVP Online',
      'Gallery Foto Grid',
      'Maps Integration',
      'Countdown Timer',
      'Story Timeline',
      'Digital Gift/Amplop',
      'Guest Book / Ucapan',
      'Background Music',
      'Responsive Mobile Design'
    ],
    colors: ['#6366F1', '#0a0a0a', '#ffffff', '#888888'],
  },
};

export default function TemplateDetailPage() {
  const params = useParams();
  const [selectedPackage, setSelectedPackage] = useState('premium');
  
  const template = templatesData[params.slug];

  if (!template) {
    return (
      <div className={styles.notFound}>
        <h1>Template tidak ditemukan</h1>
        <Link href="/templates" className="btn btn-primary">
          ← Kembali ke Templates
        </Link>
      </div>
    );
  }

  const packages = [
    { 
      id: 'starter', 
      name: 'Starter', 
      price: template.price - 50000, 
      duration: '3 bulan',
      features: ['RSVP Online', 'Gallery 5 Foto', 'Maps', 'Countdown']
    },
    { 
      id: 'premium', 
      name: 'Premium', 
      price: template.price, 
      duration: '1 tahun',
      features: ['Semua fitur Starter', 'Gallery 20 Foto', 'Love Story', 'Guest Book', 'Background Music']
    },
    { 
      id: 'elite', 
      name: 'Elite', 
      price: template.price + 100000, 
      duration: 'Selamanya',
      features: ['Semua fitur Premium', 'Custom Domain', 'Video Background', 'Priority Support', 'Free Revisi 3x']
    },
  ];

  return (
    <div className={styles.page}>
      {/* Header */}
      <section className={styles.header}>
        <div className={styles.container}>
          <Link href="/templates" className={styles.backLink}>
            ← Kembali ke Templates
          </Link>
          
          <div className={styles.headerContent}>
            <div className={styles.templateInfo}>
              {template.badge && (
                <span className={`${styles.badge} ${styles[`badge${template.badge}`]}`}>
                  {template.badge}
                </span>
              )}
              <span className={styles.category}>{template.category}</span>
              <h1>{template.name}</h1>
              <p className={styles.description}>{template.description}</p>
              
              {/* Colors */}
              <div className={styles.colors}>
                <span>Warna Template:</span>
                <div className={styles.colorList}>
                  {template.colors.map((color, index) => (
                    <div 
                      key={index} 
                      className={styles.colorDot}
                      style={{ backgroundColor: color }}
                    ></div>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.previewCard}>
              <div className={styles.previewImage}>
                <span className={styles.previewEmoji}>💒</span>
                <span>{template.name}</span>
              </div>
              <div className={styles.previewActions}>
                <Link 
                  href={`/preview/${template.slug}`} 
                  className={`btn btn-primary ${styles.previewBtn}`}
                  target="_blank"
                >
                  👁️ Live Preview
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Pricing */}
      <section className={styles.content}>
        <div className={styles.container}>
          <div className={styles.contentGrid}>
            {/* Features */}
            <div className={styles.features}>
              <h2>Fitur Template</h2>
              <ul className={styles.featureList}>
                {template.features.map((feature, index) => (
                  <li key={index}>
                    <span className={styles.checkIcon}>✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div className={styles.pricing}>
              <h2>Pilih Paket</h2>
              
              <div className={styles.packages}>
                {packages.map((pkg) => (
                  <div 
                    key={pkg.id}
                    className={`${styles.package} ${selectedPackage === pkg.id ? styles.selected : ''}`}
                    onClick={() => setSelectedPackage(pkg.id)}
                  >
                    <div className={styles.packageHeader}>
                      <input 
                        type="radio" 
                        name="package" 
                        checked={selectedPackage === pkg.id}
                        onChange={() => setSelectedPackage(pkg.id)}
                      />
                      <div>
                        <h3>{pkg.name}</h3>
                        <span className={styles.duration}>Aktif {pkg.duration}</span>
                      </div>
                      <div className={styles.packagePrice}>
                        Rp {pkg.price.toLocaleString('id-ID')}
                      </div>
                    </div>
                    <ul className={styles.packageFeatures}>
                      {pkg.features.map((f, i) => (
                        <li key={i}>✓ {f}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className={styles.orderSummary}>
                <h3>Ringkasan Pesanan</h3>
                <div className={styles.summaryRow}>
                  <span>{template.name}</span>
                  <span>Rp {packages.find(p => p.id === selectedPackage).price.toLocaleString('id-ID')}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Paket</span>
                  <span>{packages.find(p => p.id === selectedPackage).name}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.total}`}>
                  <span>Total</span>
                  <span>Rp {packages.find(p => p.id === selectedPackage).price.toLocaleString('id-ID')}</span>
                </div>
                <button className={`btn btn-primary ${styles.orderBtn}`}>
                  🛒 Pesan Sekarang
                </button>
                <p className={styles.guarantee}>
                  🛡️ Garansi 7 hari uang kembali
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Templates */}
      <section className={styles.otherTemplates}>
        <div className={styles.container}>
          <h2>Template Lainnya</h2>
          <div className={styles.otherGrid}>
            {Object.values(templatesData)
              .filter(t => t.slug !== template.slug)
              .slice(0, 4)
              .map((t) => (
                <Link 
                  key={t.id} 
                  href={`/templates/${t.slug}`}
                  className={styles.otherCard}
                >
                  <div className={styles.otherImage}>
                    <span>💒</span>
                  </div>
                  <div className={styles.otherInfo}>
                    <h3>{t.name}</h3>
                    <span className={styles.otherPrice}>
                      Rp {t.price.toLocaleString('id-ID')}
                    </span>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
