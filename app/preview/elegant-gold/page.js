'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function ElegantGoldTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Keluarga Besar Wijaya', message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga sakinah mawaddah warahmah. Barakallahu lakuma 💛', time: '3 jam lalu' },
    { name: 'Retno Kusumawati', message: 'Happy wedding! Semoga langgeng hingga ke Jannah. Love you both! 💍', time: '6 jam lalu' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const weddingDate = new Date('2024-12-28T09:00:00');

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
      setWishes([{ ...newWish, time: 'Baru saja' }, ...wishes]);
      setNewWish({ name: '', message: '' });
    }
  };

  return (
    <div className={styles.template}>
      {/* Sparkles */}
      <div className={styles.sparkles}>
        {[...Array(25)].map((_, i) => (
          <div key={i} className={styles.sparkle} style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}>✦</div>
        ))}
      </div>

      {/* Opening */}
      <section className={styles.opening}>
        <div className={styles.openingFrame}>
          <div className={styles.openingOrnament}>❧</div>
          <span className={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</span>
          <p className={styles.openingText}>
            Assalamualaikum Warahmatullahi Wabarakatuh<br/><br/>
            Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud 
            menyelenggarakan acara pernikahan putra-putri kami
          </p>
          <div className={styles.openingOrnament}>❧</div>
        </div>
      </section>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroFrame}>
          <div className={styles.cornerTL}>◆</div>
          <div className={styles.cornerTR}>◆</div>
          <div className={styles.cornerBL}>◆</div>
          <div className={styles.cornerBR}>◆</div>
          
          <span className={styles.saveTheDate}>SAVE THE DATE</span>
          
          <div className={styles.coupleName}>
            <span className={styles.bride}>Dian</span>
            <div className={styles.ampersandWrapper}>
              <span className={styles.ampersand}>&</span>
            </div>
            <span className={styles.groom}>Reza</span>
          </div>

          <div className={styles.weddingDate}>
            <span className={styles.dateDay}>28</span>
            <div className={styles.dateDetails}>
              <span>Desember</span>
              <span>2024</span>
            </div>
          </div>

          <button 
            className={styles.musicBtn}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '♪ ON' : '♪ OFF'}
          </button>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.couple}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>The Bride & Groom</h2>
          <div className={styles.ornamentLine}></div>
        </div>

        <div className={styles.coupleCards}>
          <div className={styles.coupleCard}>
            <div className={styles.frameOrnate}>
              <div className={styles.photoCircle}>
                <span>👰🏻</span>
              </div>
            </div>
            <h3>Dian Permata Sari, S.Kom</h3>
            <p className={styles.childOf}>
              Putri dari<br/>
              <strong>Bapak Ir. Hartono Wijaya</strong><br/>
              <strong>Ibu Dr. Sri Mulyani</strong>
            </p>
            <a href="#" className={styles.socialBtn}>@dianpermata</a>
          </div>

          <div className={styles.coupleAnd}>
            <span className={styles.goldAmpersand}>&</span>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.frameOrnate}>
              <div className={styles.photoCircle}>
                <span>🤵🏻</span>
              </div>
            </div>
            <h3>Reza Mahendra Putra, S.E., M.M.</h3>
            <p className={styles.childOf}>
              Putra dari<br/>
              <strong>Bapak H. Ahmad Mahendra</strong><br/>
              <strong>Ibu Hj. Ratna Dewi</strong>
            </p>
            <a href="#" className={styles.socialBtn}>@rezamahendra</a>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2>Counting Down To</h2>
        <p>Our Special Day</p>

        <div className={styles.countdownBoxes}>
          <div className={styles.countdownBox}>
            <span className={styles.countNum}>{days}</span>
            <span className={styles.countLabel}>Days</span>
          </div>
          <span className={styles.countSeparator}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countNum}>{hours}</span>
            <span className={styles.countLabel}>Hours</span>
          </div>
          <span className={styles.countSeparator}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countNum}>{minutes}</span>
            <span className={styles.countLabel}>Minutes</span>
          </div>
          <span className={styles.countSeparator}>:</span>
          <div className={styles.countdownBox}>
            <span className={styles.countNum}>{seconds}</span>
            <span className={styles.countLabel}>Seconds</span>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>Wedding Events</h2>
          <div className={styles.ornamentLine}></div>
        </div>

        <div className={styles.eventCards}>
          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>💒</div>
            <h3>Holy Matrimony</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 28 Desember 2024</p>
              <p>⏰ 09:00 - 11:00 WIB</p>
              <p>📍 Gereja St. Theresia</p>
              <p className={styles.eventAddress}>Jl. Menteng Raya No. 25, Jakarta Pusat</p>
            </div>
            <a href="#" className={styles.locationBtn}>
              📍 Open Maps
            </a>
          </div>

          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>🥂</div>
            <h3>Wedding Reception</h3>
            <div className={styles.eventInfo}>
              <p>📅 Sabtu, 28 Desember 2024</p>
              <p>⏰ 18:00 - 21:00 WIB</p>
              <p>📍 The Ritz-Carlton Jakarta</p>
              <p className={styles.eventAddress}>Jl. DR. Ide Anak Agung Gde Agung, Mega Kuningan</p>
            </div>
            <a href="#" className={styles.locationBtn}>
              📍 Open Maps
            </a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>Our Moments</h2>
          <div className={styles.ornamentLine}></div>
        </div>

        <div className={styles.galleryMasonry}>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div 
              key={item} 
              className={`${styles.galleryImage} ${item % 3 === 0 ? styles.tall : ''}`}
            >
              <div className={styles.galleryPlaceholder}>
                <span>💛</span>
                <span>Photo {item}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Love Story */}
      <section className={styles.loveStory}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>Our Love Story</h2>
          <div className={styles.ornamentLine}></div>
        </div>

        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2018</div>
            <div className={styles.storyContent}>
              <h3>First Encounter ✨</h3>
              <p>We first met at a business conference in Singapore. A chance meeting that would change our lives forever.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2019</div>
            <div className={styles.storyContent}>
              <h3>Getting Closer 💕</h3>
              <p>After months of working together on a project, we realized there was something special between us.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2020</div>
            <div className={styles.storyContent}>
              <h3>Together 💑</h3>
              <p>We made it official. Through the pandemic, our bond only grew stronger.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyYear}>2024</div>
            <div className={styles.storyContent}>
              <h3>The Proposal 💍</h3>
              <p>Reza proposed to Dian at the top of Eiffel Tower, Paris. She said YES!</p>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <div className={styles.rsvpFrame}>
          <h2>RSVP</h2>
          <p>Kindly confirm your attendance</p>

          {!showRsvp ? (
            <button 
              className={styles.rsvpOpenBtn}
              onClick={() => setShowRsvp(true)}
            >
              Confirm Attendance
            </button>
          ) : (
            <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Full Name" className={styles.rsvpInput} />
              <input type="email" placeholder="Email Address" className={styles.rsvpInput} />
              <select className={styles.rsvpSelect}>
                <option value="">Will you attend?</option>
                <option value="yes">Yes, I will attend</option>
                <option value="no">Sorry, I can't make it</option>
              </select>
              <input type="number" placeholder="Number of guests" className={styles.rsvpInput} min="1" max="5" />
              <button type="submit" className={styles.rsvpSubmitBtn}>
                Submit RSVP
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>Wedding Gift</h2>
          <div className={styles.ornamentLine}></div>
        </div>

        <p className={styles.giftText}>
          Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, we have provided the following options:
        </p>

        <div className={styles.giftCards}>
          <div className={styles.giftCard}>
            <div className={styles.bankIcon}>🏦</div>
            <h3>Bank Central Asia</h3>
            <p className={styles.accountNumber}>8761234567</p>
            <p className={styles.accountName}>a.n. Dian Permata Sari</p>
            <button className={styles.copyBtn}>Copy Number</button>
          </div>
          <div className={styles.giftCard}>
            <div className={styles.bankIcon}>🏦</div>
            <h3>Bank Mandiri</h3>
            <p className={styles.accountNumber}>1230987654321</p>
            <p className={styles.accountName}>a.n. Reza Mahendra Putra</p>
            <button className={styles.copyBtn}>Copy Number</button>
          </div>
        </div>

        <div className={styles.giftShipping}>
          <h4>📦 Send Gift To:</h4>
          <p>
            The Ritz-Carlton Jakarta<br/>
            Jl. DR. Ide Anak Agung Gde Agung<br/>
            Mega Kuningan, Jakarta 12950<br/>
            (Attn: Dian & Reza Wedding)
          </p>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <div className={styles.sectionHeader}>
          <div className={styles.ornamentLine}></div>
          <h2>Wedding Wishes</h2>
          <div className={styles.ornamentLine}></div>
        </div>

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
          <button type="submit" className={styles.wishBtn}>
            Send Wishes ✨
          </button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
                <span className={styles.wishAvatar}>👤</span>
                <span className={styles.wishName}>{wish.name}</span>
                <span className={styles.wishTime}>{wish.time}</span>
              </div>
              <p className={styles.wishText}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.closingFrame}>
          <div className={styles.closingOrnament}>❧</div>
          <h2>Thank You</h2>
          <p>
            It would be our honor to have you celebrate with us on our special day. 
            Your presence, prayers, and blessings mean the world to us.
          </p>
          <div className={styles.closingCouple}>
            Dian & Reza
          </div>
          <p className={styles.closingQuote}>
            "Two souls, one heart"
          </p>
          <div className={styles.closingOrnament}>❧</div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Created with 💛 by UndanganKu</p>
        <p>© 2024 Elegant Gold Template</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="elegant-gold"
        templateName="Elegant Gold"
        price={399000}
        originalPrice={799000}
      />
    </div>
  );
}
