'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function RetroVibesTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [wishes, setWishes] = useState([
    { name: 'Sarah Johnson', message: 'Congrats you two! Wishing you endless happiness! 🎊', time: '2h ago', emoji: '🌟' },
    { name: 'Michael Chen', message: 'So happy for you both! Best wishes on your journey together! 💫', time: '5h ago', emoji: '🎉' },
    { name: 'Amanda Roberts', message: 'What a beautiful couple! Love wins! ❤️', time: '1d ago', emoji: '💖' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copiedText, setCopiedText] = useState('');

  const weddingDate = new Date('2025-03-21T11:00:00');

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
      const emojis = ['💕', '🌸', '✨', '🦋', '💐', '🌈'];
      setWishes([{ 
        ...newWish, 
        time: 'Just now',
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(''), 2000);
  };

  if (!isOpen) {
    return (
      <div className={styles.cover}>
        <div className={styles.coverPattern}></div>
        <div className={styles.coverCard}>
          <div className={styles.coverBadge}>✨ You're Invited ✨</div>
          <div className={styles.coverDivider}></div>
          <h1 className={styles.coverCouple}>
            <span className={styles.coverBride}>DINDA</span>
            <span className={styles.coverSymbol}>♥</span>
            <span className={styles.coverGroom}>FAJAR</span>
          </h1>
          <div className={styles.coverDivider}></div>
          <p className={styles.coverDate}>21 MARET 2025</p>
          <p className={styles.coverGuest}>
            Kepada Yth.<br/>
            <strong>Bapak/Ibu/Saudara/i</strong>
          </p>
          <button 
            className={styles.coverButton}
            onClick={() => setIsOpen(true)}
          >
            <span>Buka Undangan</span>
            <span className={styles.coverArrow}>→</span>
          </button>
        </div>
        <div className={styles.coverFloats}>
          <span className={styles.coverFloat1}>🌸</span>
          <span className={styles.coverFloat2}>💕</span>
          <span className={styles.coverFloat3}>✨</span>
          <span className={styles.coverFloat4}>🌷</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Sticky Header */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <span className={styles.logo}>D ♥ F</span>
          <nav className={styles.nav}>
            <a href="#home">Home</a>
            <a href="#couple">Mempelai</a>
            <a href="#event">Acara</a>
            <a href="#gallery">Galeri</a>
            <a href="#rsvp">RSVP</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>THE WEDDING OF</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroBride}>Dinda</span>
            <span className={styles.heroAnd}>&</span>
            <span className={styles.heroGroom}>Fajar</span>
          </h1>
          <div className={styles.heroMeta}>
            <span>21.03.2025</span>
            <span className={styles.heroDot}>•</span>
            <span>Jakarta</span>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.heroFrame}>
            <span className={styles.heroEmoji}>👰‍♀️🤵</span>
          </div>
        </div>
        <div className={styles.heroScroll}>
          <span>Scroll untuk melihat detail</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* Quote Section */}
      <section className={styles.quote}>
        <div className={styles.quoteInner}>
          <span className={styles.quoteIcon}>"</span>
          <p className={styles.quoteText}>
            Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
            pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan hati.
          </p>
          <span className={styles.quoteRef}>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.countdownTitle}>
          <span className={styles.titleIcon}>⏳</span>
          Menghitung Hari
        </h2>
        <div className={styles.countdownBoxes}>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{days}</span>
            <span className={styles.countdownLbl}>Hari</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{hours}</span>
            <span className={styles.countdownLbl}>Jam</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{minutes}</span>
            <span className={styles.countdownLbl}>Menit</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{seconds}</span>
            <span className={styles.countdownLbl}>Detik</span>
          </div>
        </div>
      </section>

      {/* Couple */}
      <section id="couple" className={styles.couple}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Mempelai</span>
          <span className={styles.headingLine}></span>
        </h2>
        
        <div className={styles.coupleCards}>
          <div className={styles.coupleCard}>
            <div className={styles.coupleAvatar}>
              <span>👰</span>
            </div>
            <span className={styles.coupleRole}>The Bride</span>
            <h3 className={styles.coupleName}>Dinda Ayu Lestari</h3>
            <p className={styles.coupleParent}>
              Putri dari<br/>
              Bpk. Haryanto & Ibu Siti
            </p>
            <a href="#" className={styles.coupleSocial}>
              <span>📸</span> @dinda.ayu
            </a>
          </div>

          <div className={styles.coupleMiddle}>
            <span className={styles.coupleHeart}>💕</span>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.coupleAvatar}>
              <span>🤵</span>
            </div>
            <span className={styles.coupleRole}>The Groom</span>
            <h3 className={styles.coupleName}>Fajar Ramadhan</h3>
            <p className={styles.coupleParent}>
              Putra dari<br/>
              Bpk. Surya & Ibu Dewi
            </p>
            <a href="#" className={styles.coupleSocial}>
              <span>📸</span> @fajar.r
            </a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Our Story</span>
          <span className={styles.headingLine}></span>
        </h2>

        <div className={styles.storyPath}>
          <div className={styles.storyStep}>
            <div className={styles.storyDot}>2018</div>
            <div className={styles.storyContent}>
              <h3>📚 Pertama Bertemu</h3>
              <p>Di bangku kuliah, kami bertemu sebagai teman sekelas yang sering berdiskusi tentang tugas.</p>
            </div>
          </div>
          <div className={styles.storyStep}>
            <div className={styles.storyDot}>2019</div>
            <div className={styles.storyContent}>
              <h3>☕ Mulai Dekat</h3>
              <p>Dari sekedar teman, kami mulai sering menghabiskan waktu bersama di coffee shop favorit.</p>
            </div>
          </div>
          <div className={styles.storyStep}>
            <div className={styles.storyDot}>2020</div>
            <div className={styles.storyContent}>
              <h3>💑 Resmi Berpacaran</h3>
              <p>Di hari Valentine, Fajar memberanikan diri untuk menyatakan perasaannya. And she said yes!</p>
            </div>
          </div>
          <div className={styles.storyStep}>
            <div className={styles.storyDot}>2024</div>
            <div className={styles.storyContent}>
              <h3>💍 Lamaran</h3>
              <p>Setelah 4 tahun bersama, Fajar melamar Dinda di tempat pertama kali mereka bertemu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="event" className={styles.events}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Save The Date</span>
          <span className={styles.headingLine}></span>
        </h2>

        <div className={styles.eventCards}>
          <div className={styles.eventCard}>
            <div className={styles.eventBadge}>💍</div>
            <h3>Akad Nikah</h3>
            <div className={styles.eventInfo}>
              <p><span>📅</span> Jumat, 21 Maret 2025</p>
              <p><span>🕐</span> 08:00 - 10:00 WIB</p>
              <p><span>📍</span> Masjid Istiqlal</p>
              <p className={styles.eventAddr}>Jl. Taman Wijaya Kusuma, Jakarta Pusat</p>
            </div>
            <a href="#" className={styles.eventMap}>Buka Maps →</a>
          </div>

          <div className={styles.eventCard}>
            <div className={styles.eventBadge}>🎊</div>
            <h3>Resepsi</h3>
            <div className={styles.eventInfo}>
              <p><span>📅</span> Jumat, 21 Maret 2025</p>
              <p><span>🕐</span> 11:00 - 15:00 WIB</p>
              <p><span>📍</span> Four Seasons Hotel</p>
              <p className={styles.eventAddr}>Jl. HR. Rasuna Said, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.eventMap}>Buka Maps →</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className={styles.gallery}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Our Gallery</span>
          <span className={styles.headingLine}></span>
        </h2>

        <div className={styles.galleryMosaic}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryTile}>
              <div className={styles.galleryPlaceholder}>
                <span>{['💑', '📸', '🌸', '💕', '✨', '🎀'][item - 1]}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section id="rsvp" className={styles.rsvp}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>RSVP</span>
          <span className={styles.headingLine}></span>
        </h2>

        <p className={styles.rsvpDesc}>
          Mohon konfirmasi kehadiranmu agar kami dapat mempersiapkan acara dengan baik 🙏
        </p>

        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Nama Lengkap" className={styles.rsvpInput} />
          <input type="tel" placeholder="Nomor WhatsApp" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Konfirmasi Kehadiran</option>
            <option value="yes">✓ Ya, Saya akan hadir</option>
            <option value="no">✗ Maaf, Tidak bisa hadir</option>
          </select>
          <input type="number" placeholder="Jumlah Tamu" min="1" max="3" className={styles.rsvpInput} />
          <button type="submit" className={styles.rsvpButton}>
            Kirim Konfirmasi
          </button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Wedding Gift</span>
          <span className={styles.headingLine}></span>
        </h2>

        <p className={styles.giftDesc}>
          Doa restu Anda adalah hadiah terbaik. Namun jika ingin memberikan hadiah, 
          kami sediakan opsi berikut:
        </p>

        <div className={styles.giftCards}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BCA</h3>
            <p className={styles.giftNum}>8877 6655 4433</p>
            <p className={styles.giftHolder}>a.n. Dinda Ayu Lestari</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyToClipboard('887766554433', 'bca')}
            >
              {copiedText === 'bca' ? 'Tersalin! ✓' : 'Salin Nomor'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftNum}>1122 3344 5566</p>
            <p className={styles.giftHolder}>a.n. Fajar Ramadhan</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyToClipboard('112233445566', 'mandiri')}
            >
              {copiedText === 'mandiri' ? 'Tersalin! ✓' : 'Salin Nomor'}
            </button>
          </div>
        </div>

        <div className={styles.giftAddress}>
          <span className={styles.giftIcon}>📦</span>
          <h3>Kirim Hadiah</h3>
          <p>Jl. Kemang Raya No. 88<br/>Jakarta Selatan, 12730</p>
          <button 
            className={styles.giftCopy}
            onClick={() => copyToClipboard('Jl. Kemang Raya No. 88, Jakarta Selatan, 12730', 'address')}
          >
            {copiedText === 'address' ? 'Tersalin! ✓' : 'Salin Alamat'}
          </button>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionHeading}>
          <span className={styles.headingLine}></span>
          <span>Ucapan & Doa</span>
          <span className={styles.headingLine}></span>
        </h2>

        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text"
            placeholder="Nama Anda"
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
          <button type="submit" className={styles.wishButton}>Kirim Ucapan 💕</button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishItem}>
              <div className={styles.wishHead}>
                <span className={styles.wishEmoji}>{wish.emoji}</span>
                <div>
                  <span className={styles.wishName}>{wish.name}</span>
                  <span className={styles.wishTime}>{wish.time}</span>
                </div>
              </div>
              <p className={styles.wishMsg}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.closingInner}>
          <span className={styles.closingIcon}>🙏</span>
          <h2>Terima Kasih</h2>
          <p>
            Merupakan suatu kehormatan dan kebahagiaan bagi kami
            apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan
            doa restu kepada kami.
          </p>
          <div className={styles.closingNames}>
            <span>Dinda & Fajar</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 💕 by UndanganKu</p>
        <p>Template: Pastel Dreams © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="pastel-dreams"
        templateName="Pastel Dreams"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
