'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function MidnightGrooveTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Kevin Wijaya', message: 'Selamat bro! Akhirnya jadian juga 😂 Semoga langgeng!', time: '30m ago', emoji: '🎸' },
    { name: 'Citra Dewi', message: 'OMG finally!! Happy for you both! 💜', time: '2h ago', emoji: '🌙' },
    { name: 'Reza Pratama', message: 'Congrats! Party time! 🎉', time: '5h ago', emoji: '⚡' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-04-12T19:00:00');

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
      const emojis = ['🌙', '⚡', '💜', '✨', '🔮', '🎵'];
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
        <div className={styles.coverGlow}></div>
        <div className={styles.coverCard}>
          <div className={styles.coverIcon}>💌</div>
          <span className={styles.coverBadge}>YOU'RE INVITED TO</span>
          <h1 className={styles.coverTitle}>
            <span>ARYA</span>
            <span className={styles.coverX}>×</span>
            <span>NADIA</span>
          </h1>
          <p className={styles.coverTagline}>WEDDING PARTY</p>
          <div className={styles.coverDate}>
            <span>12</span>
            <span className={styles.coverMonth}>APR</span>
            <span>2025</span>
          </div>
          <p className={styles.coverTo}>
            Dear,<br/><strong>Special Guest</strong>
          </p>
          <button 
            className={styles.coverBtn}
            onClick={() => setIsOpen(true)}
          >
            <span>OPEN INVITATION</span>
            <span className={styles.coverArrow}>→</span>
          </button>
        </div>
        <div className={styles.coverStars}>
          {[...Array(20)].map((_, i) => (
            <span 
              key={i} 
              className={styles.star}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`
              }}
            >✦</span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      {/* Music Toggle */}
      <button 
        className={styles.musicBtn}
        onClick={() => setIsPlaying(!isPlaying)}
      >
        {isPlaying ? '🔊' : '🔇'}
      </button>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroGlow}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>THE WEDDING CELEBRATION</span>
          <h1 className={styles.heroTitle}>
            <span className={styles.heroName}>ARYA</span>
            <span className={styles.heroAnd}>&</span>
            <span className={styles.heroName}>NADIA</span>
          </h1>
          <p className={styles.heroDate}>SATURDAY, 12 APRIL 2025 • JAKARTA</p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroFrame}>
            <span className={styles.heroEmoji}>🌙</span>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>
          <span className={styles.titleGlow}></span>
          COUNTDOWN
        </h2>
        <div className={styles.countdownGrid}>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNum}>{days}</span>
            <span className={styles.countdownLabel}>DAYS</span>
          </div>
          <div className={styles.countdownSep}>:</div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNum}>{hours}</span>
            <span className={styles.countdownLabel}>HOURS</span>
          </div>
          <div className={styles.countdownSep}>:</div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNum}>{minutes}</span>
            <span className={styles.countdownLabel}>MINS</span>
          </div>
          <div className={styles.countdownSep}>:</div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNum}>{seconds}</span>
            <span className={styles.countdownLabel}>SECS</span>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.quoteInner}>
          <span className={styles.quoteIcon}>"</span>
          <p>
            Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
            pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan.
          </p>
          <span className={styles.quoteRef}>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>THE COUPLE</h2>
        
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span>👰</span>
            </div>
            <span className={styles.coupleLabel}>THE BRIDE</span>
            <h3>Nadia Kusuma</h3>
            <p>Putri dari Bpk. Hendra & Ibu Maya</p>
            <a href="#" className={styles.coupleSocial}>@nadia.k ↗</a>
          </div>

          <div className={styles.coupleHeart}>
            <span>💜</span>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.couplePhoto}>
              <span>🤵</span>
            </div>
            <span className={styles.coupleLabel}>THE GROOM</span>
            <h3>Arya Pratama</h3>
            <p>Putra dari Bpk. Surya & Ibu Rani</p>
            <a href="#" className={styles.coupleSocial}>@arya.p ↗</a>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <h2 className={styles.sectionTitle}>OUR STORY</h2>

        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2019</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>🎵</span>
              <h3>First Meet</h3>
              <p>Ketemu di konser band favorit. Sama-sama suka musik indie!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2020</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>☕</span>
              <h3>Getting Closer</h3>
              <p>Mulai sering hangout, nonton film bareng, dan jadi bestie.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2021</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>💜</span>
              <h3>Official!</h3>
              <p>Di rooftop cafe favorit, Arya bilang "Mau jadi pacar aku?"</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2024</div>
            <div className={styles.storyCard}>
              <span className={styles.storyIcon}>💍</span>
              <h3>The Proposal</h3>
              <p>Di konser yang sama kayak pertama ketemu. She said YES!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>SAVE THE DATE</h2>

        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>AKAD NIKAH</h3>
            <div className={styles.eventDetails}>
              <p>📅 Sabtu, 12 April 2025</p>
              <p>⏰ 08:00 - 10:00 WIB</p>
              <p>📍 Masjid Raya Pondok Indah</p>
              <p className={styles.eventAddr}>Jl. Metro Pondok Indah, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.eventBtn}>OPEN MAPS →</a>
          </div>

          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>RECEPTION</h3>
            <div className={styles.eventDetails}>
              <p>📅 Sabtu, 12 April 2025</p>
              <p>⏰ 19:00 - 22:00 WIB</p>
              <p>📍 Fairmont Jakarta</p>
              <p className={styles.eventAddr}>Jl. Asia Afrika No.8, Jakarta Pusat</p>
            </div>
            <a href="#" className={styles.eventBtn}>OPEN MAPS →</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>GALLERY</h2>

        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <span>{['🌙', '💜', '✨', '📸', '🔮', '⚡'][item - 1]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>RSVP</h2>
        
        <p className={styles.rsvpDesc}>
          Let us know if you can make it! 🙏
        </p>

        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Your Name" className={styles.rsvpInput} />
          <input type="tel" placeholder="WhatsApp Number" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">Will you attend?</option>
            <option value="yes">✓ Yes, I'll be there!</option>
            <option value="no">✗ Sorry, can't make it</option>
          </select>
          <input type="number" placeholder="Number of Guests" min="1" max="3" className={styles.rsvpInput} />
          <button type="submit" className={styles.rsvpBtn}>CONFIRM RSVP ✦</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>WEDDING GIFT</h2>

        <p className={styles.giftDesc}>
          Your presence is the greatest gift! But if you wish to give more:
        </p>

        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BCA</h3>
            <p className={styles.giftAccount}>1234 5678 9012</p>
            <p className={styles.giftName}>a.n. Nadia Kusuma</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('123456789012', 'bca')}
            >
              {copied === 'bca' ? 'COPIED ✓' : 'COPY'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank Mandiri</h3>
            <p className={styles.giftAccount}>9876 5432 1098</p>
            <p className={styles.giftName}>a.n. Arya Pratama</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('987654321098', 'mandiri')}
            >
              {copied === 'mandiri' ? 'COPIED ✓' : 'COPY'}
            </button>
          </div>
        </div>

        <div className={styles.giftAddress}>
          <span className={styles.giftIcon}>📦</span>
          <h3>Send a Gift</h3>
          <p>Jl. Kemang Selatan No. 12<br/>Jakarta Selatan, 12560</p>
          <button 
            className={styles.giftCopy}
            onClick={() => copyText('Jl. Kemang Selatan No. 12, Jakarta Selatan, 12560', 'addr')}
          >
            {copied === 'addr' ? 'COPIED ✓' : 'COPY ADDRESS'}
          </button>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>SEND WISHES</h2>

        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text"
            placeholder="Your Name"
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.wishInput}
          />
          <textarea 
            placeholder="Write your wishes..."
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishBtn}>SEND MESSAGE ✦</button>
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
          <span className={styles.closingIcon}>🙏</span>
          <h2>THANK YOU</h2>
          <p>
            It would be our honor to have you celebrate with us 
            on our special day.
          </p>
          <div className={styles.closingNames}>
            <span>ARYA & NADIA</span>
          </div>
          <p className={styles.closingQuote}>
            "Two souls, one heart, forever together"
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 💜 by UndanganKu</p>
        <p>Template: Midnight Groove © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="midnight-groove"
        templateName="Midnight Groove"
        price={349000}
        originalPrice={699000}
      />
    </div>
  );
}
