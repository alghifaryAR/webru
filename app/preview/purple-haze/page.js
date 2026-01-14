'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function PurpleHazeTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Diana S.', message: 'Aesthetic banget! Happy wedding! 💜', time: '2h ago' },
    { name: 'Kevin A.', message: 'Best wishes for you both! ✨', time: '4h ago' },
    { name: 'Mia R.', message: 'Congratulations! So happy for you! 🎉', time: '1d ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-12-06T18:00:00');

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
        <div className={styles.coverGlow}></div>
        <div className={styles.coverCard}>
          <span className={styles.coverEmoji}>💜</span>
          <span className={styles.coverBadge}>You're Invited</span>
          <h1 className={styles.coverTitle}>
            <span>ARYA</span>
            <span className={styles.coverAnd}>×</span>
            <span>BELLA</span>
          </h1>
          <p className={styles.coverDate}>06 • 12 • 2025</p>
          <p className={styles.coverGuest}>Dear,<br/><strong>Honored Guest</strong></p>
          <button className={styles.coverBtn} onClick={() => setIsOpen(true)}>
            Open Invitation ✨
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <span className={styles.heroBadge}>✨ THE WEDDING OF ✨</span>
        <h1 className={styles.heroTitle}>
          <span>Arya</span>
          <span className={styles.heroAnd}>×</span>
          <span>Bella</span>
        </h1>
        <p className={styles.heroDate}>Saturday, 06 December 2025</p>
        <div className={styles.heroFrame}><span>👩‍❤️‍👨</span></div>
      </section>

      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>⏰ Countdown</h2>
        <div className={styles.countdownGrid}>
          {[{ num: days, label: 'Days' }, { num: hours, label: 'Hours' }, { num: minutes, label: 'Mins' }, { num: seconds, label: 'Secs' }].map((item, i) => (
            <div key={i} className={styles.countdownCard}>
              <span className={styles.countdownNum}>{item.num}</span>
              <span className={styles.countdownLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>💜 The Couple</h2>
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>👰</span></div>
            <span className={styles.coupleLabel}>Bride</span>
            <h3>Bella Permata</h3>
            <p>Daughter of Mr. Hendra & Mrs. Yuli</p>
          </div>
          <div className={styles.coupleHeart}>💜</div>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>🤵</span></div>
            <span className={styles.coupleLabel}>Groom</span>
            <h3>Arya Wicaksono</h3>
            <p>Son of Mr. Agus & Mrs. Sinta</p>
          </div>
        </div>
      </section>

      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>📍 Events</h2>
        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>Akad Nikah</h3>
            <p>📅 06 December 2025</p>
            <p>⏰ 08:00 - 10:00</p>
            <p>📍 Masjid Agung</p>
            <a href="#" className={styles.eventBtn}>View Map</a>
          </div>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>Reception</h3>
            <p>📅 06 December 2025</p>
            <p>⏰ 18:00 - 21:00</p>
            <p>📍 Grand Ballroom</p>
            <a href="#" className={styles.eventBtn}>View Map</a>
          </div>
        </div>
      </section>

      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>📸 Gallery</h2>
        <div className={styles.galleryGrid}>
          {['💜', '✨', '🌙', '💫', '⭐', '🔮'].map((e, i) => (
            <div key={i} className={styles.galleryItem}><span>{e}</span></div>
          ))}
        </div>
      </section>

      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>✉️ RSVP</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" className={styles.rsvpInput} />
          <input type="tel" placeholder="Phone" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Confirm</option>
            <option value="yes">✅ Attending</option>
            <option value="no">❌ Not Attending</option>
          </select>
          <button type="submit" className={styles.rsvpBtn}>Submit</button>
        </form>
      </section>

      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 Gift</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <h3>BCA</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Bella Permata</p>
            <button className={styles.giftCopy} onClick={() => copyText('1234567890', 'bca')}>
              {copied === 'bca' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <h3>Mandiri</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Arya Wicaksono</p>
            <button className={styles.giftCopy} onClick={() => copyText('0987654321', 'mandiri')}>
              {copied === 'mandiri' ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </section>

      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💌 Wishes</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input type="text" placeholder="Name" value={newWish.name} onChange={(e) => setNewWish({...newWish, name: e.target.value})} className={styles.wishInput} />
          <textarea placeholder="Message..." value={newWish.message} onChange={(e) => setNewWish({...newWish, message: e.target.value})} className={styles.wishTextarea}></textarea>
          <button type="submit" className={styles.wishBtn}>Send 💜</button>
        </form>
        <div className={styles.wishList}>
          {wishes.map((w, i) => (
            <div key={i} className={styles.wishCard}><strong>{w.name}</strong> <span>{w.time}</span><p>{w.message}</p></div>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <div className={styles.closingCard}>
          <span>🙏</span>
          <h2>Thank You</h2>
          <p>Your presence means everything to us.</p>
          <div className={styles.closingNames}>Arya × Bella</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Made with 💜 by UndanganKu</p>
        <p>Template: Purple Haze © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="purple-haze"
        templateName="Purple Haze"
        price={349000}
        originalPrice={699000}
      />
    </div>
  );
}
