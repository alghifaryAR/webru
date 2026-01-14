'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './page.module.css';

// Admin credentials (in production, this should be in database/environment)
const ADMIN_CREDENTIALS = {
  email: 'admin@webru.com',
  password: 'admin123'
};

export default function AdminPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  // Function to load all orders from localStorage (demo orders only)
  const loadOrders = () => {
    const demoOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
    
    // Convert demo orders to display format
    const formattedOrders = demoOrders.map((order, index) => ({
      id: `order-${index + 1}`,
      orderNumber: order.orderNumber,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
      customerPhone: order.customerPhone,
      templateSlug: order.templateSlug,
      templateName: order.templateName,
      groomName: order.groomName,
      brideName: order.brideName,
      amount: order.amount,
      paymentStatus: order.paymentStatus,
      createdAt: order.createdAt,
      paidAt: order.paymentStatus === 'paid' ? order.createdAt : null,
      invitationSlug: order.invitationSlug || (order.paymentStatus === 'paid' 
        ? `${order.groomName?.toLowerCase().split(' ')[0] || 'groom'}-${order.brideName?.toLowerCase().split(' ')[0] || 'bride'}-${order.orderNumber?.slice(-4) || 'xxxx'}`
        : null)
    }));

    // Return orders sorted by newest first
    return formattedOrders.reverse();
  };

  // Function to clear all orders
  const handleClearOrders = () => {
    if (confirm('Apakah Anda yakin ingin menghapus semua pesanan?')) {
      localStorage.removeItem('webru_demo_orders');
      setOrders([]);
    }
  };

  useEffect(() => {
    // Check if admin is authenticated
    const adminAuth = localStorage.getItem('webru_admin_auth');
    if (adminAuth) {
      try {
        const adminData = JSON.parse(adminAuth);
        if (adminData.email === ADMIN_CREDENTIALS.email && adminData.isAdmin) {
          setIsAuthenticated(true);
          setOrders(loadOrders());
        }
      } catch (e) {
        localStorage.removeItem('webru_admin_auth');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    // Check admin credentials
    if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
      localStorage.setItem('webru_admin_auth', JSON.stringify({
        email: ADMIN_CREDENTIALS.email,
        isAdmin: true,
        loginTime: new Date().toISOString()
      }));
      setIsAuthenticated(true);
      setOrders(loadOrders());
    } else {
      setError('Email atau password admin salah!');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('webru_admin_auth');
    setIsAuthenticated(false);
    setEmail('');
    setPassword('');
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true;
    return order.paymentStatus === filter;
  });

  const stats = {
    total: orders.length,
    paid: orders.filter(o => o.paymentStatus === 'paid').length,
    pending: orders.filter(o => o.paymentStatus === 'pending').length,
    revenue: orders.filter(o => o.paymentStatus === 'paid').reduce((sum, o) => sum + o.amount, 0)
  };

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner}></div>
      </div>
    );
  }

  // Login form
  if (!isAuthenticated) {
    return (
      <div className={styles.loginPage}>
        <div className={styles.loginCard}>
          <h1>🔐 Admin Login</h1>
          <p>Masukkan kredensial admin untuk mengakses dashboard</p>
          
          {error && (
            <div className={styles.errorMsg}>
              ⚠️ {error}
            </div>
          )}
          
          <form onSubmit={handleLogin} className={styles.loginForm}>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email Admin"
              className={styles.input}
              required
              autoFocus
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className={styles.input}
              required
            />
            <button type="submit" className={styles.loginBtn}>
              Masuk sebagai Admin
            </button>
          </form>

          <p className={styles.hint}>
            Bukan admin? <Link href="/">Kembali ke beranda</Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.headerLeft}>
            <h1 className={styles.logo}>💒 Webru Admin</h1>
          </div>
          <div className={styles.headerRight}>
            <Link href="/" className={styles.viewSiteBtn}>
              🌐 Lihat Website
            </Link>
            <button onClick={handleLogout} className={styles.logoutBtn}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <div className={styles.container}>
        {/* Stats */}
        <section className={styles.statsSection}>
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <span className={styles.statIcon}>📊</span>
              <div className={styles.statInfo}>
                <span className={styles.statNumber}>{stats.total}</span>
                <span className={styles.statLabel}>Total Orders</span>
              </div>
            </div>
            <div className={`${styles.statCard} ${styles.statSuccess}`}>
              <span className={styles.statIcon}>✅</span>
              <div className={styles.statInfo}>
                <span className={styles.statNumber}>{stats.paid}</span>
                <span className={styles.statLabel}>Lunas</span>
              </div>
            </div>
            <div className={`${styles.statCard} ${styles.statWarning}`}>
              <span className={styles.statIcon}>⏳</span>
              <div className={styles.statInfo}>
                <span className={styles.statNumber}>{stats.pending}</span>
                <span className={styles.statLabel}>Pending</span>
              </div>
            </div>
            <div className={`${styles.statCard} ${styles.statPrimary}`}>
              <span className={styles.statIcon}>💰</span>
              <div className={styles.statInfo}>
                <span className={styles.statNumber}>{formatPrice(stats.revenue)}</span>
                <span className={styles.statLabel}>Revenue</span>
              </div>
            </div>
          </div>
        </section>

        {/* Orders Table */}
        <section className={styles.ordersSection}>
          <div className={styles.ordersHeader}>
            <h2>📦 Daftar Pesanan</h2>
            <div className={styles.headerActions}>
              <div className={styles.filterTabs}>
                <button 
                  className={`${styles.filterTab} ${filter === 'all' ? styles.active : ''}`}
                  onClick={() => setFilter('all')}
                >
                  Semua
                </button>
                <button 
                  className={`${styles.filterTab} ${filter === 'paid' ? styles.active : ''}`}
                  onClick={() => setFilter('paid')}
                >
                  Lunas
                </button>
                <button 
                  className={`${styles.filterTab} ${filter === 'pending' ? styles.active : ''}`}
                  onClick={() => setFilter('pending')}
                >
                  Pending
                </button>
              </div>
              {orders.length > 0 && (
                <button 
                  className={styles.clearBtn}
                  onClick={handleClearOrders}
                >
                  🗑️ Hapus Semua
                </button>
              )}
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Order</th>
                  <th>Customer</th>
                  <th>Template</th>
                  <th>Pasangan</th>
                  <th>Harga</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(order => (
                  <tr key={order.id}>
                    <td>
                      <span className={styles.orderNumber}>{order.orderNumber}</span>
                    </td>
                    <td>
                      <div className={styles.customer}>
                        <strong>{order.customerName}</strong>
                        <span>{order.customerPhone}</span>
                      </div>
                    </td>
                    <td>{order.templateName}</td>
                    <td>
                      <span className={styles.couple}>
                        {order.groomName} & {order.brideName}
                      </span>
                    </td>
                    <td>{formatPrice(order.amount)}</td>
                    <td>
                      <span className={`${styles.status} ${styles[order.paymentStatus]}`}>
                        {order.paymentStatus === 'paid' ? '✓ Lunas' : '⏳ Pending'}
                      </span>
                    </td>
                    <td>{formatDate(order.createdAt)}</td>
                    <td>
                      <div className={styles.actions}>
                        {order.invitationSlug && (
                          <Link 
                            href={`/undangan/${order.invitationSlug}`}
                            target="_blank"
                            className={styles.actionBtn}
                            title="Lihat Undangan"
                          >
                            👁️
                          </Link>
                        )}
                        <a 
                          href={`https://wa.me/${order.customerPhone.replace(/^0/, '62')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.actionBtn}
                          title="WhatsApp"
                        >
                          💬
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredOrders.length === 0 && (
              <div className={styles.emptyTable}>
                <span>📭</span>
                <p>Tidak ada pesanan</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
