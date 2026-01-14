'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import styles from './page.module.css';

function SuccessContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order');

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>🎉</span>
        </div>
        
        <h1 className={styles.title}>Pembayaran Berhasil!</h1>
        
        <p className={styles.subtitle}>
          Terima kasih telah memesan undangan digital di Webru
        </p>

        {orderNumber && (
          <div className={styles.orderInfo}>
            <span className={styles.orderLabel}>No. Pesanan:</span>
            <span className={styles.orderNumber}>{orderNumber}</span>
          </div>
        )}

        <div className={styles.steps}>
          <h3>🚀 Langkah Selanjutnya:</h3>
          <ol>
            <li>
              <span className={styles.stepIcon}>📧</span>
              <div>
                <strong>Cek Email Anda</strong>
                <p>Kami sudah mengirim link akses dashboard ke email Anda</p>
              </div>
            </li>
            <li>
              <span className={styles.stepIcon}>✏️</span>
              <div>
                <strong>Customize Undangan</strong>
                <p>Edit nama, foto, tanggal, lokasi, dan lainnya</p>
              </div>
            </li>
            <li>
              <span className={styles.stepIcon}>📤</span>
              <div>
                <strong>Bagikan Undangan</strong>
                <p>Kirim link undangan ke tamu-tamu Anda</p>
              </div>
            </li>
          </ol>
        </div>

        <div className={styles.actions}>
          <Link href="/dashboard" className={styles.primaryBtn}>
            ✨ Buka Dashboard
          </Link>
          <Link href="/templates" className={styles.secondaryBtn}>
            Lihat Template Lainnya
          </Link>
        </div>

        <div className={styles.support}>
          <p>Butuh bantuan? Hubungi kami di</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
            💬 WhatsApp Support
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.loading}>Loading...</div>
        </div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
