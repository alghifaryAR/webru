'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';
import styles from './page.module.css';

export default function ProfilePage() {
  const router = useRouter();
  const { user, loading: authLoading, updateProfile, signOut } = useAuth();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    phone: ''
  });

  useEffect(() => {
    if (!authLoading && !user) {
      localStorage.setItem('webru_redirect', '/dashboard/profile');
      router.push('/login');
      return;
    }

    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || ''
      });
    }
  }, [user, authLoading, router]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      await updateProfile({
        name: formData.name,
        phone: formData.phone
      });
      setSuccess('Profil berhasil diperbarui!');
      setEditing(false);
    } catch (err) {
      setError(err.message || 'Gagal memperbarui profil');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    if (confirm('Yakin ingin keluar?')) {
      await signOut();
      router.push('/');
    }
  };

  if (authLoading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingContainer}>
          <div className={styles.spinner}></div>
          <p>Memuat profil...</p>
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
          <Link href="/dashboard" className={styles.backBtn}>
            ← Kembali ke Dashboard
          </Link>
          <h1 className={styles.title}>👤 Profil Saya</h1>
        </header>

        <div className={styles.content}>
          {/* Profile Card */}
          <div className={styles.profileCard}>
            {/* Avatar Section */}
            <div className={styles.avatarSection}>
              {user.avatar ? (
                <img src={user.avatar} alt={user.name} className={styles.avatar} />
              ) : (
                <div className={styles.avatarPlaceholder}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
              )}
              {user.provider === 'google' && (
                <span className={styles.providerBadge}>
                  🔵 Login via Google
                </span>
              )}
            </div>

            {/* Profile Form */}
            <form onSubmit={handleSubmit} className={styles.form}>
              {error && (
                <div className={styles.error}>⚠️ {error}</div>
              )}
              {success && (
                <div className={styles.success}>✅ {success}</div>
              )}

              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className={styles.input}
                />
                <span className={styles.hint}>Email tidak dapat diubah</span>
              </div>

              <div className={styles.formGroup}>
                <label>Nama Lengkap</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!editing}
                  className={styles.input}
                  placeholder="Nama lengkap Anda"
                />
              </div>

              <div className={styles.formGroup}>
                <label>Nomor WhatsApp</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!editing}
                  className={styles.input}
                  placeholder="08xxxxxxxxxx"
                />
              </div>

              <div className={styles.formActions}>
                {editing ? (
                  <>
                    <button
                      type="button"
                      className={styles.cancelBtn}
                      onClick={() => {
                        setEditing(false);
                        setFormData({
                          name: user.name || '',
                          phone: user.phone || ''
                        });
                      }}
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className={styles.saveBtn}
                      disabled={saving}
                    >
                      {saving ? 'Menyimpan...' : '💾 Simpan'}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className={styles.editBtn}
                    onClick={() => setEditing(true)}
                  >
                    ✏️ Edit Profil
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Account Info */}
          <div className={styles.accountInfo}>
            <h3 className={styles.sectionTitle}>📊 Informasi Akun</h3>
            
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Status Akun</span>
                <span className={styles.infoBadge}>✅ Aktif</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Metode Login</span>
                <span className={styles.infoValue}>
                  {user.provider === 'google' ? '🔵 Google' : '📧 Email'}
                </span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>ID Pengguna</span>
                <span className={styles.infoValue}>{user.id?.slice(0, 12)}...</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.quickLinks}>
            <h3 className={styles.sectionTitle}>🔗 Pintasan</h3>
            <div className={styles.linksGrid}>
              <Link href="/dashboard/orders" className={styles.linkCard}>
                <span className={styles.linkIcon}>📦</span>
                <span>Pesanan Saya</span>
              </Link>
              <Link href="/templates" className={styles.linkCard}>
                <span className={styles.linkIcon}>🎨</span>
                <span>Beli Template</span>
              </Link>
              <Link href="/cart" className={styles.linkCard}>
                <span className={styles.linkIcon}>🛒</span>
                <span>Keranjang</span>
              </Link>
            </div>
          </div>

          {/* Danger Zone */}
          <div className={styles.dangerZone}>
            <h3 className={styles.sectionTitle}>⚠️ Zona Berbahaya</h3>
            <div className={styles.dangerActions}>
              <button className={styles.logoutBtn} onClick={handleLogout}>
                🚪 Keluar dari Akun
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
