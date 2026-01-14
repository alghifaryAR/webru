'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import { useParams, useSearchParams } from 'next/navigation';
import styles from './page.module.css';

function InvitationContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const slug = params.slug;
  const guestName = searchParams.get('to') || 'Tamu Undangan';

  const [isOpen, setIsOpen] = useState(false);
  const [invitation, setInvitation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [rsvpForm, setRsvpForm] = useState({ name: decodeURIComponent(guestName), attendance: '', guests: 1, message: '' });
  const [wishes, setWishes] = useState([]);
  const [rsvpSubmitting, setRsvpSubmitting] = useState(false);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);

  const audioRef = useRef(null);

  useEffect(() => {
    loadInvitation();
    loadWishes();
  }, [slug]);

  const loadInvitation = () => {
    // Try to find invitation from localStorage (based on slug)
    const invitations = JSON.parse(localStorage.getItem('webru_invitations') || '{}');
    
    // Search through all invitations to find matching slug
    let foundInvitation = null;
    for (const orderNumber in invitations) {
      const inv = invitations[orderNumber];
      if (inv.slug === slug || orderNumber.includes(slug.split('-').pop())) {
        foundInvitation = inv;
        break;
      }
    }

    if (foundInvitation) {
      setInvitation(foundInvitation);
    } else {
      // Try API fallback or use demo data
      fetch(`/api/invitations/${slug}`)
        .then(res => res.json())
        .then(data => {
          if (data.invitation) {
            setInvitation(data.invitation);
          } else {
            // Use demo invitation
            setInvitation(createDemoInvitation(slug));
          }
        })
        .catch(() => {
          setInvitation(createDemoInvitation(slug));
        });
    }
    
    setLoading(false);
  };

  const createDemoInvitation = (slug) => ({
    id: '1',
    slug: slug,
    templateSlug: 'elegant-floral',
    groomName: 'Budi Santoso',
    groomNickname: 'Budi',
    groomFather: 'Bapak Santoso',
    groomMother: 'Ibu Santoso',
    groomPhoto: '',
    groomChild: 'Putra pertama dari',
    brideName: 'Ani Wijaya',
    brideNickname: 'Ani',
    brideFather: 'Bapak Wijaya',
    brideMother: 'Ibu Wijaya',
    bridePhoto: '',
    brideChild: 'Putri kedua dari',
    akadDate: '2025-02-14',
    akadTime: '08:00',
    akadVenue: 'Masjid Al-Ikhlas',
    akadAddress: 'Jl. Contoh No. 123, Jakarta Selatan',
    akadMapsUrl: 'https://maps.google.com',
    receptionDate: '2025-02-14',
    receptionTime: '11:00',
    receptionVenue: 'Ballroom Grand Hotel',
    receptionAddress: 'Jl. Contoh No. 456, Jakarta Selatan',
    receptionMapsUrl: 'https://maps.google.com',
    gallery: [],
    loveStory: [
      { year: '2020', title: 'Pertama Bertemu', description: 'Kami pertama kali bertemu di sebuah acara kampus.' },
      { year: '2021', title: 'Mulai Pacaran', description: 'Setelah setahun berteman, kami memutuskan untuk menjalin hubungan.' },
      { year: '2024', title: 'Lamaran', description: 'Di momen yang tak terlupakan, kami memutuskan untuk menikah.' }
    ],
    giftBankName: 'BCA',
    giftBankAccount: '1234567890',
    giftBankHolder: 'Budi Santoso',
    giftEwallet: '081234567890',
    giftEwalletName: 'GoPay',
    musicUrl: '',
    isPublished: true
  });

  const loadWishes = () => {
    const allWishes = JSON.parse(localStorage.getItem('webru_wishes') || '{}');
    const invitationWishes = allWishes[slug] || [
      { name: 'Ahmad', message: 'Selamat menempuh hidup baru! Semoga menjadi keluarga yang sakinah, mawaddah, warahmah.', time: '2 jam lalu' },
      { name: 'Siti', message: 'Barakallah! Semoga menjadi pasangan yang langgeng sampai Jannah.', time: '5 jam lalu' }
    ];
    setWishes(invitationWishes);
  };

  useEffect(() => {
    if (!invitation?.akadDate) return;

    const targetDate = new Date(`${invitation.akadDate}T${invitation.akadTime || '00:00'}`);
    
    const timer = setInterval(() => {
      const now = new Date();
      const diff = targetDate - now;

      if (diff <= 0) {
        clearInterval(timer);
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [invitation]);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    // Play music if available
    if (audioRef.current && invitation.musicUrl) {
      audioRef.current.play().catch(() => {});
    }
  };

  const handleRsvpSubmit = async (e) => {
    e.preventDefault();
    if (!rsvpForm.attendance) {
      alert('Silakan pilih konfirmasi kehadiran');
      return;
    }
    
    setRsvpSubmitting(true);
    
    try {
      // Save wish to localStorage
      const newWish = { 
        name: rsvpForm.name, 
        message: rsvpForm.message, 
        time: 'Baru saja',
        attendance: rsvpForm.attendance,
        numGuests: rsvpForm.guests,
        createdAt: new Date().toISOString()
      };
      
      const allWishes = JSON.parse(localStorage.getItem('webru_wishes') || '{}');
      if (!allWishes[slug]) allWishes[slug] = [];
      allWishes[slug].unshift(newWish);
      localStorage.setItem('webru_wishes', JSON.stringify(allWishes));
      
      // Update guest RSVP in localStorage
      const allGuests = JSON.parse(localStorage.getItem('webru_guests') || '{}');
      for (const orderNumber in allGuests) {
        const guests = allGuests[orderNumber];
        const guestIndex = guests.findIndex(g => 
          g.name.toLowerCase() === rsvpForm.name.toLowerCase()
        );
        if (guestIndex !== -1) {
          guests[guestIndex].attendance = rsvpForm.attendance;
          guests[guestIndex].numGuests = rsvpForm.guests;
          guests[guestIndex].message = rsvpForm.message;
          guests[guestIndex].respondedAt = new Date().toISOString();
          localStorage.setItem('webru_guests', JSON.stringify(allGuests));
          break;
        }
      }
      
      // Try API call
      try {
        await fetch('/api/wishes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            invitationSlug: slug,
            ...newWish
          })
        });
      } catch (e) {
        // API might not be configured
      }
      
      if (rsvpForm.message) {
        setWishes(prev => [newWish, ...prev]);
      }
      
      setRsvpSuccess(true);
      setRsvpForm({ ...rsvpForm, message: '' });
    } catch (error) {
      console.error('RSVP error:', error);
      alert('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setRsvpSubmitting(false);
    }
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    const date = new Date(dateStr);
    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Berhasil disalin!');
  };

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner}></div>
        <p>Memuat undangan...</p>
      </div>
    );
  }

  if (!invitation) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.errorIcon}>❌</div>
        <h2>Undangan tidak ditemukan</h2>
        <p>Link undangan ini mungkin sudah tidak aktif</p>
      </div>
    );
  }

  // Cover - before opening
  if (!isOpen) {
    return (
      <div className={styles.cover}>
        <div className={styles.coverContent}>
          <span className={styles.coverIcon}>💒</span>
          <h1 className={styles.coverTitle}>Undangan Pernikahan</h1>
          
          <div className={styles.coverNames}>
            <span className={styles.coverName}>{invitation.groomNickname}</span>
            <span className={styles.coverAnd}>&</span>
            <span className={styles.coverName}>{invitation.brideNickname}</span>
          </div>

          <div className={styles.guestBox}>
            <p className={styles.guestLabel}>Kepada Yth.</p>
            <p className={styles.guestName}>{decodeURIComponent(guestName)}</p>
          </div>

          <button className={styles.openBtn} onClick={handleOpenInvitation}>
            📩 Buka Undangan
          </button>
        </div>

        <div className={styles.coverDecor}>
          <span className={styles.decor1}>🌸</span>
          <span className={styles.decor2}>💐</span>
          <span className={styles.decor3}>🌷</span>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.invitation}>
      {/* Audio */}
      {invitation.musicUrl && (
        <audio ref={audioRef} src={invitation.musicUrl} loop />
      )}

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <div className={styles.heroContent}>
          <span className={styles.heroLabel}>The Wedding of</span>
          <h1 className={styles.heroNames}>
            {invitation.groomNickname} <span>&</span> {invitation.brideNickname}
          </h1>
          <p className={styles.heroDate}>{formatDate(invitation.akadDate)}</p>
        </div>
      </section>

      {/* Countdown */}
      <section className={styles.countdown}>
        <h2 className={styles.sectionTitle}>⏰ Menghitung Hari</h2>
        <div className={styles.countdownGrid}>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{countdown.days}</span>
            <span className={styles.countdownLabel}>Hari</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{countdown.hours}</span>
            <span className={styles.countdownLabel}>Jam</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{countdown.minutes}</span>
            <span className={styles.countdownLabel}>Menit</span>
          </div>
          <div className={styles.countdownItem}>
            <span className={styles.countdownNumber}>{countdown.seconds}</span>
            <span className={styles.countdownLabel}>Detik</span>
          </div>
        </div>
      </section>

      {/* Couple Section */}
      <section className={styles.couple}>
        <h2 className={styles.sectionTitle}>💑 Mempelai</h2>
        
        <div className={styles.coupleGrid}>
          {/* Groom */}
          <div className={styles.personCard}>
            <div className={styles.personPhoto}>
              {invitation.groomPhoto ? (
                <img src={invitation.groomPhoto} alt={invitation.groomName} />
              ) : (
                <span>🤵</span>
              )}
            </div>
            <h3 className={styles.personName}>{invitation.groomName}</h3>
            <p className={styles.personParents}>
              {invitation.groomChild}<br/>
              {invitation.groomFather} & {invitation.groomMother}
            </p>
          </div>

          <div className={styles.coupleAnd}>&</div>

          {/* Bride */}
          <div className={styles.personCard}>
            <div className={styles.personPhoto}>
              {invitation.bridePhoto ? (
                <img src={invitation.bridePhoto} alt={invitation.brideName} />
              ) : (
                <span>👰</span>
              )}
            </div>
            <h3 className={styles.personName}>{invitation.brideName}</h3>
            <p className={styles.personParents}>
              {invitation.brideChild}<br/>
              {invitation.brideFather} & {invitation.brideMother}
            </p>
          </div>
        </div>
      </section>

      {/* Event Section */}
      <section className={styles.event}>
        <h2 className={styles.sectionTitle}>📅 Waktu & Tempat</h2>
        
        <div className={styles.eventGrid}>
          {/* Akad */}
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🕌</span>
            <h3>Akad Nikah</h3>
            <p className={styles.eventDate}>{formatDate(invitation.akadDate)}</p>
            <p className={styles.eventTime}>Pukul {invitation.akadTime} WIB</p>
            <p className={styles.eventVenue}>{invitation.akadVenue}</p>
            <p className={styles.eventAddress}>{invitation.akadAddress}</p>
            {invitation.akadMapsUrl && (
              <a href={invitation.akadMapsUrl} target="_blank" rel="noopener noreferrer" className={styles.mapsBtn}>
                📍 Lihat Lokasi
              </a>
            )}
          </div>

          {/* Reception */}
          <div className={styles.eventCard}>
            <span className={styles.eventIcon}>🎉</span>
            <h3>Resepsi</h3>
            <p className={styles.eventDate}>{formatDate(invitation.receptionDate)}</p>
            <p className={styles.eventTime}>Pukul {invitation.receptionTime} WIB - Selesai</p>
            <p className={styles.eventVenue}>{invitation.receptionVenue}</p>
            <p className={styles.eventAddress}>{invitation.receptionAddress}</p>
            {invitation.receptionMapsUrl && (
              <a href={invitation.receptionMapsUrl} target="_blank" rel="noopener noreferrer" className={styles.mapsBtn}>
                📍 Lihat Lokasi
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Story Section */}
      {invitation.loveStory && invitation.loveStory.length > 0 && (
        <section className={styles.story}>
          <h2 className={styles.sectionTitle}>💕 Love Story</h2>
          
          <div className={styles.timeline}>
            {invitation.loveStory.map((item, index) => (
              <div key={index} className={styles.timelineItem}>
                <div className={styles.timelineYear}>{item.year}</div>
                <div className={styles.timelineContent}>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Gallery Section */}
      {invitation.gallery && invitation.gallery.length > 0 && (
        <section className={styles.gallery}>
          <h2 className={styles.sectionTitle}>📸 Gallery</h2>
          <div className={styles.galleryGrid}>
            {invitation.gallery.map((photo, index) => (
              <div key={index} className={styles.galleryItem}>
                <img src={photo} alt={`Gallery ${index + 1}`} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* RSVP Section */}
      <section className={styles.rsvp}>
        <h2 className={styles.sectionTitle}>📝 Konfirmasi Kehadiran</h2>
        
        {rsvpSuccess ? (
          <div className={styles.rsvpSuccess}>
            <span className={styles.successIcon}>✅</span>
            <h3>Terima Kasih!</h3>
            <p>Konfirmasi Anda telah diterima</p>
          </div>
        ) : (
          <form onSubmit={handleRsvpSubmit} className={styles.rsvpForm}>
            <div className={styles.formGroup}>
              <label>Nama Anda</label>
              <input
                type="text"
                value={rsvpForm.name}
                onChange={(e) => setRsvpForm({ ...rsvpForm, name: e.target.value })}
                placeholder="Nama lengkap"
                className={styles.input}
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Konfirmasi Kehadiran</label>
              <div className={styles.rsvpOptions}>
                <button
                  type="button"
                  className={`${styles.rsvpOption} ${rsvpForm.attendance === 'hadir' ? styles.active : ''}`}
                  onClick={() => setRsvpForm({ ...rsvpForm, attendance: 'hadir' })}
                >
                  ✅ Hadir
                </button>
                <button
                  type="button"
                  className={`${styles.rsvpOption} ${rsvpForm.attendance === 'tidak' ? styles.active : ''}`}
                  onClick={() => setRsvpForm({ ...rsvpForm, attendance: 'tidak' })}
                >
                  ❌ Tidak Hadir
                </button>
              </div>
            </div>

            {rsvpForm.attendance === 'hadir' && (
              <div className={styles.formGroup}>
                <label>Jumlah Tamu</label>
                <select
                  value={rsvpForm.guests}
                  onChange={(e) => setRsvpForm({ ...rsvpForm, guests: parseInt(e.target.value) })}
                  className={styles.select}
                >
                  <option value="1">1 Orang</option>
                  <option value="2">2 Orang</option>
                  <option value="3">3 Orang</option>
                </select>
              </div>
            )}

            <div className={styles.formGroup}>
              <label>Ucapan & Doa</label>
              <textarea
                value={rsvpForm.message}
                onChange={(e) => setRsvpForm({ ...rsvpForm, message: e.target.value })}
                placeholder="Tulis ucapan untuk pengantin..."
                className={styles.textarea}
                rows={4}
              />
            </div>

            <button 
              type="submit" 
              className={styles.submitBtn}
              disabled={rsvpSubmitting}
            >
              {rsvpSubmitting ? '⏳ Mengirim...' : '💌 Kirim Konfirmasi'}
            </button>
          </form>
        )}
      </section>

      {/* Wishes Section */}
      <section className={styles.wishes}>
        <h2 className={styles.sectionTitle}>💝 Ucapan & Doa</h2>
        
        <div className={styles.wishesList}>
          {wishes.filter(w => w.message).map((wish, index) => (
            <div key={index} className={styles.wishCard}>
              <div className={styles.wishHeader}>
                <span className={styles.wishAvatar}>{wish.name.charAt(0)}</span>
                <div>
                  <h4>{wish.name}</h4>
                  <span className={styles.wishTime}>{wish.time}</span>
                </div>
              </div>
              <p className={styles.wishMessage}>{wish.message}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gift Section */}
      <section className={styles.gift}>
        <h2 className={styles.sectionTitle}>🎁 Kirim Hadiah</h2>
        <p className={styles.giftDesc}>Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan hadiah, kami menyediakan:</p>
        
        <div className={styles.giftGrid}>
          {invitation.giftBankName && invitation.giftBankAccount && (
            <div className={styles.giftCard}>
              <span className={styles.giftIcon}>🏦</span>
              <h4>{invitation.giftBankName}</h4>
              <p className={styles.giftNumber}>{invitation.giftBankAccount}</p>
              <p className={styles.giftHolder}>a.n {invitation.giftBankHolder}</p>
              <button 
                className={styles.copyBtn}
                onClick={() => copyToClipboard(invitation.giftBankAccount)}
              >
                📋 Salin No. Rekening
              </button>
            </div>
          )}

          {invitation.giftEwallet && (
            <div className={styles.giftCard}>
              <span className={styles.giftIcon}>📱</span>
              <h4>{invitation.giftEwalletName}</h4>
              <p className={styles.giftNumber}>{invitation.giftEwallet}</p>
              <button 
                className={styles.copyBtn}
                onClick={() => copyToClipboard(invitation.giftEwallet)}
              >
                📋 Salin Nomor
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p className={styles.quote}>
            "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang."
          </p>
          <p className={styles.quoteSource}>— QS. Ar-Rum: 21</p>
          
          <div className={styles.thankYou}>
            <p>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu.</p>
            <p className={styles.signature}>
              Kami yang berbahagia,<br/>
              <strong>{invitation.groomNickname} & {invitation.brideNickname}</strong>
            </p>
          </div>
        </div>
        
        <div className={styles.footerBrand}>
          <p>Made with ❤️ by <strong>Webru</strong></p>
        </div>
      </footer>
    </div>
  );
}

export default function InvitationPage() {
  return (
    <Suspense fallback={
      <div className={styles.loadingPage}>
        <div className={styles.spinner}></div>
        <p>Memuat...</p>
      </div>
    }>
      <InvitationContent />
    </Suspense>
  );
}
