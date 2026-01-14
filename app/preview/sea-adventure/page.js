'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function SeaAdventureTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState('');
  const [wishes, setWishes] = useState([
    { name: 'Captain John', message: 'Semoga cinta kalian kokoh seperti kapal yang berlayar! ⚓', time: '1 jam lalu', avatar: '🧔' },
    { name: 'Marina Rose', message: 'Happy sailing together forever! ��💕', time: '3 jam lalu', avatar: '👩' },
    { name: 'First Mate', message: 'Congrats Captain! Fair winds and following seas! 🌊', time: '1 hari lalu', avatar: '⚓' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copiedAccount, setCopiedAccount] = useState('');

  // Wedding date
  const weddingDate = new Date('2025-02-14T10:00:00');

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const diff = weddingDate - now;

      if (diff > 0) {
        setDays(Math.floor(diff / (1000 * 60 * 60 * 24)));
        setHours(Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
        setMinutes(Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)));
        setSeconds(Math.floor((diff % (1000 * 60)) / 1000));
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleSubmitWish = (e) => {
    e.preventDefault();
    if (newWish.name && newWish.message) {
      const avatars = ['⚓', '🚢', '🌊', '⛵', '🏴‍☠️', '🧭'];
      setWishes([{ 
        ...newWish, 
        time: 'Baru saja',
        avatar: avatars[Math.floor(Math.random() * avatars.length)]
      }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  const copyToClipboard = (text, accountName) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(accountName);
    setTimeout(() => setCopiedAccount(''), 2000);
  };

  if (!isOpen) {
    return (
      <div className={styles.cover}>
        <div className={styles.coverCard}>
          <div className={styles.coverSticker}>🏴‍☠️</div>
          <span className={styles.coverLabel}>YOU'RE INVITED TO SET SAIL!</span>
          <h1 className={styles.coverTitle}>
            <span className={styles.coverName}>CAPTAIN JACK</span>
            <span className={styles.coverAnd}>&</span>
            <span className={styles.coverName}>MARINA</span>
          </h1>
          <p className={styles.coverDate}>14 • 02 • 2025</p>
          <p className={styles.coverGuest}>Kepada Yth.<br/><strong>Tamu Undangan</strong></p>
          <button 
            className={styles.coverBtn}
            onClick={() => setIsOpen(true)}
          >
            ⚓ BUKA UNDANGAN ⚓
          </button>
        </div>
        <div className={styles.coverShapes}>
          <div className={styles.shape1}>⚓</div>
          <div className={styles.shape2}>🌊</div>
          <div className={styles.shape3}>⛵</div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Floating Navigation */}
      <nav className={styles.floatingNav}>
        <a href="#home" className={styles.navDot} title="Home">🏠</a>
        <a href="#couple" className={styles.navDot} title="Couple">💑</a>
        <a href="#event" className={styles.navDot} title="Event">📍</a>
        <a href="#gallery" className={styles.navDot} title="Gallery">📸</a>
        <a href="#rsvp" className={styles.navDot} title="RSVP">✉️</a>
        <a href="#gift" className={styles.navDot} title="Gift">🎁</a>
      </nav>

      {/* Hero Section */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <div className={styles.heroSticker}>⚓</div>
          <span className={styles.heroLabel}>THE WEDDING OF</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroName}>CAPTAIN JACK</span>
            <span className={styles.heroAnd}>&</span>
            <span className={styles.heroName}>MARINA</span>
          </h1>
          <p className={styles.heroTagline}>"Berlayar Menuju Cinta Abadi, Selamanya!"</p>
          <div className={styles.scrollIndicator}>
            <span>Scroll untuk melanjutkan</span>
            <div className={styles.scrollArrow}>↓</div>
          </div>
        </div>
        <div className={styles.heroDecor}>
          <span className={styles.decorItem}>⛵</span>
          <span className={styles.decorItem}>🌊</span>
          <span className={styles.decorItem}>🏴‍☠️</span>
        </div>
      </section>

      {/* Couple Section */}
      <section id="couple" className={styles.couple}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>💑</span>
            <h2 className={styles.sectionTitle}>THE CREW CAPTAINS</h2>
            <p className={styles.sectionSubtitle}>Dua Jiwa yang Akan Menjadi Satu</p>
          </div>

          <div className={styles.coupleGrid}>
            {/* Groom */}
            <div className={styles.coupleCard}>
              <div className={styles.coupleAvatar}>👨‍✈️</div>
              <span className={styles.coupleRole}>Mempelai Pria</span>
              <h3 className={styles.coupleName}>Captain Jack</h3>
              <p className={styles.coupleParents}>Putra dari Bpk. James & Ibu Sarah</p>
              <div className={styles.pirateTag}>
                <span>🏴‍☠️</span>
                <span>"The Navigator" Jack</span>
              </div>
              <div className={styles.bountyCard}>
                <span>BOUNTY</span>
                <strong>∞ TREASURE OF LOVE</strong>
              </div>
            </div>

            {/* Bride */}
            <div className={styles.coupleCard}>
              <div className={styles.coupleAvatar}>👰</div>
              <span className={styles.coupleRole}>Mempelai Wanita</span>
              <h3 className={styles.coupleName}>Marina Rose</h3>
              <p className={styles.coupleParents}>Putri dari Bpk. Robert & Ibu Anne</p>
              <div className={styles.pirateTag}>
                <span>⭐</span>
                <span>"Sea Star" Marina</span>
              </div>
              <div className={styles.bountyCard}>
                <span>BOUNTY</span>
                <strong>∞ TREASURE OF HEART</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className={styles.countdown}>
        <div className={styles.container}>
          <h2 className={styles.countdownTitle}>⏰ COUNTDOWN TO SET SAIL ⏰</h2>
          <div className={styles.countdownGrid}>
            <div className={styles.countdownItem}>
              <span className={styles.countdownNumber}>{days}</span>
              <span className={styles.countdownLabel}>Hari</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownNumber}>{hours}</span>
              <span className={styles.countdownLabel}>Jam</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownNumber}>{minutes}</span>
              <span className={styles.countdownLabel}>Menit</span>
            </div>
            <div className={styles.countdownItem}>
              <span className={styles.countdownNumber}>{seconds}</span>
              <span className={styles.countdownLabel}>Detik</span>
            </div>
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section id="event" className={styles.event}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>🗺️</span>
            <h2 className={styles.sectionTitle}>PETA PETUALANGAN</h2>
            <p className={styles.sectionSubtitle}>Destinasi Menuju Pelabuhan Cinta</p>
          </div>

          <div className={styles.eventGrid}>
            <div className={styles.eventCard}>
              <div className={styles.eventIcon}>💍</div>
              <h3>Akad Nikah</h3>
              <p className={styles.eventDate}>Sabtu, 14 Februari 2025</p>
              <p className={styles.eventTime}>08:00 - 10:00 WIB</p>
              <p className={styles.eventVenue}>Golden Anchor Grand Hall</p>
              <p className={styles.eventAddress}>Jl. Pelabuhan Indah No. 1, Jakarta</p>
              <button className={styles.mapBtn}>📍 Lihat Lokasi</button>
            </div>

            <div className={styles.eventCard}>
              <div className={styles.eventIcon}>🎉</div>
              <h3>Resepsi</h3>
              <p className={styles.eventDate}>Sabtu, 14 Februari 2025</p>
              <p className={styles.eventTime}>11:00 - 14:00 WIB</p>
              <p className={styles.eventVenue}>Ocean Pearl Restaurant</p>
              <p className={styles.eventAddress}>Jl. Marina Bay No. 99, Jakarta</p>
              <button className={styles.mapBtn}>📍 Lihat Lokasi</button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className={styles.gallery}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>📸</span>
            <h2 className={styles.sectionTitle}>TREASURE GALLERY</h2>
            <p className={styles.sectionSubtitle}>Koleksi Foto Perjalanan Cinta</p>
          </div>

          <div className={styles.galleryGrid}>
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className={styles.galleryItem}>
                <img src={`https://picsum.photos/400/300?random=${i}`} alt={`Gallery ${i}`} />
                <div className={styles.galleryOverlay}>
                  <span>🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className={styles.rsvp}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>✉️</span>
            <h2 className={styles.sectionTitle}>KONFIRMASI KEHADIRAN</h2>
            <p className={styles.sectionSubtitle}>Bergabunglah dengan Kru Kami!</p>
          </div>

          <div className={styles.rsvpCard}>
            <div className={styles.rsvpBadge}>🏴‍☠️ CREW REGISTRATION 🏴‍☠️</div>
            
            <form className={styles.rsvpForm} onSubmit={(e) => { e.preventDefault(); setRsvpStatus('success'); }}>
              <div className={styles.formGroup}>
                <label>👤 Nama Tamu</label>
                <input type="text" placeholder="Masukkan nama lengkap..." required />
              </div>

              <div className={styles.formGroup}>
                <label>⚓ Konfirmasi Kehadiran</label>
                <div className={styles.radioGroup}>
                  <label className={styles.radioOption}>
                    <input type="radio" name="attendance" value="hadir" defaultChecked />
                    <span>✅ Siap Berlayar!</span>
                  </label>
                  <label className={styles.radioOption}>
                    <input type="radio" name="attendance" value="tidak" />
                    <span>❌ Tidak Bisa Hadir</span>
                  </label>
                </div>
              </div>

              <div className={styles.formGroup}>
                <label>👥 Jumlah Tamu</label>
                <select>
                  <option>1 Orang</option>
                  <option>2 Orang</option>
                  <option>3 Orang</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label>💬 Pesan untuk Kapten & Navigator</label>
                <textarea rows="4" placeholder="Tuliskan doa & harapan..."></textarea>
              </div>

              <button type="submit" className={styles.submitBtn}>
                🚀 KIRIM KONFIRMASI 🚀
              </button>
            </form>

            {rsvpStatus === 'success' && (
              <div className={styles.successMessage}>
                <span>🎉</span>
                <p>Terima kasih! Konfirmasi kamu sudah diterima!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Wishes Section */}
      <section className={styles.wishes}>
        <div className={styles.container}>
          <h3 className={styles.wishesTitle}>💝 PESAN DARI PARA TAMU 💝</h3>
          <div className={styles.wishesGrid}>
            {wishes.map((wish, index) => (
              <div key={index} className={styles.wishCard}>
                <div className={styles.wishAvatar}>{wish.avatar}</div>
                <div className={styles.wishContent}>
                  <strong>{wish.name}</strong>
                  <p>{wish.message}</p>
                  <span className={styles.wishTime}>{wish.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gift Section */}
      <section id="gift" className={styles.gift}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionIcon}>🎁</span>
            <h2 className={styles.sectionTitle}>TREASURE CHEST</h2>
            <p className={styles.sectionSubtitle}>Kirim Hadiah untuk Para Captain</p>
          </div>

          <div className={styles.giftGrid}>
            <div className={styles.giftCard}>
              <div className={styles.giftIcon}>🏦</div>
              <h4>BANK BCA</h4>
              <p className={styles.accountNumber}>1234567890</p>
              <p className={styles.accountName}>a.n Captain Jack</p>
              <button 
                className={styles.copyBtn}
                onClick={() => copyToClipboard('1234567890', 'bca')}
              >
                {copiedAccount === 'bca' ? '✅ Tersalin!' : '📋 Salin'}
              </button>
            </div>

            <div className={styles.giftCard}>
              <div className={styles.giftIcon}>💳</div>
              <h4>BANK MANDIRI</h4>
              <p className={styles.accountNumber}>0987654321</p>
              <p className={styles.accountName}>a.n Marina Rose</p>
              <button 
                className={styles.copyBtn}
                onClick={() => copyToClipboard('0987654321', 'mandiri')}
              >
                {copiedAccount === 'mandiri' ? '✅ Tersalin!' : '📋 Salin'}
              </button>
            </div>
          </div>

          <div className={styles.addressCard}>
            <h4>📦 Kirim Hadiah Fisik</h4>
            <p>Jl. Pantai Indah No. 10, Jakarta Utara, Indonesia 12345</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerLogo}>☠️<br/>⚔️</div>
          <h2>CAPTAIN JACK & MARINA</h2>
          <p>14 Februari 2025</p>
          <p className={styles.footerQuote}>"Dalam lautan kehidupan ini, kami telah menemukan satu sama lain."</p>
          <div className={styles.footerDivider}>⚓</div>
          <p className={styles.footerCopyright}>Made with ❤️ by Sea Adventure Wedding</p>
          <p className={styles.footerTheme}>Theme: Sea Adventure 🏴‍☠️</p>
        </div>
        <div className={styles.footerShip}>⛵</div>
      </footer>

      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="sea-adventure"
        templateName="Sea Adventure"
        price={349000}
        originalPrice={699000}
      />
    </div>
  );
}
