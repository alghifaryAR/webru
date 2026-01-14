'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function RomanticRoseTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showRsvp, setShowRsvp] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Budi Santoso', message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah. Aamiin 🤲', time: '2 jam lalu' },
    { name: 'Siti Rahayu', message: 'Barakallah untuk kalian berdua! Semoga langgeng sampai Jannah 💕', time: '5 jam lalu' },
    { name: 'Ahmad Hidayat', message: 'Congratulations! Wishing you a lifetime of love and happiness! 🎉', time: '1 hari lalu' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  // Wedding date - 25 December 2024
  const weddingDate = new Date('2024-12-25T10:00:00');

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
      {/* Floating Petals */}
      <div className={styles.petals}>
        {[...Array(15)].map((_, i) => (
          <div key={i} className={styles.petal} style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${8 + Math.random() * 4}s`
          }}>🌸</div>
        ))}
      </div>

      {/* Opening Section */}
      <section className={styles.opening}>
        <div className={styles.openingContent}>
          <span className={styles.bismillah}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</span>
          <p className={styles.openingVerse}>
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
            pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan hati, 
            dan dijadikan-Nya di antaramu rasa kasih dan sayang."
          </p>
          <span className={styles.quranRef}>— QS. Ar-Rum: 21</span>
        </div>
      </section>

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.theWedding}>The Wedding Of</span>
          <div className={styles.coupleNames}>
            <span className={styles.brideName}>Bella</span>
            <span className={styles.ampersand}>&</span>
            <span className={styles.groomName}>Andi</span>
          </div>
          <p className={styles.weddingDate}>Rabu, 25 Desember 2024</p>
          
          {/* Music Toggle */}
          <button 
            className={styles.musicBtn}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '🔊' : '🔇'}
          </button>
        </div>
        <div className={styles.scrollHint}>
          <span>Scroll Down</span>
          <div className={styles.scrollArrow}>↓</div>
        </div>
      </section>

      {/* Couple Section */}
      <section className={styles.couple}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>🌹</span>
          <h2>Mempelai</h2>
          <span className={styles.floral}>🌹</span>
        </div>

        <div className={styles.coupleGrid}>
          {/* Bride */}
          <div className={styles.coupleCard}>
            <div className={styles.photoFrame}>
              <div className={styles.photoPlaceholder}>👰</div>
            </div>
            <h3>Bella Kusuma Dewi</h3>
            <p className={styles.parents}>Putri dari<br/>Bpk. Hartono & Ibu Sari</p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>📸</a>
            </div>
          </div>

          <div className={styles.loveIcon}>💕</div>

          {/* Groom */}
          <div className={styles.coupleCard}>
            <div className={styles.photoFrame}>
              <div className={styles.photoPlaceholder}>🤵</div>
            </div>
            <h3>Andi Pratama Putra</h3>
            <p className={styles.parents}>Putra dari<br/>Bpk. Susanto & Ibu Wati</p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink}>📸</a>
            </div>
          </div>
        </div>
      </section>

      {/* Countdown Section */}
      <section className={styles.countdown}>
        <h2>Menghitung Hari</h2>
        <p className={styles.countdownSubtitle}>Menuju hari bahagia kami</p>
        
        <div className={styles.countdownGrid}>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{days}</span>
            <span className={styles.countdownLabel}>Hari</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{hours}</span>
            <span className={styles.countdownLabel}>Jam</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{minutes}</span>
            <span className={styles.countdownLabel}>Menit</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{seconds}</span>
            <span className={styles.countdownLabel}>Detik</span>
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section className={styles.events}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>💐</span>
          <h2>Acara</h2>
          <span className={styles.floral}>💐</span>
        </div>

        <div className={styles.eventsGrid}>
          {/* Akad */}
          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>💍</div>
            <h3>Akad Nikah</h3>
            <div className={styles.eventDetails}>
              <p className={styles.eventDate}>📅 Rabu, 25 Desember 2024</p>
              <p className={styles.eventTime}>🕐 08:00 - 10:00 WIB</p>
              <p className={styles.eventVenue}>📍 Masjid Al-Ikhlas</p>
              <p className={styles.eventAddress}>Jl. Mawar No. 123, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.mapBtn}>
              🗺️ Lihat Lokasi
            </a>
          </div>

          {/* Resepsi */}
          <div className={styles.eventCard}>
            <div className={styles.eventIcon}>🎉</div>
            <h3>Resepsi</h3>
            <div className={styles.eventDetails}>
              <p className={styles.eventDate}>📅 Rabu, 25 Desember 2024</p>
              <p className={styles.eventTime}>🕐 11:00 - 14:00 WIB</p>
              <p className={styles.eventVenue}>📍 Grand Ballroom Hotel Mewah</p>
              <p className={styles.eventAddress}>Jl. Melati No. 456, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.mapBtn}>
              🗺️ Lihat Lokasi
            </a>
          </div>
        </div>
      </section>

      {/* Love Story Section */}
      <section className={styles.loveStory}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>💕</span>
          <h2>Love Story</h2>
          <span className={styles.floral}>💕</span>
        </div>

        <div className={styles.timeline}>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDate}>2019</div>
            <div className={styles.timelineContent}>
              <h3>Pertama Bertemu 👀</h3>
              <p>Kami pertama kali bertemu di acara reuni SMA. Saat itu pandangan kami bertemu dan ada sesuatu yang berbeda.</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDate}>2020</div>
            <div className={styles.timelineContent}>
              <h3>Mulai Dekat 💬</h3>
              <p>Bertukar nomor telepon dan mulai sering berkomunikasi. Ternyata banyak kesamaan antara kami.</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDate}>2021</div>
            <div className={styles.timelineContent}>
              <h3>Resmi Pacaran 💑</h3>
              <p>Setelah pendekatan yang cukup lama, akhirnya kami resmi menjalin hubungan.</p>
            </div>
          </div>
          <div className={styles.timelineItem}>
            <div className={styles.timelineDate}>2024</div>
            <div className={styles.timelineContent}>
              <h3>Lamaran 💍</h3>
              <p>Andi melamar Bella di tempat pertama kali kami bertemu. Dan Bella berkata "Ya!"</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className={styles.gallery}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>📸</span>
          <h2>Galeri</h2>
          <span className={styles.floral}>📸</span>
        </div>

        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <div className={styles.galleryPlaceholder}>
                <span>💝</span>
                <span>Foto {item}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* RSVP Section */}
      <section className={styles.rsvp}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>📝</span>
          <h2>Konfirmasi Kehadiran</h2>
          <span className={styles.floral}>📝</span>
        </div>

        <p className={styles.rsvpSubtitle}>
          Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i 
          berkenan hadir untuk memberikan doa restu kepada kami.
        </p>

        {!showRsvp ? (
          <button 
            className={styles.rsvpBtn}
            onClick={() => setShowRsvp(true)}
          >
            Konfirmasi Kehadiran
          </button>
        ) : (
          <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
            <input 
              type="text" 
              placeholder="Nama Lengkap" 
              className={styles.rsvpInput}
            />
            <input 
              type="tel" 
              placeholder="Nomor WhatsApp" 
              className={styles.rsvpInput}
            />
            <select className={styles.rsvpSelect}>
              <option value="">Konfirmasi Kehadiran</option>
              <option value="hadir">Ya, Saya akan hadir</option>
              <option value="tidak">Maaf, Saya tidak bisa hadir</option>
            </select>
            <input 
              type="number" 
              placeholder="Jumlah Tamu" 
              min="1"
              max="5"
              className={styles.rsvpInput}
            />
            <button type="submit" className={styles.rsvpSubmit}>
              Kirim Konfirmasi
            </button>
          </form>
        )}
      </section>

      {/* Gift Section */}
      <section className={styles.gift}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>🎁</span>
          <h2>Kirim Hadiah</h2>
          <span className={styles.floral}>🎁</span>
        </div>

        <p className={styles.giftSubtitle}>
          Doa restu Anda merupakan hadiah yang terbaik bagi kami. 
          Namun jika Anda ingin memberikan hadiah, kami menyediakan:
        </p>

        <div className={styles.giftGrid}>
          <div className={styles.giftCard}>
            <div className={styles.bankLogo}>🏦</div>
            <h3>Bank BCA</h3>
            <p className={styles.bankAccount}>1234567890</p>
            <p className={styles.bankName}>a.n. Bella Kusuma Dewi</p>
            <button className={styles.copyBtn}>📋 Salin</button>
          </div>
          <div className={styles.giftCard}>
            <div className={styles.bankLogo}>🏦</div>
            <h3>Bank Mandiri</h3>
            <p className={styles.bankAccount}>0987654321</p>
            <p className={styles.bankName}>a.n. Andi Pratama Putra</p>
            <button className={styles.copyBtn}>📋 Salin</button>
          </div>
        </div>

        <div className={styles.giftAddress}>
          <h4>📦 Kirim Hadiah</h4>
          <p>Jl. Mawar No. 123, RT 01/RW 02<br/>
          Kelurahan Bunga, Kecamatan Indah<br/>
          Jakarta Selatan, 12345</p>
          <button className={styles.copyBtn}>📋 Salin Alamat</button>
        </div>
      </section>

      {/* Wishes Section */}
      <section className={styles.wishes}>
        <div className={styles.sectionTitle}>
          <span className={styles.floral}>💌</span>
          <h2>Ucapan & Doa</h2>
          <span className={styles.floral}>💌</span>
        </div>

        <form className={styles.wishForm} onSubmit={handleSubmitWish}>
          <input 
            type="text" 
            placeholder="Nama Anda" 
            value={newWish.name}
            onChange={(e) => setNewWish({ ...newWish, name: e.target.value })}
            className={styles.wishInput}
          />
          <textarea 
            placeholder="Tulis ucapan & doa untuk kedua mempelai..." 
            value={newWish.message}
            onChange={(e) => setNewWish({ ...newWish, message: e.target.value })}
            className={styles.wishTextarea}
          ></textarea>
          <button type="submit" className={styles.wishSubmit}>
            Kirim Ucapan 💕
          </button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishItem}>
              <div className={styles.wishHeader}>
                <span className={styles.wishAvatar}>👤</span>
                <span className={styles.wishName}>{wish.name}</span>
                <span className={styles.wishTime}>{wish.time}</span>
              </div>
              <p className={styles.wishMessage}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <section className={styles.closing}>
        <div className={styles.closingContent}>
          <span className={styles.closingFloral}>💐</span>
          <h2>Terima Kasih</h2>
          <p>
            Merupakan suatu kebahagiaan dan kehormatan bagi kami, 
            apabila Bapak/Ibu/Saudara/i berkenan hadir memberikan 
            doa restu kepada kami.
          </p>
          <div className={styles.closingCouple}>
            <span>Bella & Andi</span>
          </div>
          <span className={styles.closingQuote}>
            "Dan Allah menjadikan bagimu pasangan dari jenismu sendiri"
          </span>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 💕 by UndanganKu</p>
        <p className={styles.copyright}>© 2024 Template Romantic Rose</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="romantic-rose"
        templateName="Romantic Rose"
        price={299000}
        originalPrice={599000}
      />
    </div>
  );
}
