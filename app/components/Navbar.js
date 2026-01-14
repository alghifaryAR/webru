'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const router = useRouter();
  const { user, signOut, loading } = useAuth();
  const { itemCount, toggleCart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = async () => {
    await signOut();
    setShowDropdown(false);
    router.push('/');
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>💒</span>
          <span className={styles.logoText}>Webru</span>
        </Link>

        {/* Desktop Menu */}
        <ul className={styles.menu}>
          <li><Link href="/" className={styles.menuLink}>Beranda</Link></li>
          <li><Link href="/templates" className={styles.menuLink}>Template</Link></li>
          <li><Link href="/pricing" className={styles.menuLink}>Harga</Link></li>
          <li><Link href="/about" className={styles.menuLink}>Tentang</Link></li>
        </ul>

        {/* Actions */}
        <div className={styles.actions}>
          {/* Cart Button */}
          <button className={styles.cartBtn} onClick={toggleCart} aria-label="Shopping Cart">
            <span>🛒</span>
            {itemCount > 0 && (
              <span className={styles.cartBadge}>{itemCount}</span>
            )}
          </button>

          {loading ? (
            <div className={styles.loadingUser}>...</div>
          ) : user ? (
            // Logged in state
            <div className={styles.userMenu}>
              <button 
                className={styles.userBtn}
                onClick={() => setShowDropdown(!showDropdown)}
              >
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className={styles.userAvatarImg} />
                ) : (
                  <span className={styles.userAvatar}>
                    {user.name?.charAt(0).toUpperCase() || '👤'}
                  </span>
                )}
                <span className={styles.userName}>{user.name?.split(' ')[0]}</span>
                <span className={styles.userArrow}>▼</span>
              </button>
              
              {showDropdown && (
                <div className={styles.dropdown}>
                  <div className={styles.dropdownHeader}>
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                    {user.provider === 'google' && (
                      <span className={styles.providerBadge}>🔵 Google</span>
                    )}
                  </div>
                  <Link href="/dashboard" className={styles.dropdownItem} onClick={() => setShowDropdown(false)}>
                    📋 Dashboard
                  </Link>
                  <Link href="/dashboard/orders" className={styles.dropdownItem} onClick={() => setShowDropdown(false)}>
                    📦 Pesanan Saya
                  </Link>
                  <Link href="/dashboard/editor" className={styles.dropdownItem} onClick={() => setShowDropdown(false)}>
                    ✏️ Edit Undangan
                  </Link>
                  <Link href="/dashboard/profile" className={styles.dropdownItem} onClick={() => setShowDropdown(false)}>
                    👤 Profil
                  </Link>
                  <div className={styles.dropdownDivider} />
                  <button onClick={handleLogout} className={styles.dropdownItem}>
                    🚪 Keluar
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Guest state
            <>
              <Link href="/login" className={`btn btn-outline ${styles.loginBtn}`}>
                Masuk
              </Link>
              <Link href="/login?mode=register" className={`btn btn-primary`}>
                Daftar
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button 
          className={styles.mobileToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`${styles.hamburger} ${isMenuOpen ? styles.active : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
        <ul className={styles.mobileMenuList}>
          <li><Link href="/" onClick={() => setIsMenuOpen(false)}>Beranda</Link></li>
          <li><Link href="/templates" onClick={() => setIsMenuOpen(false)}>Template</Link></li>
          <li><Link href="/pricing" onClick={() => setIsMenuOpen(false)}>Harga</Link></li>
          <li><Link href="/about" onClick={() => setIsMenuOpen(false)}>Tentang</Link></li>
          <li className={styles.mobileMenuDivider}></li>
          <li>
            <button className={styles.mobileCartBtn} onClick={() => { toggleCart(); setIsMenuOpen(false); }}>
              🛒 Keranjang {itemCount > 0 && `(${itemCount})`}
            </button>
          </li>
          {user ? (
            <>
              <li><Link href="/dashboard" onClick={() => setIsMenuOpen(false)}>📋 Dashboard</Link></li>
              <li><Link href="/dashboard/orders" onClick={() => setIsMenuOpen(false)}>📦 Pesanan Saya</Link></li>
              <li><button onClick={() => { handleLogout(); setIsMenuOpen(false); }} className={styles.mobileLogout}>🚪 Keluar</button></li>
            </>
          ) : (
            <>
              <li><Link href="/login" onClick={() => setIsMenuOpen(false)}>Masuk</Link></li>
              <li><Link href="/login?mode=register" onClick={() => setIsMenuOpen(false)}>Daftar</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}
