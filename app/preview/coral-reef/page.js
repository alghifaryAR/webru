'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function CoralReefTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Dewi A.', message: 'Selamat! Semoga bahagia selalu! 🌸', time: '2h ago' },
    { name: 'Andi P.', message: 'Happy wedding kakak! 🎊', time: '4h ago' },
    { name: 'Maya S.', message: 'Cantik banget undangannya! Congrats! 💕', time: '1d ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-10-18T10:00:00');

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
      setWishes([{ ...newWish, time: 'Just now' }, ...wishes]);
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
        <div className={styles.coverWaves}></div>
        <div className={styles.coverCard}>
          <span className={styles.coverEmoji}>🌊</span>
          <span className={styles.coverBadge}>You're Invited!</span>
          <h1 className={styles.coverTitle}>
            <span>HANA</span>
            <span className={styles.coverAnd}>&</span>
            <span>RAFI</span>
          </h1>
          <p className={styles.coverDate}>18 Oktober 2025</p>
          <p className={styles.coverGuest}>Kepada Yth,<br/><strong>Tamu Undangan</strong></p>
          <button className={styles.coverBtn} onClick={() => setIsOpen(true)}>
            Buka Undangan 🐚
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Hero */}
      <section className={styles.hero}>
        <span className={styles.heroBadge}>🐚 The Wedding Of 🐚</span>
        <h1 className={styles.heroTitle}>
          <span>Hana</span>
          <span className={styles.heroAnd}>&</span>
          <span>Rafi</span>
        </h1>
        <p className={styles.heroDate}>Sabtu, 18 Oktober 2025 • Bali</p>
        <div className={styles.heroFrame}><span>👩‍❤️‍👨</span></div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.quoteCard}>
          <p>"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri."</p>
          <span>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>🌊 Menghitung Hari 🌊</h2>
        <div className={styles.countdownGrid}>
          {[
            { num: days, label: 'Hari' },
            { num: hours, label: 'Jam' },
            { num: minutes, label: 'Menit' },
            { num: seconds, label: 'Detik' }
          ].map((item, i) => (
            <div key={i} className={styles.countdownCard}>
              <span className={styles.countdownNum}>{item.num}</span>
              <span className={styles.countdownLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>🐚 Mempelai 🐚</h2>
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>👰</span></div>
            <span className={styles.coupleLabel}>The Bride</span>
            <h3>Hana Maharani</h3>
            <p>Putri Bpk. Sutrisno & Ibu Kartini</p>
          </div>
          <div className={styles.coupleHeart}>💕</div>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>🤵</span></div>
            <span className={styles.coupleLabel}>The Groom</span>
            <h3>Rafi Pratama</h3>
            <p>Putra Bpk. Handoko & Ibu Sumiati</p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>📍 Save The Date 📍</h2>
        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>Akad Nikah</h3>
            <p>📅 Sabtu, 18 Oktober 2025</p>
            <p>⏰ 08:00 - 10:00 WITA</p>
            <p>📍 Villa Oceanview, Bali</p>
            <a href="#" className={styles.eventBtn}>Lihat Maps →</a>
          </div>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>Resepsi</h3>
            <p>📅 Sabtu, 18 Oktober 2025</p>
            <p>⏰ 11:00 - 15:00 WITA</p>
            <p>📍 Beachside Garden, Bali</p>
            <a href="#" className={styles.eventBtn}>Lihat Maps →</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>📸 Galeri 📸</h2>
        <div className={styles.galleryGrid}>
          {['🌊', '🐚', '🌸', '💕', '✨', '🌺'].map((emoji, i) => (
            <div key={i} className={styles.galleryItem}><span>{emoji}</span></div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>✉️ RSVP ✉️</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Nama Lengkap" className={styles.rsvpInput} />
          <input type="tel" placeholder="Nomor WhatsApp" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Konfirmasi Kehadiran</option>
            <option value="yes">✅ Ya, Saya Hadir</option>
            <option value="no">❌ Maaf, Tidak Bisa</option>
          </select>
          <button type="submit" className={styles.rsvpBtn}>Kirim 🌊</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 Wedding Gift 🎁</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <h3>Bank BCA</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Hana Maharani</p>
            <button className={styles.giftCopy} onClick={() => copyText('1234567890', 'bca')}>
              {copied === 'bca' ? 'Tersalin!' : 'Salin'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Rafi Pratama</p>
            <button className={styles.giftCopy} onClick={() => copyText('0987654321', 'mandiri')}>
              {copied === 'mandiri' ? 'Tersalin!' : 'Salin'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💌 Ucapan 💌</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input type="text" placeholder="Nama" value={newWish.name}
            onChange={(e) => setNewWish({...newWish, name: e.target.value})}
            className={styles.wishInput} />
          <textarea placeholder="Tulis ucapan..." value={newWish.message}
            onChange={(e) => setNewWish({...newWish, message: e.target.value})}
            className={styles.wishTextarea}></textarea>
          <button type="submit" className={styles.wishBtn}>Kirim 💕</button>
        </form>
        <div className={styles.wishList}>
          {wishes.map((w, i) => (
            <div key={i} className={styles.wishCard}>
              <strong>{w.name}</strong> <span>{w.time}</span>
              <p>{w.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.closingCard}>
          <span>🙏</span>
          <h2>Terima Kasih</h2>
          <p>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir.</p>
          <div className={styles.closingNames}>Hana & Rafi</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Made with 🌊 by UndanganKu</p>
        <p>Template: Coral Reef © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="coral-reef"
        templateName="Coral Reef"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
