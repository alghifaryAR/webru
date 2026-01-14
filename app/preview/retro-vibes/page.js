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
  const [wishes, setWishes] = useState([
    { name: 'Tommy S.', message: 'Congrats bros! Wishing you all the best! 🕹️', time: '2h ago', emoji: '🎮' },
    { name: 'Lisa M.', message: 'So happy for you two lovebirds! 💕', time: '4h ago', emoji: '📼' },
    { name: 'David K.', message: 'Party time! Cant wait to celebrate! 🎉', time: '1d ago', emoji: '🎸' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [copied, setCopied] = useState('');

  const weddingDate = new Date('2025-05-17T10:00:00');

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
      const emojis = ['🎮', '📼', '🎸', '🕹️', '📟', '💾'];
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
        <div className={styles.coverScanlines}></div>
        <div className={styles.coverCard}>
          <div className={styles.coverPixelBorder}></div>
          <span className={styles.coverLabel}>[ INSERT COIN TO START ]</span>
          <div className={styles.coverTitle}>
            <span className={styles.coverName}>BUDI</span>
            <span className={styles.coverHeart}>♥</span>
            <span className={styles.coverName}>SARI</span>
          </div>
          <p className={styles.coverDate}>LVL UP: 17.05.2025</p>
          <p className={styles.coverGuest}>
            PLAYER:<br/>
            <strong>SPECIAL GUEST</strong>
          </p>
          <button 
            className={styles.coverBtn}
            onClick={() => setIsOpen(true)}
          >
            ▶ PRESS START
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.template}>
      <div className={styles.scanlines}></div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroBadge}>★ WEDDING QUEST ★</span>
          <h1 className={styles.heroTitle}>
            <span>BUDI</span>
            <span className={styles.heroHeart}>♥</span>
            <span>SARI</span>
          </h1>
          <p className={styles.heroDate}>SAVE DATE: 17 MEI 2025</p>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.heroFrame}>
            <span className={styles.heroEmoji}>👾</span>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.quoteBox}>
          <span className={styles.quotePixel}>◆</span>
          <p>"Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri."</p>
          <span className={styles.quoteRef}>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>⏱ COUNTDOWN ⏱</h2>
        <div className={styles.countdownGrid}>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{days}</span>
            <span className={styles.countdownLabel}>DAYS</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{hours}</span>
            <span className={styles.countdownLabel}>HRS</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{minutes}</span>
            <span className={styles.countdownLabel}>MIN</span>
          </div>
          <span className={styles.countdownSep}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countdownNum}>{seconds}</span>
            <span className={styles.countdownLabel}>SEC</span>
          </div>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>👾 THE PLAYERS 👾</h2>
        
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.coupleAvatar}>
              <span>👰</span>
            </div>
            <span className={styles.coupleLabel}>PLAYER 1</span>
            <h3>Sari Wulandari</h3>
            <p>Putri dari Bpk. Agus & Ibu Tuti</p>
          </div>

          <div className={styles.coupleVs}>VS</div>

          <div className={styles.coupleCard}>
            <div className={styles.coupleAvatar}>
              <span>🤵</span>
            </div>
            <span className={styles.coupleLabel}>PLAYER 2</span>
            <h3>Budi Santoso</h3>
            <p>Putra dari Bpk. Joko & Ibu Sri</p>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <h2 className={styles.sectionTitle}>📖 OUR STORY 📖</h2>

        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyLevel}>LVL 1</div>
            <div className={styles.storyContent}>
              <h3>🎮 First Meet</h3>
              <p>Ketemu di warnet, sama-sama main game online. Ternyata jodoh!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyLevel}>LVL 2</div>
            <div className={styles.storyContent}>
              <h3>💬 Getting Closer</h3>
              <p>Dari temen main game, jadi sering chat dan hangout bareng.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyLevel}>LVL 3</div>
            <div className={styles.storyContent}>
              <h3>💑 Co-op Mode</h3>
              <p>Resmi jadi couple! Sekarang main game-nya selalu co-op mode.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyLevel}>BOSS</div>
            <div className={styles.storyContent}>
              <h3>💍 Final Boss</h3>
              <p>Level terakhir: MENIKAH! Dan kita butuh party members: KAMU!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <h2 className={styles.sectionTitle}>📍 MISSION LOCATION 📍</h2>

        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>💍</span>
            <h3>MISSION 1: AKAD</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 17 Mei 2025</p>
              <p>⏰ 08:00 - 10:00 WIB</p>
              <p>📍 Masjid Al-Ikhlas</p>
            </div>
            <a href="#" className={styles.eventBtn}>🗺️ VIEW MAP</a>
          </div>

          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>MISSION 2: PARTY</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 17 Mei 2025</p>
              <p>⏰ 11:00 - 14:00 WIB</p>
              <p>📍 Gedung Serbaguna</p>
            </div>
            <a href="#" className={styles.eventBtn}>🗺️ VIEW MAP</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <h2 className={styles.sectionTitle}>📸 GALLERY 📸</h2>
        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <span>{['🎮', '👾', '🕹️', '📼', '💾', '📟'][item - 1]}</span>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>📝 JOIN PARTY 📝</h2>
        <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="ENTER NAME" className={styles.rsvpInput} />
          <input type="tel" placeholder="ENTER PHONE" className={styles.rsvpInput} />
          <select className={styles.rsvpSelect}>
            <option value="">SELECT STATUS</option>
            <option value="yes">✓ ATTENDING</option>
            <option value="no">✗ NOT ATTENDING</option>
          </select>
          <input type="number" placeholder="PARTY SIZE" min="1" max="3" className={styles.rsvpInput} />
          <button type="submit" className={styles.rsvpBtn}>▶ CONFIRM</button>
        </form>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 POWER-UPS 🎁</h2>
        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>BCA</h3>
            <p className={styles.giftNum}>1234567890</p>
            <p className={styles.giftName}>a.n. Sari Wulandari</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('1234567890', 'bca')}
            >
              {copied === 'bca' ? 'COPIED!' : 'COPY'}
            </button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>MANDIRI</h3>
            <p className={styles.giftNum}>0987654321</p>
            <p className={styles.giftName}>a.n. Budi Santoso</p>
            <button 
              className={styles.giftCopy}
              onClick={() => copyText('0987654321', 'mandiri')}
            >
              {copied === 'mandiri' ? 'COPIED!' : 'COPY'}
            </button>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💬 MESSAGES 💬</h2>
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text"
            placeholder="YOUR NAME"
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.wishInput}
          />
          <textarea 
            placeholder="YOUR MESSAGE..."
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishBtn}>▶ SEND</button>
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
          <span className={styles.closingIcon}>🎮</span>
          <h2>GAME OVER... I MEAN, THANK YOU!</h2>
          <p>Kehadiranmu adalah power-up terbaik untuk hari spesial kami!</p>
          <div className={styles.closingNames}>BUDI ♥ SARI</div>
          <p className={styles.closingQuote}>"Two players, one life, infinite love"</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 🎮 by UndanganKu</p>
        <p>Template: Retro Vibes © 2024</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="retro-vibes"
        templateName="Retro Vibes"
        price={279000}
        originalPrice={559000}
      />
    </div>
  );
}
