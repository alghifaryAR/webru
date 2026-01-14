'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function MinimalistWhiteTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Sarah & Tom', message: 'Congratulations on your wedding! May your love grow stronger every day. 🤍', time: '1h ago' },
    { name: 'The Johnsons', message: 'Wishing you a lifetime of love, laughter, and happiness together!', time: '4h ago' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });
  const [attendance, setAttendance] = useState('');

  const weddingDate = new Date('2024-12-30T14:00:00');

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
    <div className={styles.template}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.invitation}>You are cordially invited to the wedding of</p>
          
          <div className={styles.names}>
            <span className={styles.name}>Maya</span>
            <span className={styles.and}>&</span>
            <span className={styles.name}>Leo</span>
          </div>

          <div className={styles.dateBox}>
            <span>30</span>
            <div className={styles.dateDivider}></div>
            <span>12</span>
            <div className={styles.dateDivider}></div>
            <span>24</span>
          </div>

          <button 
            className={styles.audioBtn}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '◼ Pause' : '▶ Play Music'}
          </button>
        </div>

        <div className={styles.scrollIndicator}>
          <span>Scroll</span>
          <div className={styles.scrollLine}></div>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <div className={styles.container}>
          <div className={styles.coupleGrid}>
            <div className={styles.person}>
              <div className={styles.photoFrame}>
                <div className={styles.photo}>👰🏻‍♀️</div>
              </div>
              <h3>Maya Sari Wijaya</h3>
              <p>Daughter of Mr. & Mrs. Wijaya</p>
            </div>

            <div className={styles.divider}>
              <span className={styles.heart}>♡</span>
            </div>

            <div className={styles.person}>
              <div className={styles.photoFrame}>
                <div className={styles.photo}>🤵🏻</div>
              </div>
              <h3>Leonardo Putra</h3>
              <p>Son of Mr. & Mrs. Putra</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className={styles.quote}>
        <div className={styles.container}>
          <blockquote>
            "Two hearts, one love, one life together."
          </blockquote>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <div className={styles.container}>
          <h2>Counting the days</h2>
          
          <div className={styles.timer}>
            <div className={styles.timerItem}>
              <span className={styles.timerNumber}>{days}</span>
              <span className={styles.timerLabel}>days</span>
            </div>
            <div className={styles.timerItem}>
              <span className={styles.timerNumber}>{hours}</span>
              <span className={styles.timerLabel}>hours</span>
            </div>
            <div className={styles.timerItem}>
              <span className={styles.timerNumber}>{minutes}</span>
              <span className={styles.timerLabel}>minutes</span>
            </div>
            <div className={styles.timerItem}>
              <span className={styles.timerNumber}>{seconds}</span>
              <span className={styles.timerLabel}>seconds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <div className={styles.container}>
          <h2>Wedding Day</h2>

          <div className={styles.eventGrid}>
            <div className={styles.event}>
              <span className={styles.eventIcon}>💒</span>
              <h3>Ceremony</h3>
              <p className={styles.eventTime}>02:00 PM</p>
              <p className={styles.eventVenue}>Chapel of Love</p>
              <p className={styles.eventAddress}>
                123 Garden Street<br/>
                Jakarta Selatan
              </p>
              <a href="#" className={styles.mapLink}>View on Maps →</a>
            </div>

            <div className={styles.eventDivider}></div>

            <div className={styles.event}>
              <span className={styles.eventIcon}>🍾</span>
              <h3>Reception</h3>
              <p className={styles.eventTime}>05:00 PM</p>
              <p className={styles.eventVenue}>The Grand Garden</p>
              <p className={styles.eventAddress}>
                456 Sunset Boulevard<br/>
                Jakarta Selatan
              </p>
              <a href="#" className={styles.mapLink}>View on Maps →</a>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <div className={styles.container}>
          <h2>Our Moments</h2>

          <div className={styles.galleryGrid}>
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className={styles.galleryItem}>
                <div className={styles.galleryPlaceholder}>
                  <span>🤍</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.container}>
          <h2>Our Story</h2>

          <div className={styles.storyGrid}>
            <div className={styles.storyItem}>
              <span className={styles.storyDate}>2019</span>
              <h3>First Meeting</h3>
              <p>We met at a coffee shop in the city. A simple hello led to hours of conversation.</p>
            </div>
            <div className={styles.storyItem}>
              <span className={styles.storyDate}>2020</span>
              <h3>First Date</h3>
              <p>Our first official date was at a rooftop restaurant with city lights below.</p>
            </div>
            <div className={styles.storyItem}>
              <span className={styles.storyDate}>2023</span>
              <h3>The Proposal</h3>
              <p>Under the stars at our favorite beach, he asked the question. She said yes.</p>
            </div>
            <div className={styles.storyItem}>
              <span className={styles.storyDate}>2024</span>
              <h3>Getting Married</h3>
              <p>The beginning of our forever. We can't wait to celebrate with you!</p>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <div className={styles.container}>
          <h2>RSVP</h2>
          <p className={styles.rsvpDesc}>Please let us know if you'll be joining us</p>

          <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Your Name" 
              className={styles.input}
            />
            <input 
              type="email" 
              placeholder="Email Address" 
              className={styles.input}
            />
            
            <div className={styles.attendanceOptions}>
              <button 
                type="button"
                className={`${styles.attendanceBtn} ${attendance === 'yes' ? styles.active : ''}`}
                onClick={() => setAttendance('yes')}
              >
                ✓ Joyfully Accept
              </button>
              <button 
                type="button"
                className={`${styles.attendanceBtn} ${attendance === 'no' ? styles.active : ''}`}
                onClick={() => setAttendance('no')}
              >
                ✗ Regretfully Decline
              </button>
            </div>

            <input 
              type="number" 
              placeholder="Number of Guests" 
              min="1" 
              max="5"
              className={styles.input}
            />
            
            <button type="submit" className={styles.submitBtn}>
              Send Response
            </button>
          </form>
        </div>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <div className={styles.container}>
          <h2>Gift Registry</h2>
          <p className={styles.giftDesc}>
            Your presence is the greatest gift. However, if you wish to give, we've set up these options:
          </p>

          <div className={styles.giftGrid}>
            <div className={styles.giftCard}>
              <span className={styles.giftIcon}>🏦</span>
              <h3>Bank BCA</h3>
              <p className={styles.accountNum}>1234567890</p>
              <p className={styles.accountName}>Maya Sari Wijaya</p>
              <button className={styles.copyBtn}>Copy</button>
            </div>
            <div className={styles.giftCard}>
              <span className={styles.giftIcon}>🏦</span>
              <h3>Bank Mandiri</h3>
              <p className={styles.accountNum}>0987654321</p>
              <p className={styles.accountName}>Leonardo Putra</p>
              <button className={styles.copyBtn}>Copy</button>
            </div>
          </div>

          <div className={styles.address}>
            <h3>📦 Shipping Address</h3>
            <p>
              Apartemen Sudirman Park<br/>
              Tower A, Unit 2102<br/>
              Jakarta Pusat, 10220
            </p>
          </div>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <div className={styles.container}>
          <h2>Wishes</h2>

          <form className={styles.wishForm} onSubmit={handleSubmitWish}>
            <input 
              type="text" 
              placeholder="Your Name"
              value={newWish.name}
              onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
              className={styles.input}
            />
            <textarea 
              placeholder="Leave your wishes for the couple..."
              value={newWish.message}
              onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
              className={styles.textarea}
            ></textarea>
            <button type="submit" className={styles.sendBtn}>
              Send →
            </button>
          </form>

          <div className={styles.wishList}>
            {wishes.map((wish, index) => (
              <div key={index} className={styles.wishItem}>
                <div className={styles.wishMeta}>
                  <span className={styles.wishName}>{wish.name}</span>
                  <span className={styles.wishTime}>{wish.time}</span>
                </div>
                <p className={styles.wishMessage}>{wish.message}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.container}>
          <p className={styles.thanks}>Thank you for being part of our story</p>
          <div className={styles.closingNames}>
            Maya & Leo
          </div>
          <p className={styles.closingDate}>30.12.2024</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 🤍 by UndanganKu</p>
        <p>Minimalist White Template</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="minimalist-white"
        templateName="Minimalist White"
        price={249000}
        originalPrice={499000}
      />
    </div>
  );
}
