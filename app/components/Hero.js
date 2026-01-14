import Link from 'next/link';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      {/* Background Blobs */}
      <div className={`${styles.blob} ${styles.blob1}`}></div>
      <div className={`${styles.blob} ${styles.blob2}`}></div>
      <div className={`${styles.blob} ${styles.blob3}`}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          {/* Tagline */}
          <div className={styles.tagline}>
            <span className={styles.sticker}>🎉 Diskon 50% Akhir Tahun</span>
          </div>

          {/* Heading */}
          <h1 className={styles.title}>
            Undangan Digital
            <span className={styles.highlight}> Pernikahan </span>
            yang Elegan & Modern
          </h1>

          {/* Description */}
          <p className={styles.description}>
            Buat undangan pernikahan digital yang cantik dalam hitungan menit. 
            Pilih dari 100+ template premium, edit sesuai keinginan, 
            dan bagikan ke seluruh tamu dengan mudah!
          </p>

          {/* CTA Buttons */}
          <div className={styles.buttons}>
            <Link href="/templates" className="btn btn-primary btn-lg">
              🎨 Pilih Template
            </Link>
            <Link href="/demo" className="btn btn-outline btn-lg">
              ▶️ Lihat Demo
            </Link>
          </div>

          {/* Stats */}
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>10K+</span>
              <span className={styles.statLabel}>Pasangan Bahagia</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>100+</span>
              <span className={styles.statLabel}>Template Premium</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>4.9★</span>
              <span className={styles.statLabel}>Rating Pelanggan</span>
            </div>
          </div>
        </div>

        {/* Illustration */}
        <div className={styles.illustration}>
          <div className={styles.card1}>
            <div className={styles.cardInner}>
              <span className={styles.cardEmoji}>💍</span>
              <span className={styles.cardText}>Andi & Bella</span>
              <span className={styles.cardDate}>25 Dec 2024</span>
            </div>
          </div>
          <div className={styles.card2}>
            <div className={styles.cardInner}>
              <span className={styles.cardEmoji}>💐</span>
              <span className={styles.cardText}>Save The Date</span>
            </div>
          </div>
          <div className={styles.card3}>
            <div className={styles.cardInner}>
              <span className={styles.cardEmoji}>✉️</span>
              <span className={styles.cardText}>Invitation</span>
            </div>
          </div>
          <div className={styles.floatingEmoji1}>💒</div>
          <div className={styles.floatingEmoji2}>💕</div>
          <div className={styles.floatingEmoji3}>🎊</div>
        </div>
      </div>

      {/* Marquee */}
      <div className={styles.marquee}>
        <div className={styles.marqueeContent}>
          <span>✨ UNDANGAN DIGITAL ✨</span>
          <span>💍 WEDDING INVITATION 💍</span>
          <span>🎊 PREMIUM TEMPLATE 🎊</span>
          <span>💌 EASY TO SHARE 💌</span>
          <span>✨ UNDANGAN DIGITAL ✨</span>
          <span>💍 WEDDING INVITATION 💍</span>
          <span>🎊 PREMIUM TEMPLATE 🎊</span>
          <span>💌 EASY TO SHARE 💌</span>
        </div>
      </div>
    </section>
  );
}
