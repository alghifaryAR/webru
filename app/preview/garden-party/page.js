'use client';

import { useState, useEffect } from 'react';
import styles from './page.module.css';
import PreviewBuyButton from '@/app/components/PreviewBuyButton';

export default function GardenPartyTemplate() {
  const [days, setDays] = useState(0);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [wishes, setWishes] = useState([
    { name: 'Keluarga Prasetyo', message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang bahagia selamanya 🌷', time: '2 jam lalu' },
    { name: 'Tante Lisa', message: 'Barakallah untuk kalian! Semoga selalu diberkahi dan dilimpahi kebahagiaan 🌸', time: '5 jam lalu' },
  ]);
  const [newWish, setNewWish] = useState({ name: '', message: '' });

  const weddingDate = new Date('2024-12-27T10:00:00');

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
      {/* Floating Leaves */}
      <div className={styles.leaves}>
        {[...Array(12)].map((_, i) => (
          <div key={i} className={styles.leaf} style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${10 + Math.random() * 5}s`
          }}>🌿</div>
        ))}
      </div>

      {/* Opening */}
      <section className={styles.opening}>
        <div className={styles.openingFloral}>
          <span>🌸</span>
          <span>🌺</span>
          <span>🌷</span>
        </div>
        <span className={styles.openingText}>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم</span>
        <p className={styles.verse}>
          "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu 
          pasangan hidup dari jenismu sendiri."
        </p>
        <span className={styles.verseRef}>QS. Ar-Rum: 21</span>
      </section>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.floralFrame}>
          <div className={styles.topFloral}>🌿🌺🌸🌷🌼🌸🌺🌿</div>
          
          <span className={styles.theWedding}>The Wedding of</span>
          
          <div className={styles.couple}>
            <span className={styles.brideName}>Ratna</span>
            <span className={styles.heart}>💚</span>
            <span className={styles.groomName}>Bagus</span>
          </div>

          <p className={styles.date}>Jumat, 27 Desember 2024</p>

          <button 
            className={styles.musicBtn}
            onClick={() => setIsPlaying(!isPlaying)}
          >
            {isPlaying ? '🎵 Musik On' : '🔇 Musik Off'}
          </button>

          <div className={styles.bottomFloral}>🌿🌸🌺🌷🌼🌺🌸🌿</div>
        </div>

        <div className={styles.scrollDown}>
          <span>Scroll untuk membuka</span>
          <span className={styles.arrow}>↓</span>
        </div>
      </section>

      {/* Couple */}
      <section className={styles.coupleSection}>
        <div className={styles.sectionHeader}>
          <span>🌷</span>
          <h2>Mempelai</h2>
          <span>🌷</span>
        </div>

        <div className={styles.coupleCards}>
          <div className={styles.coupleCard}>
            <div className={styles.photoWrapper}>
              <div className={styles.photo}>👰🏻</div>
              <div className={styles.photoFloral}>🌸</div>
            </div>
            <h3>Ratna Dewi Pertiwi</h3>
            <p className={styles.parents}>
              Putri dari<br/>
              Bapak Suryo Atmojo &<br/>
              Ibu Kartini
            </p>
            <a href="#" className={styles.igLink}>📸 @ratnadewi</a>
          </div>

          <div className={styles.ampersand}>
            <span>🌺</span>
            <span className={styles.amp}>&</span>
            <span>🌺</span>
          </div>

          <div className={styles.coupleCard}>
            <div className={styles.photoWrapper}>
              <div className={styles.photo}>🤵🏻</div>
              <div className={styles.photoFloral}>🌸</div>
            </div>
            <h3>Bagus Prasetyo Wibowo</h3>
            <p className={styles.parents}>
              Putra dari<br/>
              Bapak Hadi Wibowo &<br/>
              Ibu Sumarti
            </p>
            <a href="#" className={styles.igLink}>📸 @baguspw</a>
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2>Menghitung Hari Bahagia</h2>
        
        <div className={styles.countdownGrid}>
          <div className={styles.countdownItem}>
            <div className={styles.countdownLeaf}>🍃</div>
            <span className={styles.countdownNum}>{days}</span>
            <span className={styles.countdownLabel}>Hari</span>
          </div>
          <div className={styles.countdownItem}>
            <div className={styles.countdownLeaf}>🍃</div>
            <span className={styles.countdownNum}>{hours}</span>
            <span className={styles.countdownLabel}>Jam</span>
          </div>
          <div className={styles.countdownItem}>
            <div className={styles.countdownLeaf}>🍃</div>
            <span className={styles.countdownNum}>{minutes}</span>
            <span className={styles.countdownLabel}>Menit</span>
          </div>
          <div className={styles.countdownItem}>
            <div className={styles.countdownLeaf}>🍃</div>
            <span className={styles.countdownNum}>{seconds}</span>
            <span className={styles.countdownLabel}>Detik</span>
          </div>
        </div>
      </section>

      {/* Events */}
      <section className={styles.events}>
        <div className={styles.sectionHeader}>
          <span>🌼</span>
          <h2>Acara Pernikahan</h2>
          <span>🌼</span>
        </div>

        <div className={styles.eventCards}>
          <div className={styles.eventCard}>
            <div className={styles.eventFloral}>🌸🌺🌸</div>
            <div className={styles.eventIcon}>💒</div>
            <h3>Akad Nikah</h3>
            <div className={styles.eventDetails}>
              <p>📅 Jumat, 27 Desember 2024</p>
              <p>⏰ 08:00 - 10:00 WIB</p>
              <p>📍 Masjid Agung Al-Azhar</p>
              <p className={styles.eventAddress}>Jl. Sisingamangaraja, Kebayoran Baru, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.mapBtn}>🗺️ Buka Maps</a>
          </div>

          <div className={styles.eventCard}>
            <div className={styles.eventFloral}>🌷🌺🌷</div>
            <div className={styles.eventIcon}>🎊</div>
            <h3>Resepsi</h3>
            <div className={styles.eventDetails}>
              <p>📅 Jumat, 27 Desember 2024</p>
              <p>⏰ 11:00 - 14:00 WIB</p>
              <p>📍 Taman Kajoe Restaurant</p>
              <p className={styles.eventAddress}>Jl. Bumi, Gunung, Kebayoran Baru, Jakarta Selatan</p>
            </div>
            <a href="#" className={styles.mapBtn}>🗺️ Buka Maps</a>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className={styles.gallery}>
        <div className={styles.sectionHeader}>
          <span>📸</span>
          <h2>Galeri Foto</h2>
          <span>📸</span>
        </div>

        <div className={styles.galleryGrid}>
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className={styles.galleryItem}>
              <div className={styles.galleryPhoto}>
                <span>🌷</span>
                <span>Foto {item}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Love Story */}
      <section className={styles.story}>
        <div className={styles.sectionHeader}>
          <span>💚</span>
          <h2>Cerita Cinta Kami</h2>
          <span>💚</span>
        </div>

        <div className={styles.storyTimeline}>
          <div className={styles.storyItem}>
            <div className={styles.storyFloral}>🌸</div>
            <div className={styles.storyYear}>2018</div>
            <div className={styles.storyContent}>
              <h3>Pertama Bertemu 👋</h3>
              <p>Kami bertemu di acara hiking komunitas. Satu kelompok, satu tujuan, satu langkah yang membawa kami bersama.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyFloral}>🌺</div>
            <div className={styles.storyYear}>2019</div>
            <div className={styles.storyContent}>
              <h3>Menjalin Kasih 💕</h3>
              <p>Setelah setahun lebih berteman, akhirnya kami memberanikan diri untuk menjalin hubungan yang lebih serius.</p>
            </div>
          </div>
          <div className={styles.storyItem}>
            <div className={styles.storyFloral}>🌷</div>
            <div className={styles.storyYear}>2024</div>
            <div className={styles.storyContent}>
              <h3>Lamaran 💍</h3>
              <p>Di puncak Gunung Bromo, di bawah sinar mentari pagi, aku memintanya menjadi pendamping hidupku. Dan dia berkata "Ya".</p>
            </div>
          </div>
        </div>
      </section>

      {/* RSVP */}
      <section className={styles.rsvp}>
        <div className={styles.rsvpCard}>
          <div className={styles.rsvpFloral}>🌿🌸🌺🌸🌿</div>
          <h2>Konfirmasi Kehadiran</h2>
          <p>Kami sangat senang jika Bapak/Ibu/Saudara/i berkenan hadir di hari bahagia kami</p>

          <form className={styles.rsvpForm} onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Nama Lengkap" className={styles.rsvpInput} />
            <input type="tel" placeholder="Nomor WhatsApp" className={styles.rsvpInput} />
            <select className={styles.rsvpSelect}>
              <option value="">Konfirmasi Kehadiran</option>
              <option value="hadir">Ya, Saya Akan Hadir</option>
              <option value="tidak">Maaf, Tidak Bisa Hadir</option>
            </select>
            <input type="number" placeholder="Jumlah Tamu" min="1" max="5" className={styles.rsvpInput} />
            <button type="submit" className={styles.rsvpBtn}>
              Kirim Konfirmasi 🌸
            </button>
          </form>
        </div>
      </section>

      {/* Gift */}
      <section className={styles.gift}>
        <div className={styles.sectionHeader}>
          <span>🎁</span>
          <h2>Kirim Hadiah</h2>
          <span>🎁</span>
        </div>

        <p className={styles.giftText}>
          Doa restu Anda merupakan hadiah yang sangat berarti bagi kami. 
          Namun jika memberikan hadiah adalah salah satu bentuk tanda kasih Anda, 
          dapat memberikan melalui:
        </p>

        <div className={styles.giftCards}>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BNI</h3>
            <p className={styles.accountNum}>1234567890</p>
            <p className={styles.accountName}>a.n. Ratna Dewi Pertiwi</p>
            <button className={styles.copyBtn}>📋 Salin</button>
          </div>
          <div className={styles.giftCard}>
            <span className={styles.giftIcon}>🏦</span>
            <h3>Bank BRI</h3>
            <p className={styles.accountNum}>0987654321</p>
            <p className={styles.accountName}>a.n. Bagus Prasetyo Wibowo</p>
            <button className={styles.copyBtn}>📋 Salin</button>
          </div>
        </div>

        <div className={styles.addressCard}>
          <h4>📦 Alamat Pengiriman Hadiah</h4>
          <p>
            Jl. Taman Bunga No. 123<br/>
            RT 05/RW 02, Kelurahan Mawar<br/>
            Kecamatan Kebun, Jakarta Selatan 12345<br/>
            (Ratna & Bagus)
          </p>
        </div>
      </section>

      {/* Wishes */}
      <section className={styles.wishes}>
        <div className={styles.sectionHeader}>
          <span>💌</span>
          <h2>Ucapan & Doa</h2>
          <span>💌</span>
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
          <button type="submit" className={styles.wishBtn}>
            Kirim Ucapan 🌸
          </button>
        </form>

        <div className={styles.wishList}>
          {wishes.map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
                <span className={styles.wishFloral}>🌷</span>
                <span className={styles.wishName}>{wish.name}</span>
                <span className={styles.wishTime}>{wish.time}</span>
              </div>
              <p className={styles.wishMessage}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className={styles.closing}>
        <div className={styles.closingFloral}>🌸🌺🌷🌼🌷🌺🌸</div>
        <h2>Terima Kasih</h2>
        <p>
          Merupakan suatu kebahagiaan dan kehormatan bagi kami<br/>
          apabila Bapak/Ibu/Saudara/i berkenan hadir untuk<br/>
          memberikan doa restu kepada kami.
        </p>
        <div className={styles.closingCouple}>Ratna & Bagus</div>
        <div className={styles.closingFloral}>🌿🌸🌺🌸🌿</div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>Made with 🌸 by UndanganKu</p>
        <p>Garden Party Template</p>
      </footer>
    
      {/* Floating Buy Button */}
      <PreviewBuyButton 
        templateSlug="garden-party"
        templateName="Garden Party"
        price={329000}
        originalPrice={659000}
      />
    </div>
  );
}
