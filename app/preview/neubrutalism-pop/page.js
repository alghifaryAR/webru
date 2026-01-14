'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function NeubrutalistTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState('');
  const [wishes, setWishes] = useState([
    { name: 'Rizky Pratama', message: 'Selamat buat kalian! Semoga langgeng sampai kakek nenek ya! 🎉', time: '1 jam lalu', avatar: '😎' },
    { name: 'Ayu Lestari', message: 'GASSS MERRIED!! Happy wedding bestie!! 💕', time: '3 jam lalu', avatar: '🥳' },
    { name: 'Dimas Wijaya', message: 'Finally!! Congrats bro, jangan lupa undang ya! 🔥', time: '1 hari lalu', avatar: '🤩' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copiedAccount, setCopiedAccount] = useState('');

  // Wedding date - 14 February 2025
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
      const avatars = ['😍', '🥰', '😊', '🤗', '💖', '✨'];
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
          <div className={styles.coverSticker}>💌</div>
          <span className={styles.coverLabel}>YOU'RE INVITED!</span>
          <h1 className={styles.coverTitle}>
            <span className={styles.coverName}>RAKA</span>
            <span className={styles.coverAnd}>&</span>
            <span className={styles.coverName}>LUNA</span>
          </h1>
          <p className={styles.coverDate}>14 • 02 • 2025</p>
          <p className={styles.coverGuest}>Kepada Yth.<br/><strong>Tamu Undangan</strong></p>
          <button 
            className={styles.coverBtn}
            onClick={() => setIsOpen(true)}
          >
            BUKA UNDANGAN →
          </button>
        </div>
        <div className={styles.coverShapes}>
          <div className={styles.shape1}></div>
          <div className={styles.shape2}></div>
          <div className={styles.shape3}></div>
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
        <div className={styles.heroGrid}>
          <div className={styles.heroContent}>
            <div className={styles.heroBadge}>
              <span>WE'RE GETTING MARRIED!</span>
            </div>
            <h1 className={styles.heroTitle}>
              <span className={styles.heroName}>RAKA</span>
              <span className={styles.heroAmp}>&</span>
              <span className={styles.heroName}>LUNA</span>
            </h1>
            <p className={styles.heroVerse}>
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan 
              untukmu pasangan hidup dari jenismu sendiri."
            </p>
            <span className={styles.heroQuran}>— QS. Ar-Rum: 21</span>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroCard}>
              <div className={styles.heroPhoto}>
                <span className={styles.photoEmoji}>👩‍❤️‍👨</span>
              </div>
              <div className={styles.heroSticker1}>💕</div>
              <div className={styles.heroSticker2}>✨</div>
              <div className={styles.heroSticker3}>💍</div>
            </div>
          </div>
        </div>
        <div className={styles.scrollIndicator}>
          <span>SCROLL DOWN</span>
          <div className={styles.scrollArrow}>↓</div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className={styles.countdown}>
        <h2 className={styles.countdownTitle}>
          <span className={styles.titleSticker}>⏰</span>
          COUNTING DOWN
        </h2>
        <div className={styles.countdownGrid}>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNumber}>{days}</span>
            <span className={styles.countdownLabel}>HARI</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNumber}>{hours}</span>
            <span className={styles.countdownLabel}>JAM</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNumber}>{minutes}</span>
            <span className={styles.countdownLabel}>MENIT</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNumber}>{seconds}</span>
            <span className={styles.countdownLabel}>DETIK</span>
          </div>
        </div>
        <p className={styles.countdownDate}>Jumat, 14 Februari 2025</p>
      </section>

      {/* Couple Section */}
      <section id="couple" className={styles.couple}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>💑</span>
          THE HAPPY COUPLE
        </h2>
        
        <div className={styles.coupleGrid}>
          {/* Bride */}
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span className={styles.coupleEmoji}>👰</span>
            </div>
            <div className={styles.coupleInfo}>
              <span className={styles.coupleLabel}>THE BRIDE</span>
              <h3 className={styles.coupleName}>Luna Permata Sari</h3>
              <p className={styles.coupleParents}>
                Putri dari<br/>
                Bpk. Hendra & Ibu Ratna
              </p>
              <div className={styles.coupleSocial}>
                <a href="#" className={styles.socialBtn}>📷 IG</a>
              </div>
            </div>
          </div>

          <div className={styles.coupleHeart}>
            <span>❤️</span>
          </div>

          {/* Groom */}
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span className={styles.coupleEmoji}>🤵</span>
            </div>
            <div className={styles.coupleInfo}>
              <span className={styles.coupleLabel}>THE GROOM</span>
              <h3 className={styles.coupleName}>Raka Aditya Nugraha</h3>
              <p className={styles.coupleParents}>
                Putra dari<br/>
                Bpk. Bagus & Ibu Dewi
              </p>
              <div className={styles.coupleSocial}>
                <a href="#" className={styles.socialBtn}>📷 IG</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Love Story Section */}
      <section className={styles.story}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>💕</span>
          OUR LOVE STORY
        </h2>

        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2020</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>👀</span>
              <h3>First Meet</h3>
              <p>Ketemu pertama di coffee shop favorit. Sama-sama ngantri buat pesen Americano!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2021</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>💬</span>
              <h3>Getting Closer</h3>
              <p>Mulai sering chat, nonton bareng, dan jadi temen curhat satu sama lain.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2022</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>💑</span>
              <h3>Officially Dating</h3>
              <p>Di malam tahun baru, Raka akhirnya ngajak Luna jadian. And she said YES!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2024</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>💍</span>
              <h3>The Proposal</h3>
              <p>Di tempat pertama kali ketemu, dengan cincin di tangan, Raka bilang "Marry me?"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section id="event" className={styles.events}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>📍</span>
          SAVE THE DATE
        </h2>

        <div className={styles.eventsGrid}>
          {/* Akad */}
          <div className={styles.eventCard}>
            <div className={styles.eventHeader}>
              <span className={styles.eventIcon}>💍</span>
              <h3>AKAD NIKAH</h3>
            </div>
            <div className={styles.eventDetails}>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>📅</span>
                Jumat, 14 Februari 2025
              </p>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>⏰</span>
                08:00 - 10:00 WIB
              </p>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>📍</span>
                Masjid Agung Al-Azhar
              </p>
              <p className={styles.eventAddress}>
                Jl. Sisingamangaraja No.1, Jakarta Selatan
              </p>
            </div>
            <a href="https://maps.google.com" target="_blank" className={styles.mapBtn}>
              BUKA MAPS →
            </a>
          </div>

          {/* Resepsi */}
          <div className={styles.eventCard}>
            <div className={styles.eventHeader}>
              <span className={styles.eventIcon}>🎉</span>
              <h3>RESEPSI</h3>
            </div>
            <div className={styles.eventDetails}>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>📅</span>
                Jumat, 14 Februari 2025
              </p>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>⏰</span>
                11:00 - 14:00 WIB
              </p>
              <p className={styles.eventInfo}>
                <span className={styles.eventLabel}>📍</span>
                The Ritz-Carlton Jakarta
              </p>
              <p className={styles.eventAddress}>
                Jl. DR. Ide Anak Agung Gde Agung, Jakarta
              </p>
            </div>
            <a href="https://maps.google.com" target="_blank" className={styles.mapBtn}>
              BUKA MAPS →
            </a>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className={styles.gallery}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>📸</span>
          OUR GALLERY
        </h2>

        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <div className={styles.galleryPhoto}>
                <span className={styles.galleryEmoji}>
                  {['💕', '📸', '✨', '💑', '🌸', '💖', '🥰', '💫'][item - 1]}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>✉️</span>
          RSVP
        </h2>
        
        <p className={styles.rsvpSubtitle}>
          Mohon konfirmasi kehadiranmu ya! Biar kita bisa prepare dengan baik 😊
        </p>

        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <div className={styles.formGroup}>
            <input 
              type="text" 
              placeholder="Nama Lengkap" 
              className={styles.formInput}
            />
          </div>
          <div className={styles.formGroup}>
            <input 
              type="tel" 
              placeholder="Nomor WhatsApp" 
              className={styles.formInput}
            />
          </div>
          <div className={styles.formGroup}>
            <select className={styles.formSelect}>
              <option value="">Konfirmasi Kehadiran</option>
              <option value="hadir">✅ Yes! Aku Hadir</option>
              <option value="tidak">❌ Maaf, Ga Bisa Hadir</option>
              <option value="maybe">🤔 Masih Ragu</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <input 
              type="number" 
              placeholder="Jumlah Tamu (max 3)" 
              min="1"
              max="3"
              className={styles.formInput}
            />
          </div>
          <button type="submit" className={styles.formSubmit}>
            KIRIM RSVP 🚀
          </button>
        </form>
      </section>

      {/* Gift Section */}
      <section id="gift" className={styles.gift}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>🎁</span>
          WEDDING GIFT
        </h2>

        <p className={styles.giftSubtitle}>
          Kehadiranmu adalah hadiah terindah! Tapi kalau mau kasih hadiah, 
          kami menyediakan opsi berikut 😄
        </p>

        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BCA</h3>
            <p className={styles.giftAccount}>1234 5678 9012</p>
            <p className={styles.giftName}>a.n. Luna Permata Sari</p>
            <button 
              className={styles.copyBtn}
              onClick={() => copyToClipboard('1234567890', 'bca')}
            >
              {copiedAccount === 'bca' ? 'COPIED! ✓' : 'COPY 📋'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftAccount}>0987 6543 2109</p>
            <p className={styles.giftName}>a.n. Raka Aditya Nugraha</p>
            <button 
              className={styles.copyBtn}
              onClick={() => copyToClipboard('0987654321', 'mandiri')}
            >
              {copiedAccount === 'mandiri' ? 'COPIED! ✓' : 'COPY 📋'}
            </button>
          </div>
        </div>

        <div className={styles.giftAddress}>
          <span className={styles.giftIcon}>📦</span>
          <h3>Kirim Kado</h3>
          <p>Jl. Kebayoran Baru No. 45<br/>Jakarta Selatan, 12160</p>
          <button 
            className={styles.copyBtn}
            onClick={() => copyToClipboard('Jl. Kebayoran Baru No. 45, Jakarta Selatan, 12160', 'address')}
          >
            {copiedAccount === 'address' ? 'COPIED! ✓' : 'COPY ADDRESS 📋'}
          </button>
        </div>
      </section>

      {/* Wishes Section */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleSticker}>💌</span>
          SEND YOUR WISHES
        </h2>

        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text" 
            placeholder="Nama kamu" 
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.wishInput}
          />
          <textarea 
            placeholder="Tulis ucapan & doa untuk mempelai..." 
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishSubmit}>
            KIRIM UCAPAN 💕
          </button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
                <span className={styles.wishAvatar}>{wish.avatar}</span>
                <div className={styles.wishMeta}>
                  <span className={styles.wishName}>{wish.name}</span>
                  <span className={styles.wishTime}>{wish.time}</span>
                </div>
              </div>
              <p className={styles.wishMessage}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className={styles.closing}>
        <div className={styles.closingCard}>
          <span className={styles.closingEmoji}>🙏</span>
          <h2>TERIMA KASIH</h2>
          <p>
            Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i
            berkenan hadir dan memberikan doa restu.
          </p>
          <div className={styles.closingCouple}>
            <span>RAKA & LUNA</span>
          </div>
          <p className={styles.closingQuote}>
            "Cinta itu bukan tentang menemukan orang yang sempurna,<br/>
            tapi tentang belajar melihat kesempurnaan dalam ketidaksempurnaan."
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 💖 by UndanganKu</p>
        <p className={styles.copyright}>Template: Neubrutalism Pop © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="neubrutalism-pop"
        templateName="Neubrutalism Pop"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
