import styles from './HowItWorks.module.css';

const steps = [
  {
    number: '01',
    emoji: '🎨',
    title: 'Pilih Template',
    description: 'Jelajahi 100+ template cantik dan pilih yang sesuai dengan tema pernikahanmu',
    color: 'primary'
  },
  {
    number: '02',
    emoji: '✏️',
    title: 'Edit & Kustomisasi',
    description: 'Ubah teks, foto, warna, dan musik sesuai keinginan. Tanpa coding!',
    color: 'yellow'
  },
  {
    number: '03',
    emoji: '🔗',
    title: 'Dapatkan Link',
    description: 'Terbitkan undanganmu dan dapatkan link unik yang bisa dibagikan',
    color: 'purple'
  },
  {
    number: '04',
    emoji: '📤',
    title: 'Bagikan ke Tamu',
    description: 'Kirim link undangan via WhatsApp, Instagram, atau media sosial lainnya',
    color: 'secondary'
  },
];

export default function HowItWorks() {
  return (
    <section className={styles.howItWorks}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>📋 Cara Kerja</span>
          <h2 className={styles.title}>
            Buat Undangan dalam 
            <span className={styles.highlight}> 4 Langkah Mudah</span>
          </h2>
          <p className={styles.subtitle}>
            Proses pembuatan undangan digital yang simpel dan cepat
          </p>
        </div>

        {/* Steps */}
        <div className={styles.steps}>
          {steps.map((step, index) => (
            <div 
              key={index} 
              className={`${styles.step} ${styles[`step${step.color}`]}`}
            >
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepEmoji}>{step.emoji}</div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.description}</p>
              
              {index < steps.length - 1 && (
                <div className={styles.arrow}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
