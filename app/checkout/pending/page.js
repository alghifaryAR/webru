'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import styles from './page.module.css';

function PendingContent() {
  const searchParams = useSearchParams();
  const orderNumber = searchParams.get('order');

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.iconWrapper}>
          <span className={styles.icon}>⏳</span>
        </div>
        
        <h1 className={styles.title}>Menunggu Pembayaran</h1>
        
        <p className={styles.subtitle}>
          Silakan selesaikan pembayaran Anda untuk melanjutkan
        </p>

        {orderNumber && (
          <div className={styles.orderInfo}>
            <span className={styles.orderLabel}>No. Pesanan:</span>
            <span className={styles.orderNumber}>{orderNumber}</span>
          </div>
        )}

        <div className={styles.infoBox}>
          <h3>📌 Informasi Penting:</h3>
          <ul>
            <li>Selesaikan pembayaran dalam <strong>24 jam</strong></li>
            <li>Pesanan akan otomatis dibatalkan jika tidak dibayar</li>
            <li>Kami akan mengirim konfirmasi via email & WhatsApp</li>
          </ul>
        </div>

        <div className={styles.actions}>
          <Link href="/templates" className={styles.secondaryBtn}>
            ← Kembali ke Templates
          </Link>
        </div>

        <div className={styles.support}>
          <p>Sudah bayar tapi belum dapat konfirmasi?</p>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className={styles.whatsapp}>
            💬 Hubungi Support
          </a>
        </div>
      </div>
    </div>
  );
}

export default function PendingPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.loading}>Loading...</div>
        </div>
      </div>
    }>
      <PendingContent />
    </Suspense>
  );
}
