'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './page.module.css';

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (!authLoading && !user) {
      localStorage.setItem('webru_redirect', '/dashboard');
      router.push('/login');
      return;
    }

    if (user) {
      loadUserOrders();
    }
  }, [user, authLoading, router]);

  const loadUserOrders = () => {
    const demoOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
    
    // Filter orders that belong to current user
    const userOrders = demoOrders.filter(order => {
      if (!user) return false;
      
      const userEmail = user.email?.toLowerCase();
      
      // Priority 1: Match by accountEmail (email of logged-in user when order was made)
      if (order.accountEmail && order.accountEmail.toLowerCase() === userEmail) {
        return true;
      }
      
      // Priority 2: Match by customerEmail (email entered in checkout form)
      if (order.customerEmail && order.customerEmail.toLowerCase() === userEmail) {
        return true;
      }
      
      // Priority 3: Match by phone
      if (order.customerPhone && user.phone && order.customerPhone === user.phone) {
        return true;
      }
      
      return false;
    });

    // Format orders for display
    const formattedOrders = userOrders.map((order, index) => ({
      id: `order-${index + 1}`,
      orderNumber: order.orderNumber,
      templateSlug: order.templateSlug,
      templateName: order.templateName,
      groomName: order.groomName,
      brideName: order.brideName,
      amount: order.amount,
      paymentStatus: order.paymentStatus,
      createdAt: order.createdAt,
      invitationSlug: order.invitationSlug || (order.paymentStatus === 'paid' 
        ? `${order.groomName?.toLowerCase().split(' ')[0] || 'groom'}-${order.brideName?.toLowerCase().split(' ')[0] || 'bride'}-${order.orderNumber?.slice(-4) || 'xxxx'}`
        : null)
    })).reverse(); // newest first

    setOrders(formattedOrders);
    setLoading(false);
  };

  const getStats = () => {
    const paid = orders.filter(o => o.paymentStatus === 'paid').length;
    const pending = orders.filter(o => o.paymentStatus === 'pending').length;
    const totalSpent = orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + (o.amount || 0), 0);
    return { paid, pending, totalSpent, total: orders.length };
  };

  if (authLoading || loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Memuat data...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const stats = getStats();

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <Link href="/" className={styles.logo}>💒 Webru</Link>
          </div>
          
          <nav className={styles.sidebarNav}>
            <button 
              className={`${styles.navItem} ${activeTab === 'overview' ? styles.active : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`${styles.navItem} ${activeTab === 'orders' ? styles.active : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              📦 Pesanan Saya
            </button>
            <button 
              className={`${styles.navItem} ${activeTab === 'invitations' ? styles.active : ''}`}
              onClick={() => setActiveTab('invitations')}
            >
              💌 Undangan
            </button>
            <Link href="/dashboard/profile" className={styles.navItem}>
              👤 Profil
            </Link>
          </nav>

          <div className={styles.sidebarFooter}>
            <Link href="/templates" className={styles.newOrderBtn}>
              + Template Baru
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.main}>
          {/* Welcome Header */}
          <header className={styles.header}>
            <div>
              <h1 className={styles.greeting}>
                Halo, {user.name?.split(' ')[0] || 'User'}! 👋
              </h1>
              <p className={styles.headerSubtitle}>
                Kelola undangan pernikahan digital Anda di sini
              </p>
            </div>
            <div className={styles.headerUser}>
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className={styles.userAvatar} />
              ) : (
                <div className={styles.userAvatarPlaceholder}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              )}
            </div>
          </header>

          {/* Stats Cards */}
          <section className={styles.statsSection}>
            <div className={styles.statsGrid}>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📦</span>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.total}</span>
                  <span className={styles.statLabel}>Total Pesanan</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>✅</span>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.paid}</span>
                  <span className={styles.statLabel}>Undangan Aktif</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>⏳</span>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>{stats.pending}</span>
                  <span className={styles.statLabel}>Menunggu Bayar</span>
                </div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>💰</span>
                <div className={styles.statInfo}>
                  <span className={styles.statValue}>
                    {new Intl.NumberFormat('id-ID', {
                      style: 'currency',
                      currency: 'IDR',
                      minimumFractionDigits: 0
                    }).format(stats.totalSpent)}
                  </span>
                  <span className={styles.statLabel}>Total Transaksi</span>
                </div>
              </div>
            </div>
          </section>

          {/* Orders List */}
          <section className={styles.ordersSection}>
            <div className={styles.sectionHeader}>
              <h2 className={styles.sectionTitle}>📦 Pesanan Terbaru</h2>
              {orders.length > 0 && (
                <Link href="/dashboard/orders" className={styles.viewAllBtn}>
                  Lihat Semua →
                </Link>
              )}
            </div>
            
            {orders.length === 0 ? (
              <div className={styles.emptyState}>
                <span className={styles.emptyIcon}>📭</span>
                <h4>Belum ada pesanan</h4>
                <p>Anda belum memiliki undangan digital. Yuk pesan sekarang!</p>
                <Link href="/templates" className={styles.browseBtn}>
                  Lihat Templates
                </Link>
              </div>
            ) : (
              <div className={styles.ordersList}>
                {orders.slice(0, 5).map((order) => (
                  <div key={order.id} className={styles.orderCard}>
                    <div className={styles.orderHeader}>
                      <div className={styles.orderInfo}>
                        <span className={styles.orderNumber}>{order.orderNumber}</span>
                        <span className={`${styles.status} ${styles[order.paymentStatus]}`}>
                          {order.paymentStatus === 'paid' ? '✓ Lunas' : '⏳ Pending'}
                        </span>
                      </div>
                      <span className={styles.orderDate}>
                        {new Date(order.createdAt).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric'
                        })}
                      </span>
                    </div>

                    <div className={styles.orderBody}>
                      <div className={styles.templateInfo}>
                        <div className={styles.templateIcon}>🎨</div>
                        <div>
                          <h4>{order.templateName}</h4>
                          <p>{order.groomName} & {order.brideName}</p>
                        </div>
                      </div>

                      {order.paymentStatus === 'paid' && (
                        <div className={styles.orderActions}>
                          <Link 
                            href={`/dashboard/editor?order=${order.orderNumber}`} 
                            className={styles.editBtn}
                          >
                            ✏️ Edit
                          </Link>
                          <Link 
                            href={`/undangan/${order.invitationSlug}`} 
                            target="_blank"
                            className={styles.previewBtn}
                          >
                            👁️ Preview
                          </Link>
                          <button 
                            className={styles.shareBtn}
                            onClick={() => {
                              const url = `${window.location.origin}/undangan/${order.invitationSlug}`;
                              navigator.clipboard.writeText(url);
                              alert('Link berhasil disalin!');
                            }}
                          >
                            🔗 Share
                          </button>
                        </div>
                      )}
                      
                      {order.paymentStatus === 'pending' && (
                        <div className={styles.orderActions}>
                          <Link href={`/checkout/${order.templateSlug}?continue=${order.orderNumber}`} className={styles.payBtn}>
                            💳 Bayar Sekarang
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Quick Guide */}
          <section className={styles.guideSection}>
            <h3 className={styles.sectionTitle}>📖 Panduan Cepat</h3>
            <div className={styles.guideGrid}>
              <div className={styles.guideCard}>
                <span className={styles.guideIcon}>✏️</span>
                <h4>Edit Undangan</h4>
                <p>Klik "Edit" untuk mengubah nama, tanggal, lokasi, dan foto</p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideIcon}>👥</span>
                <h4>Kelola Tamu</h4>
                <p>Tambahkan tamu dan kirim undangan personal via WhatsApp</p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideIcon}>📊</span>
                <h4>Lihat RSVP</h4>
                <p>Pantau siapa saja yang sudah konfirmasi kehadiran</p>
              </div>
              <div className={styles.guideCard}>
                <span className={styles.guideIcon}>🔗</span>
                <h4>Bagikan Link</h4>
                <p>Salin dan bagikan link undangan ke tamu-tamu Anda</p>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Memuat...</p>
        </div>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}
