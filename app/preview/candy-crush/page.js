'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function CandyCrushTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Maya Putri', message: 'So sweet! Bahagia selalu ya kakak! 🍭', time: '1h ago', emoji: '🍬' },
    { name: 'Rizal Ahmad', message: 'Congratulations! Semoga langgeng! 💕', time: '3h ago', emoji: '🍫' },
    { name: 'Dian Safitri', message: 'Manis banget undangannya! Happy wedding! 🎀', time: '5h ago', emoji: '🧁' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-06-07T10:00:00');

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
      const emojis = ['🍬', '🍭', '🧁', '🍫', '🍩', '🎀'];
      setWishes([{ 
        ...newWish, 
        time: 'Just now',
        emoji: emojis[Math.floor(Math.random() * emojis.length)]
      }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  const copyText = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  if (!isOpen) {
    return (
      <div className={styles.cover}>
        <div className={styles.coverConfetti}>
          {[...Array(20)].map((_, i) => (
            <span 
              key={i} 
              className={styles.confetti}
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            >
              {['🍬', '🍭', '💕', '✨', '🎀', '💖'][i % 6]}
            </span>
          ))}
        </div>
        <div className={styles.coverCard}>
          <span className={styles.coverEmoji}>💌</span>
          <span className={styles.coverBadge}>Sweet Invitation</span>
          <h1 className={styles.coverTitle}>
            <span className={styles.coverName}>RINA</span>
            <span className={styles.coverHeart}>💕</span>
            <span className={styles.coverName}>DONI</span>
          </h1>
          <p className={styles.coverDate}>07 Juni 2025</p>
          <p className={styles.coverGuest}>
            Kepada Yth,<br/>
            <strong>Tamu Undangan</strong>
          </p>
          <button 
            className={styles.coverBtn}
            onClick={() => setIsOpen(true)}
          >
            Buka Undangan 🍬
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Floating Candies */}
      <div className={styles.floatingCandies}>
        {['🍬', '🍭', '🧁', '🍫', '🍩', '🎀'].map((candy, i) => (
          <span 
            key={i} 
            className={styles.candy}
            style={{
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.5}s`
            }}
          >
            {candy}
          </span>
        ))}
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>🍭 We're Getting Married 🍭</span>
          <h1 className={styles.heroTitle}>
            <span>Rina</span>
            <span className={styles.heroHeart}>💕</span>
            <span>Doni</span>
          </h1>
          <p className={styles.heroDate}>Sabtu, 07 Juni 2025 • Jakarta</p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroFrame}>
            <span className={styles.heroEmoji}>👩‍❤️‍👨</span>
          </div>
          <div className={styles.heroDecor1}>🍬</div>
          <div className={styles.heroDecor2}>🍭</div>
          <div className={styles.heroDecor3}>✨</div>
        </div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.quoteCard}>
          <span className={styles.quoteIcon}>"</span>
          <p>Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan.</p>
          <span className={styles.quoteRef}>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>
          <span>⏰</span> Menghitung Hari <span>⏰</span>
        </h2>
        <div className={styles.countdownGrid}>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNum}>{days}</span>
            <span className={styles.countdownLabel}>Hari</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNum}>{hours}</span>
            <span className={styles.countdownLabel}>Jam</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNum}>{minutes}</span>
            <span className={styles.countdownLabel}>Menit</span>
          </div>
          <div className={styles.countdownCard}>
            <span className={styles.countdownNum}>{seconds}</span>
            <span className={styles.countdownLabel}>Detik</span>
          </div>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>
          <span>💑</span> Mempelai <span>💑</span>
        </h2>
        
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span>👰</span>
            </div>
            <span className={styles.coupleLabel}>The Bride</span>
            <h3>Rina Anggraini</h3>
            <p>Putri dari Bpk. Bambang & Ibu Yuni</p>
            <a href="#" className={styles.coupleSocial}>📸 @rina.a</a>
          </div>

          <div className={styles.coupleHeart}>
            <span>💕</span>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span>🤵</span>
            </div>
            <span className={styles.coupleLabel}>The Groom</span>
            <h3>Doni Saputra</h3>
            <p>Putra dari Bpk. Wahyu & Ibu Sari</p>
            <a href="#" className={styles.coupleSocial}>📸 @doni.s</a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <h2 className={styles.sectionTitle}>
          <span>💕</span> Our Sweet Story <span>💕</span>
        </h2>

        <div className={styles.storyList}>
          <div className={styles.storyItem}>
            <div className={styles.storyIcon}>🍬</div>
            <div className={styles.storyContent}>
              <span className={styles.storyYear}>2019</span>
              <h3>Pertama Bertemu</h3>
              <p>Ketemu di toko kue! Sama-sama lagi beli dessert favorit 🧁</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyIcon}>🍭</div>
            <div className={styles.storyContent}>
              <span className={styles.storyYear}>2020</span>
              <h3>Mulai Dekat</h3>
              <p>Sering jalan bareng, nge-cafe, dan berbagi cerita manis</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyIcon}>🧁</div>
            <div className={styles.storyContent}>
              <span className={styles.storyYear}>2021</span>
              <h3>Jadian!</h3>
              <p>Doni nembak Rina di cafe tempat pertama kali ketemu! Sweet!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyIcon}>💍</div>
            <div className={styles.storyContent}>
              <span className={styles.storyYear}>2024</span>
              <h3>Lamaran</h3>
              <p>Dengan cincin dan seikat bunga, Doni melamar Rina!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>
          <span>📍</span> Save The Date <span>📍</span>
        </h2>

        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>Akad Nikah</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 07 Juni 2025</p>
              <p>⏰ 08:00 - 10:00 WIB</p>
              <p>📍 Masjid Al-Hidayah</p>
              <p className={styles.eventAddr}>Jl. Mawar No. 15, Jakarta</p>
            </div>
            <a href="#" className={styles.eventBtn}>Lihat Maps 🗺️</a>
          </div>

          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>Resepsi</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 07 Juni 2025</p>
              <p>⏰ 11:00 - 14:00 WIB</p>
              <p>📍 Ballroom Sweet Garden</p>
              <p className={styles.eventAddr}>Jl. Melati No. 88, Jakarta</p>
            </div>
            <a href="#" className={styles.eventBtn}>Lihat Maps 🗺️</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>
          <span>📸</span> Galeri <span>📸</span>
        </h2>
        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <span>{['💕', '🍬', '✨', '🧁', '🎀', '💖'][item - 1]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>
          <span>✉️</span> RSVP <span>✉️</span>
        </h2>
        
        <p className={styles.rsvpSubtitle}>
          Mohon konfirmasi kehadiranmu ya! 🙏
        </p>

        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Nama Lengkap" className={styles.rsvpInput} />
          <input type="tel" placeholder="Nomor WhatsApp" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Konfirmasi Kehadiran</option>
            <option value="yes">✅ Ya, Saya Hadir!</option>
            <option value="no">❌ Maaf, Tidak Bisa</option>
          </select>
          <input type="number" placeholder="Jumlah Tamu" min="1" max="3" className={styles.rsvpInput} />
          <button type="submit" className={styles.rsvpBtn}>Kirim RSVP 💕</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>
          <span>🎁</span> Wedding Gift <span>🎁</span>
        </h2>

        <p className={styles.giftSubtitle}>
          Kehadiranmu adalah hadiah termanis! Tapi kalau mau kasih lebih:
        </p>

        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BCA</h3>
            <p className={styles.giftNum}>1234 5678 9012</p>
            <p className={styles.giftName}>a.n. Rina Anggraini</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('123456789012', 'bca')}
            >
              {copied === 'bca' ? 'Tersalin! ✓' : 'Salin 📋'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftNum}>0987 6543 2109</p>
            <p className={styles.giftName}>a.n. Doni Saputra</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('098765432109', 'mandiri')}
            >
              {copied === 'mandiri' ? 'Tersalin! ✓' : 'Salin 📋'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>
          <span>💌</span> Ucapan & Doa <span>💌</span>
        </h2>

        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text"
            placeholder="Nama Kamu"
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.wishInput}
          />
          <textarea 
            placeholder="Tulis ucapan manis untuk mempelai..."
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishBtn}>Kirim Ucapan 🍬</button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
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
        <div className={styles.closingCard}>
          <span className={styles.closingEmoji}>🙏</span>
          <h2>Terima Kasih!</h2>
          <p>
            Merupakan suatu kehormatan bagi kami apabila 
            Bapak/Ibu/Saudara/i berkenan hadir memberikan doa restu.
          </p>
          <div className={styles.closingNames}>
            <span>Rina 💕 Doni</span>
          </div>
          <p className={styles.closingQuote}>
            "Because you're sweeter than candy" 🍬
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 🍭 by UndanganKu</p>
        <p>Template: Candy Crush © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="candy-crush"
        templateName="Candy Crush"
        price={249000}
        originalPrice={499000}
      />
    </div>
  );
}
