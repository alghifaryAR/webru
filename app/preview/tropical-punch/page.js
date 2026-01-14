'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function TropicalPunchTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Kevin S.', message: 'Tropical vibes! Happy wedding! 🌴', time: '2h ago' },
    { name: 'Linda M.', message: 'So colorful! Congrats both! 🎊', time: '5h ago' },
    { name: 'Danny R.', message: 'Best wishes for the lovely couple! 🌺', time: '1d ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-11-22T10:00:00');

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
        <div className={styles.coverLeaves}>
          <span className={styles.leaf1}>🌿</span>
          <span className={styles.leaf2}>🌴</span>
          <span className={styles.leaf3}>🍃</span>
          <span className={styles.leaf4}>🌺</span>
        </div>
        <div className={styles.coverCard}>
          <span className={styles.coverEmoji}>🌺</span>
          <span className={styles.coverBadge}>You're Invited!</span>
          <h1 className={styles.coverTitle}>
            <span>DIMAS</span>
            <span className={styles.coverAnd}>&</span>
            <span>PUTRI</span>
          </h1>
          <p className={styles.coverDate}>22 November 2025</p>
          <p className={styles.coverGuest}>Dear,<br/><strong>Special Guest</strong></p>
          <button className={styles.coverBtn} onClick={() => setIsOpen(true)}>
            Open Invitation 🌴
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Hero */}
      <section className={styles.hero}>
        <span className={styles.heroBadge}>🌴 THE WEDDING OF 🌴</span>
        <h1 className={styles.heroTitle}>
          <span>Dimas</span>
          <span className={styles.heroAnd}>&</span>
          <span>Putri</span>
        </h1>
        <p className={styles.heroDate}>Saturday, 22 November 2025 • Jakarta</p>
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
        <h2 className={styles.sectionTitle}>🌺 Counting Days 🌺</h2>
        <div className={styles.countdownGrid}>
          {[
            { num: days, label: 'DAYS' },
            { num: hours, label: 'HOURS' },
            { num: minutes, label: 'MINS' },
            { num: seconds, label: 'SECS' }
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
        <h2 className={styles.sectionTitle}>🌿 The Couple 🌿</h2>
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>👰</span></div>
            <span className={styles.coupleLabel}>The Bride</span>
            <h3>Putri Larasati</h3>
            <p>Daughter of Mr. Susanto & Mrs. Wati</p>
          </div>
          <div className={styles.coupleHeart}>💚</div>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>🤵</span></div>
            <span className={styles.coupleLabel}>The Groom</span>
            <h3>Dimas Prasetyo</h3>
            <p>Son of Mr. Hartono & Mrs. Lina</p>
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
            <p>📅 Saturday, 22 Nov 2025</p>
            <p>⏰ 08:00 - 10:00 WIB</p>
            <p>📍 Masjid Al-Falah</p>
            <a href="#" className={styles.eventBtn}>View Map →</a>
          </div>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>Reception</h3>
            <p>📅 Saturday, 22 Nov 2025</p>
            <p>⏰ 11:00 - 14:00 WIB</p>
            <p>📍 Garden Paradise Hall</p>
            <a href="#" className={styles.eventBtn}>View Map →</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>📸 Gallery 📸</h2>
        <div className={styles.galleryGrid}>
          {['🌴', '🌺', '🌿', '💚', '✨', '🍃'].map((emoji, i) => (
            <div key={i} className={styles.galleryItem}><span>{emoji}</span></div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>✉️ RSVP ✉️</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Full Name" className={styles.rsvpInput} />
          <input type="tel" placeholder="Phone Number" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Confirm Attendance</option>
            <option value="yes">✅ Yes, I'll Attend</option>
            <option value="no">❌ Sorry, Can't Make It</option>
          </select>
          <button type="submit" className={styles.rsvpBtn}>Submit 🌴</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 Wedding Gift 🎁</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <h3>Bank BCA</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Putri Larasati</p>
            <button className={styles.giftCopy} onClick={() => copyText('1234567890', 'bca')}>
              {copied === 'bca' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Dimas Prasetyo</p>
            <button className={styles.giftCopy} onClick={() => copyText('0987654321', 'mandiri')}>
              {copied === 'mandiri' ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💌 Wishes 💌</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input type="text" placeholder="Your Name" value={newWish.name}
            onChange={(e) => setNewWish({...newWish, name: e.target.value})}
            className={styles.wishInput} />
          <textarea placeholder="Your Message..." value={newWish.message}
            onChange={(e) => setNewWish({...newWish, message: e.target.value})}
            className={styles.wishTextarea}></textarea>
          <button type="submit" className={styles.wishBtn}>Send 🌺</button>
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
          <h2>Thank You!</h2>
          <p>We would be honored to have you celebrate our special day with us.</p>
          <div className={styles.closingNames}>Dimas & Putri</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Made with 🌴 by UndanganKu</p>
        <p>Template: Tropical Punch © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="tropical-punch"
        templateName="Tropical Punch"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
