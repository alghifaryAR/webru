import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaContent}>
          <span className={styles.ctaEmoji}>💌</span>
          <h2 className={styles.ctaTitle}>Siap Membuat Undangan Impianmu?</h2>
          <p className={styles.ctaDesc}>
            Bergabung dengan 10,000+ pasangan yang sudah mempercayai UndanganKu
          </p>
          <div className={styles.ctaButtons}>
            <Link href="/templates" className="btn btn-primary btn-lg">
              Lihat Template
            </Link>
            <Link href="/contact" className="btn btn-outline btn-lg">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {/* Brand */}
            <div className={styles.brand}>
              <Link href="/" className={styles.logo}>
                <span>💒</span>
                <span>UndanganKu</span>
              </Link>
              <p className={styles.brandDesc}>
                Platform undangan digital pernikahan terbaik di Indonesia. 
                Buat undangan cantik, praktis, dan ramah lingkungan.
              </p>
              <div className={styles.social}>
                <a href="#" className={styles.socialLink} aria-label="Instagram">📸</a>
                <a href="#" className={styles.socialLink} aria-label="Twitter">🐦</a>
                <a href="#" className={styles.socialLink} aria-label="Facebook">📘</a>
                <a href="#" className={styles.socialLink} aria-label="WhatsApp">💬</a>
              </div>
            </div>

            {/* Links */}
            <div className={styles.links}>
              <h4 className={styles.linksTitle}>Produk</h4>
              <ul className={styles.linksList}>
                <li><Link href="/templates">Template</Link></li>
                <li><Link href="/pricing">Harga</Link></li>
                <li><Link href="/features">Fitur</Link></li>
                <li><Link href="/examples">Contoh</Link></li>
              </ul>
            </div>

            <div className={styles.links}>
              <h4 className={styles.linksTitle}>Perusahaan</h4>
              <ul className={styles.linksList}>
                <li><Link href="/about">Tentang Kami</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/careers">Karir</Link></li>
                <li><Link href="/contact">Kontak</Link></li>
              </ul>
            </div>

            <div className={styles.links}>
              <h4 className={styles.linksTitle}>Bantuan</h4>
              <ul className={styles.linksList}>
                <li><Link href="/faq">FAQ</Link></li>
                <li><Link href="/support">Bantuan</Link></li>
                <li><Link href="/terms">Syarat & Ketentuan</Link></li>
                <li><Link href="/privacy">Kebijakan Privasi</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={styles.container}>
          <p>© 2024 UndanganKu. Dibuat dengan 💖 di Indonesia</p>
          <div className={styles.payments}>
            <span className={styles.paymentBadge}>💳 Visa</span>
            <span className={styles.paymentBadge}>💳 Mastercard</span>
            <span className={styles.paymentBadge}>🏦 BCA</span>
            <span className={styles.paymentBadge}>🟢 GoPay</span>
            <span className={styles.paymentBadge}>🔵 OVO</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
