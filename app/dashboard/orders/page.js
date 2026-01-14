'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import { formatPrice } from '../../lib/templates';
import styles from './page.module.css';

export default function OrdersPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, paid, pending
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      localStorage.setItem('webru_redirect', '/dashboard/orders');
      router.push('/login');
      return;
    }

    if (user) {
      loadUserOrders();
    }
  }, [user, authLoading, router]);

  const loadUserOrders = () => {
    const demoOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
    
    const userOrders = demoOrders.filter(order => {
      if (!user) return false;
      const userEmail = user.email?.toLowerCase();
      
      if (order.accountEmail && order.accountEmail.toLowerCase() === userEmail) return true;
      if (order.customerEmail && order.customerEmail.toLowerCase() === userEmail) return true;
      if (order.customerPhone && user.phone && order.customerPhone === user.phone) return true;
      
      return false;
    });

    const formattedOrders = userOrders.map((order, index) => ({
      id: `order-${index + 1}`,
      orderNumber: order.orderNumber,
      templateSlug: order.templateSlug,
      templateName: order.templateName,
      groomName: order.groomName,
      brideName: order.brideName,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      amount: order.amount,
      paymentStatus: order.paymentStatus,
      paymentMethod: order.paymentMethod || 'Demo',
      createdAt: order.createdAt,
      paidAt: order.paidAt,
      invitationSlug: order.invitationSlug || (order.paymentStatus === 'paid' 
        ? `${order.groomName?.toLowerCase().split(' ')[0] || 'groom'}-${order.brideName?.toLowerCase().split(' ')[0] || 'bride'}-${order.orderNumber?.slice(-4) || 'xxxx'}`
        : null)
    })).reverse();

    setOrders(formattedOrders);
    setLoading(false);
  };

  const filteredOrders = orders.filter(order => {
    // Filter by status
    if (filter !== 'all' && order.paymentStatus !== filter) return false;
    
    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        order.orderNumber?.toLowerCase().includes(query) ||
        order.templateName?.toLowerCase().includes(query) ||
        order.groomName?.toLowerCase().includes(query) ||
        order.brideName?.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  if (authLoading || loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Memuat pesanan...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Header */}
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <Link href="/dashboard" className={styles.backBtn}>
              ← Kembali
            </Link>
            <h1 className={styles.title}>📦 Pesanan Saya</h1>
          </div>
          <div className={styles.headerRight}>
            <span className={styles.orderCount}>
              {orders.length} pesanan
            </span>
          </div>
        </header>

        {/* Filters */}
        <div className={styles.filters}>
          <div className={styles.searchBox}>
            <span className={styles.searchIcon}>🔍</span>
            <input
              type="text"
              placeholder="Cari pesanan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={styles.searchInput}
            />
          </div>
          
          <div className={styles.filterTabs}>
            <button 
              className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              Semua ({orders.length})
            </button>
            <button 
              className={`${styles.filterTab} ${filter === 'paid' ? styles.active : ''}`}
              onClick={() => setFilter('paid')}
            >
              Lunas ({orders.filter(o => o.paymentStatus === 'paid').length})
            </button>
            <button 
              className={`${styles.filterTab} ${filter === 'pending' ? styles.active : ''}`}
              onClick={() => setFilter('pending')}
            >
              Pending ({orders.filter(o => o.paymentStatus === 'pending').length})
            </button>
          </div>
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>📭</span>
            <h3>Tidak ada pesanan</h3>
            <p>
              {filter !== 'all' 
                ? 'Tidak ada pesanan dengan status ini'
                : 'Anda belum memiliki pesanan'}
            </p>
            {filter !== 'all' ? (
              <button className={styles.resetBtn} onClick={() => setFilter('all')}>
                Lihat Semua
              </button>
            ) : (
              <Link href="/templates" className={styles.browseBtn}>
                Lihat Templates
              </Link>
            )}
          </div>
        ) : (
          <div className={styles.ordersList}>
            {filteredOrders.map((order) => (
              <div key={order.id} className={styles.orderCard}>
                {/* Order Header */}
                <div className={styles.orderHeader}>
                  <div className={styles.orderMeta}>
                    <span className={styles.orderNumber}>{order.orderNumber}</span>
                    <span className={styles.orderDate}>
                      {new Date(order.createdAt).toLocaleDateString('id-ID', {
                        weekday: 'long',
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <span className={`${styles.status} ${styles[order.paymentStatus]}`}>
                    {order.paymentStatus === 'paid' ? '✅ Lunas' : '⏳ Menunggu Pembayaran'}
                  </span>
                </div>

                {/* Order Body */}
                <div className={styles.orderBody}>
                  {/* Template Info */}
                  <div className={styles.templateSection}>
                    <div className={styles.templateThumb}>
                      <span>💒</span>
                    </div>
                    <div className={styles.templateDetails}>
                      <h3>{order.templateName}</h3>
                      <p className={styles.coupleName}>
                        {order.groomName} & {order.brideName}
                      </p>
                      <Link 
                        href={`/preview/${order.templateSlug}`} 
                        className={styles.previewLink}
                        target="_blank"
                      >
                        Lihat Preview Template →
                      </Link>
                    </div>
                  </div>

                  {/* Order Info */}
                  <div className={styles.orderInfo}>
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Harga</span>
                      <span className={styles.infoValue}>{formatPrice(order.amount)}</span>
                    </div>
                    <div className={styles.infoRow}>
                      <span className={styles.infoLabel}>Metode Bayar</span>
                      <span className={styles.infoValue}>{order.paymentMethod}</span>
                    </div>
                    {order.paidAt && (
                      <div className={styles.infoRow}>
                        <span className={styles.infoLabel}>Dibayar</span>
                        <span className={styles.infoValue}>
                          {new Date(order.paidAt).toLocaleDateString('id-ID')}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Order Footer */}
                <div className={styles.orderFooter}>
                  {order.paymentStatus === 'paid' ? (
                    <>
                      <Link 
                        href={`/dashboard/editor?order=${order.orderNumber}`} 
                        className={styles.actionBtn}
                      >
                        ✏️ Edit Undangan
                      </Link>
                      <Link 
                        href={`/undangan/${order.invitationSlug}`} 
                        target="_blank"
                        className={`${styles.actionBtn} ${styles.secondary}`}
                      >
                        👁️ Lihat Undangan
                      </Link>
                      <button 
                        className={`${styles.actionBtn} ${styles.outline}`}
                        onClick={() => {
                          const url = `${window.location.origin}/undangan/${order.invitationSlug}`;
                          navigator.clipboard.writeText(url);
                          alert('Link berhasil disalin!');
                        }}
                      >
                        🔗 Salin Link
                      </button>
                    </>
                  ) : (
                    <>
                      <Link 
                        href={`/checkout/${order.templateSlug}?continue=${order.orderNumber}`} 
                        className={`${styles.actionBtn} ${styles.primary}`}
                      >
                        💳 Bayar Sekarang
                      </Link>
                      <button 
                        className={`${styles.actionBtn} ${styles.danger}`}
                        onClick={() => {
                          if (confirm('Yakin ingin membatalkan pesanan ini?')) {
                            // Cancel order logic
                            const allOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
                            const updated = allOrders.filter(o => o.orderNumber !== order.orderNumber);
                            localStorage.setItem('webru_demo_orders', JSON.stringify(updated));
                            loadUserOrders();
                          }
                        }}
                      >
                        ❌ Batalkan
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
