import Pricing from '../components/Pricing';
import styles from './page.module.css';

export const metadata = {
  title: 'Harga - UndanganKu',
  description: 'Pilih paket undangan digital sesuai budgetmu. Mulai dari Rp99.000 dengan garansi uang kembali!',
};

export default function PricingPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.badge}>💰 Terjangkau</span>
          <h1 className={styles.title}>
            Harga Transparan,
            <span className={styles.highlight}> Tanpa Biaya Tersembunyi</span>
          </h1>
          <p className={styles.subtitle}>
            Pilih paket yang sesuai dengan kebutuhan dan budget pernikahanmu
          </p>
        </div>
      </section>

      {/* Pricing Component */}
      <Pricing />

      {/* FAQ */}
      <section className={styles.faq}>
        <div className={styles.container}>
          <h2 className={styles.faqTitle}>Pertanyaan Umum</h2>
          
          <div className={styles.faqGrid}>
            <div className={styles.faqItem}>
              <h3>Apakah ada biaya bulanan?</h3>
              <p>Tidak! Pembayaran hanya sekali saja. Undanganmu akan aktif selamanya.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Bisa ganti template setelah beli?</h3>
              <p>Ya, kamu bisa mengganti template sebanyak 1x dengan template yang setara atau lebih rendah.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Bagaimana cara pembayaran?</h3>
              <p>Kami menerima transfer bank, e-wallet (GoPay, OVO, DANA), dan kartu kredit.</p>
            </div>
            <div className={styles.faqItem}>
              <h3>Berapa lama proses pembuatan?</h3>
              <p>Undanganmu akan siap dalam 1-24 jam setelah kamu selesai mengisi data.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
