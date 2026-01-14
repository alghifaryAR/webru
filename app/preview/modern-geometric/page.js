'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function ModernGeometricTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [wishes, setWishes] = useState([
    { name: 'Kevin & Lisa', message: 'Congrats! Wishing you both endless love and happiness! 🎉', time: '1h ago' },
    { name: 'The Andersons', message: 'So happy for you two! May your journey be filled with joy!', time: '3h ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const weddingDate = new Date('2025-01-15T16:00:00');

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

  return (
    <div className={`${styles.template} ${darkMode ? styles.dark : styles.light}`}>
      {/* Floating Shapes */}
      <div className={styles.shapes}>
        <div className={`${styles.shape} ${styles.triangle}`}></div>
        <div className={`${styles.shape} ${styles.circle}`}></div>
        <div className={`${styles.shape} ${styles.square}`}></div>
        <div className={`${styles.shape} ${styles.hexagon}`}></div>
      </div>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.topBar}>
            <button 
              className={styles.modeBtn}
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>
            <button 
              className={styles.audioBtn}
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? '🔊' : '🔇'}
            </button>
          </div>

          <div className={styles.badge}>WEDDING INVITATION</div>
          
          <div className={styles.names}>
            <span className={styles.firstName}>FARAH</span>
            <div className={styles.ampersandBox}>
              <span>&</span>
            </div>
            <span className={styles.secondName}>DION</span>
          </div>

          <div className={styles.dateDisplay}>
            <div className={styles.dateBlock}>
              <span>15</span>
              <span>JAN</span>
            </div>
            <div className={styles.dateDivider}></div>
            <div className={styles.dateBlock}>
              <span>2025</span>
              <span>SAT</span>
            </div>
          </div>

          <div className={styles.scrollCta}>
            <span>SCROLL TO EXPLORE</span>
            <div className={styles.scrollLine}></div>
          </div>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <div className={styles.sectionTag}>THE COUPLE</div>
        
        <div className={styles.coupleGrid}>
          <div className={styles.coupleCard}>
            <div className={styles.hexPhoto}>
              <span>👰🏻</span>
            </div>
            <h3>FARAH AMANDA</h3>
            <p className={styles.role}>The Bride</p>
            <p className={styles.parentInfo}>
              Daughter of<br/>
              Mr. Rudi Hartono &<br/>
              Mrs. Siti Aminah
            </p>
            <a href="#" className={styles.socialLink}>@farahamanda</a>
          </div>

          <div className={styles.andSymbol}>
            <div className={styles.andBox}>&</div>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.hexPhoto}>
              <span>🤵🏻</span>
            </div>
            <h3>DION SATRIA</h3>
            <p className={styles.role}>The Groom</p>
            <p className={styles.parentInfo}>
              Son of<br/>
              Mr. Budi Satria &<br/>
              Mrs. Dewi Lestari
            </p>
            <a href="#" className={styles.socialLink}>@dionsatria</a>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <div className={styles.sectionTag}>COUNTDOWN</div>
        
        <div className={styles.countdownGrid}>
          <div className={styles.countItem}>
            <div className={styles.countBox}>
              <span className={styles.countNum}>{days}</span>
            </div>
            <span className={styles.countLabel}>DAYS</span>
          </div>
          <div className={styles.countSep}>:</div>
          <div className={styles.countItem}>
            <div className={styles.countBox}>
              <span className={styles.countNum}>{hours}</span>
            </div>
            <span className={styles.countLabel}>HOURS</span>
          </div>
          <div className={styles.countSep}>:</div>
          <div className={styles.countItem}>
            <div className={styles.countBox}>
              <span className={styles.countNum}>{minutes}</span>
            </div>
            <span className={styles.countLabel}>MINS</span>
          </div>
          <div className={styles.countSep}>:</div>
          <div className={styles.countItem}>
            <div className={styles.countBox}>
              <span className={styles.countNum}>{seconds}</span>
            </div>
            <span className={styles.countLabel}>SECS</span>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <div className={styles.sectionTag}>SAVE THE DATE</div>
        
        <div className={styles.eventGrid}>
          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>💒</div>
            <h3>CEREMONY</h3>
            <div className={styles.eventInfo}>
              <p className={styles.eventTime}>04:00 PM</p>
              <p className={styles.eventDate}>Saturday, January 15th 2025</p>
              <p className={styles.eventVenue}>Grand Chapel</p>
              <p className={styles.eventAddress}>123 Wedding Avenue, Jakarta</p>
            </div>
            <a href="#" className={styles.mapLink}>
              <span>📍</span> GET DIRECTIONS
            </a>
          </div>

          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>🎉</div>
            <h3>RECEPTION</h3>
            <div className={styles.eventInfo}>
              <p className={styles.eventTime}>07:00 PM</p>
              <p className={styles.eventDate}>Saturday, January 15th 2025</p>
              <p className={styles.eventVenue}>The Grand Ballroom</p>
              <p className={styles.eventAddress}>456 Celebration Street, Jakarta</p>
            </div>
            <a href="#" className={styles.mapLink}>
              <span>📍</span> GET DIRECTIONS
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <div className={styles.sectionTag}>OUR GALLERY</div>
        
        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div 
              key={item} 
              className={`${styles.galleryItem} ${item === 1 || item === 8 ? styles.large : ''}`}
            >
              <div className={styles.galleryPlaceholder}>
                <span>◆</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.sectionTag}>OUR STORY</div>
        
        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2019</div>
            <div className={styles.storyLine}></div>
            <div className={styles.storyContent}>
              <h3>FIRST MEETING</h3>
              <p>We met at a tech conference. Two strangers bonding over coffee and coding.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2020</div>
            <div className={styles.storyLine}></div>
            <div className={styles.storyContent}>
              <h3>FIRST DATE</h3>
              <p>A rooftop dinner with city views. The night we knew this was something special.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2023</div>
            <div className={styles.storyLine}></div>
            <div className={styles.storyContent}>
              <h3>THE PROPOSAL</h3>
              <p>Under the Northern Lights in Iceland, he asked. She said YES!</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2025</div>
            <div className={styles.storyLine}></div>
            <div className={styles.storyContent}>
              <h3>FOREVER BEGINS</h3>
              <p>Ready to start our lifetime adventure together.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <div className={styles.rsvpBox}>
          <div className={styles.sectionTag}>RSVP</div>
          <p className={styles.rsvpText}>We would be honored to have you celebrate with us</p>
          
          <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.inputGroup}>
              <input type="text" placeholder="FULL NAME" className={styles.input} />
            </div>
            <div className={styles.inputGroup}>
              <input type="email" placeholder="EMAIL ADDRESS" className={styles.input} />
            </div>
            <div className={styles.inputRow}>
              <select className={styles.select}>
                <option value="">ATTENDING?</option>
                <option value="yes">YES, I'LL BE THERE</option>
                <option value="no">SORRY, CAN'T MAKE IT</option>
              </select>
              <input type="number" placeholder="# GUESTS" min="1" max="5" className={styles.input} />
            </div>
            <button type="submit" className={styles.submitBtn}>
              CONFIRM ATTENDANCE →
            </button>
          </form>
        </div>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <div className={styles.sectionTag}>WEDDING GIFT</div>
        <p className={styles.giftText}>
          Your presence is the greatest gift. But if you wish to celebrate us with a gift:
        </p>
        
        <div className={styles.giftCards}>
          <div className={styles.giftCard}>
            <span className={styles.bankIcon}>🏦</span>
            <h4>BANK BCA</h4>
            <p className={styles.accountNum}>1234567890</p>
            <p className={styles.accountName}>Farah Amanda</p>
            <button className={styles.copyBtn}>COPY</button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.bankIcon}>🏦</span>
            <h4>BANK MANDIRI</h4>
            <p className={styles.accountNum}>0987654321</p>
            <p className={styles.accountName}>Dion Satria</p>
            <button className={styles.copyBtn}>COPY</button>
          </div>
        </div>

        <div className={styles.addressBox}>
          <h4>📦 SHIPPING ADDRESS</h4>
          <p>
            Apartment Sky Gardens<br/>
            Tower A, Unit 2505<br/>
            Jakarta 12920
          </p>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <div className={styles.sectionTag}>WISHES</div>
        
        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text" 
            placeholder="YOUR NAME"
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.input}
          />
          <textarea 
            placeholder="YOUR MESSAGE..."
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.textarea}
          ></textarea>
          <button type="submit" className={styles.sendBtn}>
            SEND MESSAGE →
          </button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
                <span className={styles.wishName}>{wish.name}</span>
                <span className={styles.wishTime}>{wish.time}</span>
              </div>
              <p className={styles.wishMsg}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.closingContent}>
          <p className={styles.closingText}>THANK YOU</p>
          <div className={styles.closingNames}>
            FARAH & DION
          </div>
          <p className={styles.closingDate}>15.01.2025</p>
          <div className={styles.closingShape}>◆</div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with ◆ by UndanganKu</p>
        <p>Modern Geometric Template</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="modern-geometric"
        templateName="Modern Geometric"
        price={279000}
        originalPrice={559000}
      />
    </div>
  );
}
