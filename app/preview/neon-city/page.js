'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function NeonCityTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Cyber_Alex', message: 'Welcome to the future! Congrats! 🌃', time: '1h ago' },
    { name: 'NeonDreamer', message: 'So cool! Best wishes to you both! 💜', time: '3h ago' },
    { name: 'TechnoSoul', message: 'Amazing couple! Happy wedding! 🎆', time: '1d ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-09-20T19:00:00');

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
        <div className={styles.coverGrid}></div>
        <div className={styles.coverGlow}></div>
        <div className={styles.coverCard}>
          <div className={styles.coverNeon}>WEDDING.EXE</div>
          <h1 className={styles.coverTitle}>
            <span className={styles.coverName}>RYAN</span>
            <span className={styles.coverX}>//</span>
            <span className={styles.coverName}>MAYA</span>
          </h1>
          <p className={styles.coverDate}>20.09.2025</p>
          <p className={styles.coverGuest}>ACCESS GRANTED FOR:<br/><strong>VIP GUEST</strong></p>
          <button className={styles.coverBtn} onClick={() => setIsOpen(true)}>
            [ INITIALIZE ]
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      <div className={styles.gridOverlay}></div>
      
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <span className={styles.heroBadge}>// SYSTEM.WEDDING //</span>
        <h1 className={styles.heroTitle}>
          <span>RYAN</span>
          <span className={styles.heroSlash}>//</span>
          <span>MAYA</span>
        </h1>
        <p className={styles.heroDate}>EXECUTE: 20 SEPTEMBER 2025</p>
        <div className={styles.heroFrame}><span>🌃</span></div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>[ COUNTDOWN ]</h2>
        <div className={styles.countdownGrid}>
          {[
            { num: days, label: 'DAYS' },
            { num: hours, label: 'HRS' },
            { num: minutes, label: 'MIN' },
            { num: seconds, label: 'SEC' }
          ].map((item, i) => (
            <div key={i} className={styles.countdownCard}>
              <span className={styles.countdownNum}>{String(item.num).padStart(2, '0')}</span>
              <span className={styles.countdownLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>[ THE_COUPLE ]</h2>
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>👰</span></div>
            <span className={styles.coupleLabel}>PLAYER_01</span>
            <h3>Maya Sari</h3>
            <p>Daughter of Mr. Hendra & Mrs. Lia</p>
          </div>
          <div className={styles.coupleHeart}>💜</div>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}><span>🤵</span></div>
            <span className={styles.coupleLabel}>PLAYER_02</span>
            <h3>Ryan Wijaya</h3>
            <p>Son of Mr. Bambang & Mrs. Dewi</p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>[ COORDINATES ]</h2>
        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>MISSION_01: AKAD</h3>
            <p>📅 Sabtu, 20 Sept 2025</p>
            <p>⏰ 08:00 - 10:00 WIB</p>
            <p>📍 Masjid Raya</p>
            <a href="#" className={styles.eventBtn}>[ NAVIGATE ]</a>
          </div>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>MISSION_02: PARTY</h3>
            <p>📅 Sabtu, 20 Sept 2025</p>
            <p>⏰ 19:00 - 22:00 WIB</p>
            <p>📍 Rooftop Lounge</p>
            <a href="#" className={styles.eventBtn}>[ NAVIGATE ]</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>[ MEMORY_BANK ]</h2>
        <div className={styles.galleryGrid}>
          {['🌃', '💜', '✨', '🎆', '💫', '🌙'].map((emoji, i) => (
            <div key={i} className={styles.galleryItem}><span>{emoji}</span></div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>[ CONFIRM_ACCESS ]</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="username_" className={styles.rsvpInput} />
          <input type="tel" placeholder="contact_" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">status_</option>
            <option value="yes">CONFIRMED</option>
            <option value="no">DECLINED</option>
          </select>
          <button type="submit" className={styles.rsvpBtn}>[ SUBMIT ]</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>[ TRANSFER_CREDITS ]</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <h3>BCA_BANK</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Maya Sari</p>
            <button className={styles.giftCopy} onClick={() => copyText('1234567890', 'bca')}>
              {copied === 'bca' ? 'COPIED' : 'COPY'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <h3>MANDIRI_BANK</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Ryan Wijaya</p>
            <button className={styles.giftCopy} onClick={() => copyText('0987654321', 'mandiri')}>
              {copied === 'mandiri' ? 'COPIED' : 'COPY'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>[ MESSAGE_LOG ]</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input type="text" placeholder="sender_" value={newWish.name}
            onChange={(e) => setNewWish({...newWish, name: e.target.value})}
            className={styles.wishInput} />
          <textarea placeholder="message_" value={newWish.message}
            onChange={(e) => setNewWish({...newWish, message: e.target.value})}
            className={styles.wishTextarea}></textarea>
          <button type="submit" className={styles.wishBtn}>[ SEND ]</button>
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
          <h2>// END_TRANSMISSION //</h2>
          <p>Your presence means everything to us. See you in the future.</p>
          <div className={styles.closingNames}>RYAN // MAYA</div>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>Powered by UndanganKu</p>
        <p>Template: Neon City © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="neon-city"
        templateName="Neon City"
        price={379000}
        originalPrice={759000}
      />
    </div>
  );
}
