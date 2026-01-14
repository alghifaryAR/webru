'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense } from 'react';
import { useAuth } from '../context/AuthContext';
import styles from './page.module.css';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, signInWithGoogle, signInWithEmail, signUpWithEmail, isConfigured } = useAuth();
  
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check if mode=register is in URL or if there's an error
  useEffect(() => {
    const mode = searchParams.get('mode');
    const authError = searchParams.get('error');
    
    if (mode === 'register') {
      setIsLogin(false);
    }
    
    if (authError === 'auth_failed') {
      setError('Login dengan Google gagal. Silakan coba lagi.');
    }
  }, [searchParams]);

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      const redirectUrl = localStorage.getItem('webru_redirect') || '/dashboard';
      localStorage.removeItem('webru_redirect');
      router.push(redirectUrl);
    }
  }, [user, router]);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (!isLogin) {
        // Register validation
        if (formData.password !== formData.confirmPassword) {
          setError('Password tidak cocok!');
          setLoading(false);
          return;
        }
        if (formData.password.length < 6) {
          setError('Password minimal 6 karakter');
          setLoading(false);
          return;
        }
        
        await signUpWithEmail(formData.email, formData.password, formData.name, formData.phone);
        
        if (isConfigured) {
          setSuccess('Pendaftaran berhasil! Cek email Anda untuk verifikasi.');
        } else {
          // Direct redirect for demo mode
          const redirectUrl = localStorage.getItem('webru_redirect') || '/dashboard';
          localStorage.removeItem('webru_redirect');
          router.push(redirectUrl);
        }
      } else {
        await signInWithEmail(formData.email, formData.password);
        
        const redirectUrl = localStorage.getItem('webru_redirect') || '/dashboard';
        localStorage.removeItem('webru_redirect');
        router.push(redirectUrl);
      }
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    setError('');
    
    try {
      await signInWithGoogle();
      
      // For demo mode, redirect immediately
      if (!isConfigured) {
        const redirectUrl = localStorage.getItem('webru_redirect') || '/dashboard';
        localStorage.removeItem('webru_redirect');
        router.push(redirectUrl);
      }
      // For Supabase OAuth, user will be redirected to Google
    } catch (err) {
      setError(err.message || 'Login dengan Google gagal');
      setGoogleLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {/* Left - Branding */}
        <div className={styles.branding}>
          <Link href="/" className={styles.logo}>
            💒 Webru
          </Link>
          <h1 className={styles.tagline}>
            Buat Undangan Digital <br/>
            <span>Premium & Elegan</span>
          </h1>
          <ul className={styles.features}>
            <li>✨ 100+ Template Profesional</li>
            <li>🎨 Kustomisasi Tanpa Batas</li>
            <li>📱 Responsif di Semua Device</li>
            <li>🔗 Link Undangan Personal</li>
            <li>📊 RSVP & Analytics</li>
          </ul>
          <div className={styles.testimonial}>
            <p>"Undangan kami jadi sangat cantik! Recommend banget!"</p>
            <span>— Ani & Budi, Jakarta</span>
          </div>
        </div>

        {/* Right - Form */}
        <div className={styles.formSection}>
          <div className={styles.formCard}>
            <div className={styles.tabs}>
              <button 
                className={`${styles.tab} ${isLogin ? styles.active : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Masuk
              </button>
              <button 
                className={`${styles.tab} ${!isLogin ? styles.active : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Daftar
              </button>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <h2 className={styles.formTitle}>
                {isLogin ? '👋 Selamat Datang Kembali!' : '✨ Buat Akun Baru'}
              </h2>
              <p className={styles.formDesc}>
                {isLogin 
                  ? 'Masuk untuk melanjutkan mengedit undangan Anda' 
                  : 'Daftar gratis dan mulai buat undangan impianmu'}
              </p>

              {error && (
                <div className={styles.error}>
                  ⚠️ {error}
                </div>
              )}

              {success && (
                <div className={styles.success}>
                  ✅ {success}
                </div>
              )}

              {/* Google Login Button - FIRST */}
              <button 
                type="button" 
                className={styles.googleBtn}
                onClick={handleGoogleLogin}
                disabled={googleLoading}
              >
                {googleLoading ? (
                  <span className={styles.spinner}></span>
                ) : (
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                )}
                {googleLoading ? 'Menghubungkan ke Google...' : 'Lanjutkan dengan Google'}
              </button>

              {!isConfigured && (
                <div className={styles.demoNote}>
                  💡 <strong>Demo Mode:</strong> Login Google akan menggunakan akun demo.
                </div>
              )}

              <div className={styles.divider}>
                <span>atau dengan email</span>
              </div>

              {!isLogin && (
                <div className={styles.formGroup}>
                  <label>Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Nama lengkap Anda"
                    required={!isLogin}
                    className={styles.input}
                  />
                </div>
              )}

              <div className={styles.formGroup}>
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="email@example.com"
                  required
                  className={styles.input}
                />
              </div>

              {!isLogin && (
                <div className={styles.formGroup}>
                  <label>Nomor WhatsApp</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="08xxxxxxxxxx"
                    required={!isLogin}
                    className={styles.input}
                  />
                </div>
              )}

              <div className={styles.formGroup}>
                <label>Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className={styles.input}
                />
              </div>

              {!isLogin && (
                <div className={styles.formGroup}>
                  <label>Konfirmasi Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required={!isLogin}
                    className={styles.input}
                  />
                </div>
              )}

              {isLogin && (
                <div className={styles.forgotPassword}>
                  <Link href="/forgot-password">Lupa password?</Link>
                </div>
              )}

              <button 
                type="submit" 
                className={styles.submitBtn}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className={styles.spinner}></span>
                    Memproses...
                  </>
                ) : (
                  isLogin ? '🚀 Masuk' : '✨ Daftar Sekarang'
                )}
              </button>

              <p className={styles.terms}>
                Dengan {isLogin ? 'masuk' : 'mendaftar'}, Anda menyetujui{' '}
                <Link href="/terms">Syarat & Ketentuan</Link> dan{' '}
                <Link href="/privacy">Kebijakan Privasi</Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
          <p>Memuat...</p>
        </div>
      </div>
    }>
      <LoginForm />
    </Suspense>
  );
}
