'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function ElectricBlueTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Alex K.', message: 'Congrats! Wishing you endless happiness! ⚡', time: '1h ago' },
    { name: 'Sarah L.', message: 'So happy for you both! Love wins! 💙', time: '3h ago' },
    { name: 'Mike D.', message: 'Best wishes on your big day! 🎉', time: '1d ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-08-16T10:00:00');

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
        <div className={styles.coverLines}></div>
        <div className={styles.coverCard}>
          <span className={styles.coverEmoji}>⚡</span>
          <span className={styles.coverBadge}>YOU'RE INVITED</span>
          <h1 className={styles.coverTitle}>
            <span>FIKRI</span>
            <span className={styles.coverAnd}>&</span>
            <span>AMEL</span>
          </h1>
          <p className={styles.coverDate}>16 • 08 • 2025</p>
          <p className={styles.coverGuest}>
            Dear,<br/><strong>Honored Guest</strong>
          </p>
          <button className={styles.coverBtn} onClick={() => setIsOpen(true)}>
            OPEN INVITE ⚡
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Hero */}
      <section className={styles.hero}>
        <span className={styles.heroBadge}>⚡ THE WEDDING OF ⚡</span>
        <h1 className={styles.heroTitle}>
          <span>FIKRI</span>
          <span className={styles.heroAnd}>&</span>
          <span>AMEL</span>
        </h1>
        <p className={styles.heroDate}>SATURDAY, 16 AUGUST 2025 • SURABAYA</p>
        <div className={styles.heroFrame}>
          <span>👩‍❤️‍👨</span>
        </div>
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
        <h2 className={styles.sectionTitle}>⏱ COUNTDOWN</h2>
        <div className={styles.countdownGrid}>
          {[
            { num: days, label: 'DAYS' },
            { num: hours, label: 'HRS' },
            { num: minutes, label: 'MIN' },
            { num: seconds, label: 'SEC' }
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
        <h2 className={styles.sectionTitle}>💑 THE COUPLE</h2>
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>👰</span></div>
            <span className={styles.coupleLabel}>THE BRIDE</span>
            <h3>Amelia Putri</h3>
            <p>Putri dari Bpk. Hasan & Ibu Fatimah</p>
          </div>
          <div className={styles.coupleHeart}>💙</div>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>🤵</span></div>
            <span className={styles.coupleLabel}>THE GROOM</span>
            <h3>Fikri Hamdani</h3>
            <p>Putra dari Bpk. Ahmad & Ibu Siti</p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>📍 SAVE THE DATE</h2>
        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>AKAD NIKAH</h3>
            <p>📅 Sabtu, 16 Agustus 2025</p>
            <p>⏰ 08:00 - 10:00 WIB</p>
            <p>📍 Masjid Al-Akbar, Surabaya</p>
            <a href="#" className={styles.eventBtn}>VIEW MAP →</a>
          </div>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>RECEPTION</h3>
            <p>📅 Sabtu, 16 Agustus 2025</p>
            <p>⏰ 11:00 - 14:00 WIB</p>
            <p>📍 Grand Ballroom City Hall</p>
            <a href="#" className={styles.eventBtn}>VIEW MAP →</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>📸 GALLERY</h2>
        <div className={styles.galleryGrid}>
          {['💙', '⚡', '✨', '📸', '💫', '🌊'].map((emoji, i) => (
            <div key={i} className={styles.galleryItem}><span>{emoji}</span></div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>✉️ RSVP</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" className={styles.rsvpInput} />
          <input type="tel" placeholder="Phone Number" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Confirm Attendance</option>
            <option value="yes">✅ Yes, I'll attend</option>
            <option value="no">❌ Sorry, can't make it</option>
          </select>
          <button type="submit" className={styles.rsvpBtn}>SUBMIT ⚡</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 WEDDING GIFT</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <h3>Bank BCA</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Amelia Putri</p>
            <button className={styles.giftCopy} onClick={() => copyText('1234567890', 'bca')}>
              {copied === 'bca' ? 'COPIED!' : 'COPY'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Fikri Hamdani</p>
            <button className={styles.giftCopy} onClick={() => copyText('0987654321', 'mandiri')}>
              {copied === 'mandiri' ? 'COPIED!' : 'COPY'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💌 WISHES</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text" placeholder="Your Name" value={newWish.name}
            onChange={(e) => setNewWish({...newWish, name: e.target.value})}
            className={styles.wishInput} 
          />
          <textarea 
            placeholder="Your Message..." value={newWish.message}
            onChange={(e) => setNewWish({...newWish, message: e.target.value})}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishBtn}>SEND ⚡</button>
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
          <h2>THANK YOU</h2>
          <p>We would be honored to have you celebrate our special day with us.</p>
          <div className={styles.closingNames}>FIKRI ⚡ AMEL</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Made with ⚡ by UndanganKu</p>
        <p>Template: Electric Blue © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="electric-blue"
        templateName="Electric Blue"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
