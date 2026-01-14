import styles from './Features.module.css';

const features = [
  {
    emoji: '🎨',
    title: 'Template Premium',
    description: '100+ template cantik yang bisa dikustomisasi sesuai tema pernikahanmu',
    color: 'primary'
  },
  {
    emoji: '⚡',
    title: 'Edit Mudah',
    description: 'Tanpa coding! Edit teks, foto, dan warna dengan drag & drop',
    color: 'secondary'
  },
  {
    emoji: '📱',
    title: 'Mobile Friendly',
    description: 'Tampil sempurna di semua perangkat - HP, tablet, dan desktop',
    color: 'yellow'
  },
  {
    emoji: '🔗',
    title: 'Link Custom',
    description: 'Dapatkan link undangan dengan nama domain unik milikmu',
    color: 'purple'
  },
  {
    emoji: '📍',
    title: 'Maps Integration',
    description: 'Tamu mudah menemukan lokasi dengan integrasi Google Maps',
    color: 'blue'
  },
  {
    emoji: '💌',
    title: 'RSVP & Ucapan',
    description: 'Fitur konfirmasi kehadiran dan buku tamu digital',
    color: 'pink'
  },
  {
    emoji: '🎵',
    title: 'Background Music',
    description: 'Tambahkan musik favorit yang menemani undanganmu',
    color: 'green'
  },
  {
    emoji: '📊',
    title: 'Statistik',
    description: 'Pantau siapa saja yang sudah membuka dan konfirmasi hadir',
    color: 'orange'
  }
];

export default function Features() {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>✨ Fitur Lengkap</span>
          <h2 className={styles.title}>
            Semua yang Kamu Butuhkan untuk 
            <span className={styles.highlight}> Undangan Sempurna</span>
          </h2>
          <p className={styles.subtitle}>
            Dapatkan semua fitur premium untuk membuat undangan pernikahan 
            yang berkesan dan praktis
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`${styles.card} ${styles[`card${feature.color}`]}`}
            >
              <span className={styles.emoji}>{feature.emoji}</span>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
