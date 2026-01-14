'use client';

import { useState, useEffect, Suspense, useRef } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../context/AuthContext';
import styles from './page.module.css';

function EditorContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const orderNumber = searchParams.get('order');
  
  const [activeTab, setActiveTab] = useState('couple');
  const [invitation, setInvitation] = useState(null);
  const [order, setOrder] = useState(null);
  const [guests, setGuests] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [qrCode, setQrCode] = useState('');
  const [showAddGuest, setShowAddGuest] = useState(false);
  const [newGuest, setNewGuest] = useState({ name: '', phone: '', email: '', group: 'Umum' });
  const [shareLink, setShareLink] = useState('');
  const [copied, setCopied] = useState(false);
  
  const fileInputRef = useRef(null);

  const tabs = [
    { id: 'couple', label: '💑 Pasangan', icon: '💑' },
    { id: 'event', label: '📅 Acara', icon: '📅' },
    { id: 'gallery', label: '📸 Gallery', icon: '📸' },
    { id: 'story', label: '💕 Story', icon: '💕' },
    { id: 'gift', label: '🎁 Gift', icon: '🎁' },
    { id: 'guests', label: '👥 Tamu', icon: '👥' },
    { id: 'share', label: '🔗 Share', icon: '🔗' },
    { id: 'settings', label: '⚙️ Settings', icon: '⚙️' }
  ];

  useEffect(() => {
    if (!authLoading && !user) {
      localStorage.setItem('webru_redirect', `/dashboard/editor?order=${orderNumber}`);
      router.push('/login');
      return;
    }

    if (user && orderNumber) {
      loadOrderData();
    }
  }, [user, authLoading, orderNumber, router]);

  const loadOrderData = () => {
    // Load from localStorage
    const demoOrders = JSON.parse(localStorage.getItem('webru_demo_orders') || '[]');
    const foundOrder = demoOrders.find(o => o.orderNumber === orderNumber);
    
    if (foundOrder) {
      setOrder(foundOrder);
      
      // Load or create invitation data
      const invitations = JSON.parse(localStorage.getItem('webru_invitations') || '{}');
      const invitationSlug = foundOrder.invitationSlug || 
        `${foundOrder.groomName?.toLowerCase().split(' ')[0] || 'groom'}-${foundOrder.brideName?.toLowerCase().split(' ')[0] || 'bride'}-${foundOrder.orderNumber?.slice(-4) || 'xxxx'}`;
      
      if (invitations[orderNumber]) {
        setInvitation(invitations[orderNumber]);
      } else {
        // Create default invitation
        const defaultInvitation = {
          id: orderNumber,
          slug: invitationSlug,
          orderNumber: orderNumber,
          templateSlug: foundOrder.templateSlug,
          // Groom
          groomName: foundOrder.groomName || 'Nama Mempelai Pria',
          groomNickname: foundOrder.groomName?.split(' ')[0] || 'Pria',
          groomFather: 'Bapak ...',
          groomMother: 'Ibu ...',
          groomPhoto: '',
          groomChild: 'Putra pertama dari',
          // Bride
          brideName: foundOrder.brideName || 'Nama Mempelai Wanita',
          brideNickname: foundOrder.brideName?.split(' ')[0] || 'Wanita',
          brideFather: 'Bapak ...',
          brideMother: 'Ibu ...',
          bridePhoto: '',
          brideChild: 'Putri pertama dari',
          // Akad
          akadDate: '',
          akadTime: '08:00',
          akadVenue: 'Masjid Al-Ikhlas',
          akadAddress: 'Alamat lengkap akad nikah',
          akadMapsUrl: '',
          // Reception
          receptionDate: '',
          receptionTime: '11:00',
          receptionVenue: 'Grand Ballroom Hotel',
          receptionAddress: 'Alamat lengkap resepsi',
          receptionMapsUrl: '',
          // Gallery
          gallery: [],
          // Story
          loveStory: [
            { year: '2020', title: 'Pertama Bertemu', description: 'Ceritakan bagaimana kalian pertama bertemu...' },
            { year: '2022', title: 'Mulai Pacaran', description: 'Ceritakan momen spesial saat mulai pacaran...' },
            { year: '2024', title: 'Lamaran', description: 'Ceritakan momen lamaran...' }
          ],
          // Gift
          giftBankName: 'BCA',
          giftBankAccount: '',
          giftBankHolder: '',
          giftEwallet: '',
          giftEwalletName: 'GoPay',
          // Settings
          musicUrl: '',
          isPublished: true
        };
        setInvitation(defaultInvitation);
        
        // Save to localStorage
        invitations[orderNumber] = defaultInvitation;
        localStorage.setItem('webru_invitations', JSON.stringify(invitations));
      }
      
      // Load guests
      const allGuests = JSON.parse(localStorage.getItem('webru_guests') || '{}');
      setGuests(allGuests[orderNumber] || []);
      
      // Generate share link
      const baseUrl = typeof window !== 'undefined' ? window.location.origin : '';
      setShareLink(`${baseUrl}/undangan/${invitationSlug}`);
      
      // Generate QR code
      generateQRCode(`${baseUrl}/undangan/${invitationSlug}`);
    }
    
    setLoading(false);
  };

  const generateQRCode = async (url) => {
    try {
      const response = await fetch('/api/qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, size: 300 })
      });
      const data = await response.json();
      if (data.qrCode) {
        setQrCode(data.qrCode);
      }
    } catch (error) {
      console.error('QR generation error:', error);
    }
  };

  const handleChange = (field, value) => {
    setInvitation(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveMessage('');
    
    try {
      // Save to localStorage
      const invitations = JSON.parse(localStorage.getItem('webru_invitations') || '{}');
      invitations[orderNumber] = invitation;
      localStorage.setItem('webru_invitations', JSON.stringify(invitations));
      
      // Also try API if available
      try {
        await fetch(`/api/invitations/${invitation.slug}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(invitation)
        });
      } catch (e) {
        // API might not be configured
      }
      
      setSaveMessage('✓ Berhasil disimpan!');
      setTimeout(() => setSaveMessage(''), 3000);
    } catch (error) {
      setSaveMessage('✗ Gagal menyimpan');
    } finally {
      setIsSaving(false);
    }
  };

  const handleStoryChange = (index, field, value) => {
    const newStory = [...invitation.loveStory];
    newStory[index] = { ...newStory[index], [field]: value };
    setInvitation(prev => ({ ...prev, loveStory: newStory }));
  };

  const addStoryItem = () => {
    setInvitation(prev => ({
      ...prev,
      loveStory: [...prev.loveStory, { year: '', title: '', description: '' }]
    }));
  };

  const removeStoryItem = (index) => {
    setInvitation(prev => ({
      ...prev,
      loveStory: prev.loveStory.filter((_, i) => i !== index)
    }));
  };

  const handleAddGuest = () => {
    if (!newGuest.name.trim()) return;
    
    const guestSlug = newGuest.name.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substring(2, 6);
    const guest = {
      id: crypto.randomUUID(),
      ...newGuest,
      slug: guestSlug,
      attendance: 'pending',
      numGuests: 1,
      createdAt: new Date().toISOString()
    };
    
    const updatedGuests = [...guests, guest];
    setGuests(updatedGuests);
    
    // Save to localStorage
    const allGuests = JSON.parse(localStorage.getItem('webru_guests') || '{}');
    allGuests[orderNumber] = updatedGuests;
    localStorage.setItem('webru_guests', JSON.stringify(allGuests));
    
    setNewGuest({ name: '', phone: '', email: '', group: 'Umum' });
    setShowAddGuest(false);
  };

  const handleDeleteGuest = (guestId) => {
    const updatedGuests = guests.filter(g => g.id !== guestId);
    setGuests(updatedGuests);
    
    const allGuests = JSON.parse(localStorage.getItem('webru_guests') || '{}');
    allGuests[orderNumber] = updatedGuests;
    localStorage.setItem('webru_guests', JSON.stringify(allGuests));
  };

  const copyGuestLink = (guestName) => {
    const url = `${shareLink}?to=${encodeURIComponent(guestName)}`;
    navigator.clipboard.writeText(url);
    alert(`Link untuk ${guestName} berhasil disalin!`);
  };

  const sendWhatsApp = (guest) => {
    const url = `${shareLink}?to=${encodeURIComponent(guest.name)}`;
    const message = `Kepada Yth. ${guest.name},%0A%0AAnda diundang ke pernikahan *${invitation.groomNickname} & ${invitation.brideNickname}*%0A%0A📅 ${invitation.akadDate ? new Date(invitation.akadDate).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : 'Segera'}%0A%0A🔗 Buka undangan:%0A${url}%0A%0ATerima kasih 🙏`;
    window.open(`https://wa.me/${guest.phone?.replace(/\D/g, '')}?text=${message}`, '_blank');
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadQR = () => {
    const link = document.createElement('a');
    link.download = `qr-${invitation.slug}.png`;
    link.href = qrCode;
    link.click();
  };

  const getGuestStats = () => {
    const total = guests.length;
    const hadir = guests.filter(g => g.attendance === 'hadir').length;
    const tidakHadir = guests.filter(g => g.attendance === 'tidak').length;
    const pending = guests.filter(g => g.attendance === 'pending').length;
    return { total, hadir, tidakHadir, pending };
  };

  if (authLoading || loading) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Memuat editor...</p>
        </div>
      </div>
    );
  }

  if (!order || !invitation) {
    return (
      <div className={styles.page}>
        <div className={styles.loading}>
          <p>❌ Pesanan tidak ditemukan</p>
          <Link href="/dashboard" className={styles.backLink}>Kembali ke Dashboard</Link>
        </div>
      </div>
    );
  }

  const stats = getGuestStats();

  return (
    <div className={styles.page}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          <Link href="/dashboard" className={styles.backBtn}>
            ← Kembali
          </Link>
          <h1 className={styles.title}>Edit Undangan</h1>
          <span className={styles.orderBadge}>{orderNumber}</span>
        </div>
        <div className={styles.headerRight}>
          {saveMessage && (
            <span className={styles.saveMessage}>{saveMessage}</span>
          )}
          <Link 
            href={`/undangan/${invitation.slug}`} 
            target="_blank"
            className={styles.previewBtn}
          >
            👁️ Preview
          </Link>
          <button 
            onClick={handleSave} 
            className={styles.saveBtn}
            disabled={isSaving}
          >
            {isSaving ? '⏳ Menyimpan...' : '💾 Simpan'}
          </button>
        </div>
      </header>

      <div className={styles.container}>
        {/* Tabs */}
        <nav className={styles.tabs}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`${styles.tab} ${activeTab === tab.id ? styles.activeTab : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className={styles.tabIcon}>{tab.icon}</span>
              <span className={styles.tabLabel}>{tab.label.split(' ')[1]}</span>
            </button>
          ))}
        </nav>

        {/* Content */}
        <main className={styles.content}>
          {/* Couple Tab */}
          {activeTab === 'couple' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>💑 Data Pasangan</h2>
              
              <div className={styles.coupleGrid}>
                {/* Groom */}
                <div className={styles.personCard}>
                  <h3 className={styles.personTitle}>🤵 Mempelai Pria</h3>
                  
                  <div className={styles.photoUpload}>
                    <div className={styles.photoPreview}>
                      {invitation.groomPhoto ? (
                        <img src={invitation.groomPhoto} alt="Groom" />
                      ) : (
                        <span>📷</span>
                      )}
                    </div>
                    <button className={styles.uploadBtn}>Upload Foto</button>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Lengkap</label>
                    <input
                      type="text"
                      value={invitation.groomName}
                      onChange={(e) => handleChange('groomName', e.target.value)}
                      placeholder="Nama lengkap mempelai pria"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Panggilan</label>
                    <input
                      type="text"
                      value={invitation.groomNickname}
                      onChange={(e) => handleChange('groomNickname', e.target.value)}
                      placeholder="Nama panggilan"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Anak ke-</label>
                    <input
                      type="text"
                      value={invitation.groomChild}
                      onChange={(e) => handleChange('groomChild', e.target.value)}
                      placeholder="Putra pertama dari"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Ayah</label>
                    <input
                      type="text"
                      value={invitation.groomFather}
                      onChange={(e) => handleChange('groomFather', e.target.value)}
                      placeholder="Bapak ..."
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Ibu</label>
                    <input
                      type="text"
                      value={invitation.groomMother}
                      onChange={(e) => handleChange('groomMother', e.target.value)}
                      placeholder="Ibu ..."
                      className={styles.input}
                    />
                  </div>
                </div>

                {/* Bride */}
                <div className={styles.personCard}>
                  <h3 className={styles.personTitle}>👰 Mempelai Wanita</h3>
                  
                  <div className={styles.photoUpload}>
                    <div className={styles.photoPreview}>
                      {invitation.bridePhoto ? (
                        <img src={invitation.bridePhoto} alt="Bride" />
                      ) : (
                        <span>📷</span>
                      )}
                    </div>
                    <button className={styles.uploadBtn}>Upload Foto</button>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Lengkap</label>
                    <input
                      type="text"
                      value={invitation.brideName}
                      onChange={(e) => handleChange('brideName', e.target.value)}
                      placeholder="Nama lengkap mempelai wanita"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Panggilan</label>
                    <input
                      type="text"
                      value={invitation.brideNickname}
                      onChange={(e) => handleChange('brideNickname', e.target.value)}
                      placeholder="Nama panggilan"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Anak ke-</label>
                    <input
                      type="text"
                      value={invitation.brideChild}
                      onChange={(e) => handleChange('brideChild', e.target.value)}
                      placeholder="Putri kedua dari"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Ayah</label>
                    <input
                      type="text"
                      value={invitation.brideFather}
                      onChange={(e) => handleChange('brideFather', e.target.value)}
                      placeholder="Bapak ..."
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Ibu</label>
                    <input
                      type="text"
                      value={invitation.brideMother}
                      onChange={(e) => handleChange('brideMother', e.target.value)}
                      placeholder="Ibu ..."
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Event Tab */}
          {activeTab === 'event' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>📅 Detail Acara</h2>
              
              <div className={styles.eventGrid}>
                {/* Akad */}
                <div className={styles.eventCard}>
                  <h3 className={styles.eventTitle}>🕌 Akad Nikah</h3>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Tanggal</label>
                      <input
                        type="date"
                        value={invitation.akadDate}
                        onChange={(e) => handleChange('akadDate', e.target.value)}
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Waktu</label>
                      <input
                        type="time"
                        value={invitation.akadTime}
                        onChange={(e) => handleChange('akadTime', e.target.value)}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Tempat</label>
                    <input
                      type="text"
                      value={invitation.akadVenue}
                      onChange={(e) => handleChange('akadVenue', e.target.value)}
                      placeholder="Masjid Al-Ikhlas"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Alamat Lengkap</label>
                    <textarea
                      value={invitation.akadAddress}
                      onChange={(e) => handleChange('akadAddress', e.target.value)}
                      placeholder="Jl. Contoh No. 123, Jakarta"
                      className={styles.textarea}
                      rows={3}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Link Google Maps</label>
                    <input
                      type="url"
                      value={invitation.akadMapsUrl}
                      onChange={(e) => handleChange('akadMapsUrl', e.target.value)}
                      placeholder="https://maps.google.com/..."
                      className={styles.input}
                    />
                  </div>
                </div>

                {/* Reception */}
                <div className={styles.eventCard}>
                  <h3 className={styles.eventTitle}>🎉 Resepsi</h3>
                  
                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label>Tanggal</label>
                      <input
                        type="date"
                        value={invitation.receptionDate}
                        onChange={(e) => handleChange('receptionDate', e.target.value)}
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Waktu</label>
                      <input
                        type="time"
                        value={invitation.receptionTime}
                        onChange={(e) => handleChange('receptionTime', e.target.value)}
                        className={styles.input}
                      />
                    </div>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nama Tempat</label>
                    <input
                      type="text"
                      value={invitation.receptionVenue}
                      onChange={(e) => handleChange('receptionVenue', e.target.value)}
                      placeholder="Grand Ballroom Hotel"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Alamat Lengkap</label>
                    <textarea
                      value={invitation.receptionAddress}
                      onChange={(e) => handleChange('receptionAddress', e.target.value)}
                      placeholder="Jl. Contoh No. 456, Jakarta"
                      className={styles.textarea}
                      rows={3}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Link Google Maps</label>
                    <input
                      type="url"
                      value={invitation.receptionMapsUrl}
                      onChange={(e) => handleChange('receptionMapsUrl', e.target.value)}
                      placeholder="https://maps.google.com/..."
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Gallery Tab */}
          {activeTab === 'gallery' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>📸 Gallery Foto</h2>
              
              <div className={styles.galleryUpload}>
                <div className={styles.uploadZone}>
                  <span className={styles.uploadIcon}>📷</span>
                  <p>Drag & drop foto di sini</p>
                  <p className={styles.uploadHint}>atau klik untuk pilih file</p>
                  <button className={styles.uploadBtn}>Pilih Foto</button>
                </div>
              </div>

              <div className={styles.galleryGrid}>
                {invitation.gallery.length === 0 ? (
                  <div className={styles.emptyGallery}>
                    <span>🖼️</span>
                    <p>Belum ada foto</p>
                    <p className={styles.hint}>Upload foto-foto prewedding atau momen spesial kalian</p>
                  </div>
                ) : (
                  invitation.gallery.map((photo, index) => (
                    <div key={index} className={styles.galleryItem}>
                      <img src={photo} alt={`Gallery ${index + 1}`} />
                      <button className={styles.deletePhoto}>✕</button>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* Story Tab */}
          {activeTab === 'story' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>💕 Love Story</h2>
              <p className={styles.sectionDesc}>Ceritakan perjalanan cinta kalian</p>
              
              <div className={styles.storyList}>
                {invitation.loveStory.map((item, index) => (
                  <div key={index} className={styles.storyItem}>
                    <div className={styles.storyHeader}>
                      <span className={styles.storyNumber}>{index + 1}</span>
                      <button 
                        className={styles.removeBtn}
                        onClick={() => removeStoryItem(index)}
                      >
                        ✕
                      </button>
                    </div>
                    
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label>Tahun</label>
                        <input
                          type="text"
                          value={item.year}
                          onChange={(e) => handleStoryChange(index, 'year', e.target.value)}
                          placeholder="2020"
                          className={styles.input}
                        />
                      </div>
                      <div className={styles.formGroup} style={{ flex: 2 }}>
                        <label>Judul</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => handleStoryChange(index, 'title', e.target.value)}
                          placeholder="Pertama Bertemu"
                          className={styles.input}
                        />
                      </div>
                    </div>
                    
                    <div className={styles.formGroup}>
                      <label>Cerita</label>
                      <textarea
                        value={item.description}
                        onChange={(e) => handleStoryChange(index, 'description', e.target.value)}
                        placeholder="Ceritakan momen ini..."
                        className={styles.textarea}
                        rows={3}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button className={styles.addBtn} onClick={addStoryItem}>
                + Tambah Momen
              </button>
            </div>
          )}

          {/* Gift Tab */}
          {activeTab === 'gift' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>🎁 Gift / Amplop Digital</h2>
              <p className={styles.sectionDesc}>Tambahkan rekening untuk menerima hadiah dari tamu</p>
              
              <div className={styles.giftGrid}>
                <div className={styles.giftCard}>
                  <h3>🏦 Transfer Bank</h3>
                  
                  <div className={styles.formGroup}>
                    <label>Nama Bank</label>
                    <select
                      value={invitation.giftBankName}
                      onChange={(e) => handleChange('giftBankName', e.target.value)}
                      className={styles.select}
                    >
                      <option value="">Pilih Bank</option>
                      <option value="BCA">BCA</option>
                      <option value="Mandiri">Mandiri</option>
                      <option value="BNI">BNI</option>
                      <option value="BRI">BRI</option>
                      <option value="CIMB Niaga">CIMB Niaga</option>
                      <option value="BSI">BSI</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nomor Rekening</label>
                    <input
                      type="text"
                      value={invitation.giftBankAccount}
                      onChange={(e) => handleChange('giftBankAccount', e.target.value)}
                      placeholder="1234567890"
                      className={styles.input}
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label>Atas Nama</label>
                    <input
                      type="text"
                      value={invitation.giftBankHolder}
                      onChange={(e) => handleChange('giftBankHolder', e.target.value)}
                      placeholder="Nama pemilik rekening"
                      className={styles.input}
                    />
                  </div>
                </div>

                <div className={styles.giftCard}>
                  <h3>📱 E-Wallet</h3>
                  
                  <div className={styles.formGroup}>
                    <label>Jenis E-Wallet</label>
                    <select
                      value={invitation.giftEwalletName}
                      onChange={(e) => handleChange('giftEwalletName', e.target.value)}
                      className={styles.select}
                    >
                      <option value="">Pilih E-Wallet</option>
                      <option value="GoPay">GoPay</option>
                      <option value="OVO">OVO</option>
                      <option value="DANA">DANA</option>
                      <option value="ShopeePay">ShopeePay</option>
                      <option value="LinkAja">LinkAja</option>
                    </select>
                  </div>

                  <div className={styles.formGroup}>
                    <label>Nomor E-Wallet</label>
                    <input
                      type="text"
                      value={invitation.giftEwallet}
                      onChange={(e) => handleChange('giftEwallet', e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      className={styles.input}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Guests Tab */}
          {activeTab === 'guests' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>👥 Daftar Tamu</h2>
              
              <div className={styles.guestActions}>
                <button 
                  className={styles.addGuestBtn}
                  onClick={() => setShowAddGuest(true)}
                >
                  + Tambah Tamu
                </button>
                <button className={styles.importBtn}>📥 Import dari Excel</button>
                <button 
                  className={styles.blastBtn}
                  onClick={() => {
                    const unsentGuests = guests.filter(g => g.phone && g.attendance === 'pending');
                    if (unsentGuests.length === 0) {
                      alert('Tidak ada tamu dengan nomor WA yang belum diundang');
                      return;
                    }
                    if (confirm(`Kirim undangan ke ${unsentGuests.length} tamu via WhatsApp?`)) {
                      unsentGuests.forEach((g, i) => {
                        setTimeout(() => sendWhatsApp(g), i * 2000);
                      });
                    }
                  }}
                >
                  📤 Blast WhatsApp
                </button>
              </div>

              <div className={styles.guestStats}>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>{stats.total}</span>
                  <span className={styles.statLabel}>Total Tamu</span>
                </div>
                <div className={styles.statCard}>
                  <span className={styles.statNumber}>{stats.pending}</span>
                  <span className={styles.statLabel}>Belum RSVP</span>
                </div>
                <div className={`${styles.statCard} ${styles.hadir}`}>
                  <span className={styles.statNumber}>{stats.hadir}</span>
                  <span className={styles.statLabel}>Hadir</span>
                </div>
                <div className={`${styles.statCard} ${styles.tidakHadir}`}>
                  <span className={styles.statNumber}>{stats.tidakHadir}</span>
                  <span className={styles.statLabel}>Tidak Hadir</span>
                </div>
              </div>

              {/* Add Guest Modal */}
              {showAddGuest && (
                <div className={styles.modal}>
                  <div className={styles.modalContent}>
                    <h3>Tambah Tamu Baru</h3>
                    <div className={styles.formGroup}>
                      <label>Nama Tamu *</label>
                      <input
                        type="text"
                        value={newGuest.name}
                        onChange={(e) => setNewGuest({...newGuest, name: e.target.value})}
                        placeholder="Nama lengkap tamu"
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>No. WhatsApp</label>
                      <input
                        type="text"
                        value={newGuest.phone}
                        onChange={(e) => setNewGuest({...newGuest, phone: e.target.value})}
                        placeholder="08xxxxxxxxxx"
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Email</label>
                      <input
                        type="email"
                        value={newGuest.email}
                        onChange={(e) => setNewGuest({...newGuest, email: e.target.value})}
                        placeholder="email@example.com"
                        className={styles.input}
                      />
                    </div>
                    <div className={styles.formGroup}>
                      <label>Grup</label>
                      <select
                        value={newGuest.group}
                        onChange={(e) => setNewGuest({...newGuest, group: e.target.value})}
                        className={styles.select}
                      >
                        <option value="Umum">Umum</option>
                        <option value="Keluarga Pria">Keluarga Pria</option>
                        <option value="Keluarga Wanita">Keluarga Wanita</option>
                        <option value="Teman Pria">Teman Pria</option>
                        <option value="Teman Wanita">Teman Wanita</option>
                        <option value="Rekan Kerja">Rekan Kerja</option>
                        <option value="VIP">VIP</option>
                      </select>
                    </div>
                    <div className={styles.modalActions}>
                      <button 
                        className={styles.cancelBtn}
                        onClick={() => setShowAddGuest(false)}
                      >
                        Batal
                      </button>
                      <button 
                        className={styles.confirmBtn}
                        onClick={handleAddGuest}
                      >
                        Tambah Tamu
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {guests.length === 0 ? (
                <div className={styles.emptyGuests}>
                  <span>👥</span>
                  <h4>Belum ada tamu</h4>
                  <p>Tambahkan daftar tamu undangan Anda</p>
                </div>
              ) : (
                <div className={styles.guestList}>
                  <table className={styles.guestTable}>
                    <thead>
                      <tr>
                        <th>Nama</th>
                        <th>Grup</th>
                        <th>Status</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {guests.map((guest) => (
                        <tr key={guest.id}>
                          <td>
                            <div className={styles.guestName}>
                              <strong>{guest.name}</strong>
                              {guest.phone && <small>{guest.phone}</small>}
                            </div>
                          </td>
                          <td><span className={styles.guestGroup}>{guest.group}</span></td>
                          <td>
                            <span className={`${styles.guestStatus} ${styles[guest.attendance]}`}>
                              {guest.attendance === 'hadir' ? '✓ Hadir' : 
                               guest.attendance === 'tidak' ? '✗ Tidak Hadir' : '⏳ Pending'}
                            </span>
                          </td>
                          <td>
                            <div className={styles.guestActions2}>
                              <button 
                                className={styles.iconBtn}
                                onClick={() => copyGuestLink(guest.name)}
                                title="Salin Link"
                              >
                                🔗
                              </button>
                              {guest.phone && (
                                <button 
                                  className={styles.iconBtn}
                                  onClick={() => sendWhatsApp(guest)}
                                  title="Kirim WhatsApp"
                                >
                                  📱
                                </button>
                              )}
                              <button 
                                className={styles.iconBtn}
                                onClick={() => handleDeleteGuest(guest.id)}
                                title="Hapus"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* Share Tab */}
          {activeTab === 'share' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>🔗 Bagikan Undangan</h2>
              
              <div className={styles.shareGrid}>
                {/* QR Code */}
                <div className={styles.qrSection}>
                  <h3>📱 QR Code</h3>
                  <p>Scan QR code untuk membuka undangan</p>
                  
                  {qrCode ? (
                    <div className={styles.qrWrapper}>
                      <img src={qrCode} alt="QR Code" className={styles.qrImage} />
                      <button className={styles.downloadQr} onClick={downloadQR}>
                        ⬇️ Download QR
                      </button>
                    </div>
                  ) : (
                    <div className={styles.qrLoading}>
                      <div className={styles.spinner}></div>
                      <p>Generating QR...</p>
                    </div>
                  )}
                </div>

                {/* Share Link */}
                <div className={styles.linkSection}>
                  <h3>🔗 Link Undangan</h3>
                  <p>Bagikan link ini ke tamu-tamu Anda</p>
                  
                  <div className={styles.linkBox}>
                    <input 
                      type="text" 
                      value={shareLink}
                      readOnly
                      className={styles.linkInput}
                    />
                    <button 
                      className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
                      onClick={copyShareLink}
                    >
                      {copied ? '✓ Tersalin!' : '📋 Salin'}
                    </button>
                  </div>
                  
                  <div className={styles.shareButtons}>
                    <a 
                      href={`https://wa.me/?text=Anda diundang ke pernikahan ${invitation.groomNickname} %26 ${invitation.brideNickname}!%0A%0ABuka undangan: ${shareLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.whatsappBtn}
                    >
                      💬 Share via WhatsApp
                    </a>
                    <a 
                      href={`https://t.me/share/url?url=${shareLink}&text=Undangan Pernikahan ${invitation.groomNickname} %26 ${invitation.brideNickname}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.telegramBtn}
                    >
                      ✈️ Share via Telegram
                    </a>
                  </div>
                </div>
              </div>

              {/* Personal Links */}
              <div className={styles.personalLinks}>
                <h3>👤 Link Personal per Tamu</h3>
                <p>Buat link khusus dengan nama tamu yang akan ditampilkan di undangan</p>
                
                <div className={styles.personalLinkGenerator}>
                  <input
                    type="text"
                    placeholder="Masukkan nama tamu..."
                    className={styles.input}
                    id="guestNameInput"
                  />
                  <button 
                    className={styles.generateBtn}
                    onClick={() => {
                      const name = document.getElementById('guestNameInput').value;
                      if (name) {
                        const url = `${shareLink}?to=${encodeURIComponent(name)}`;
                        navigator.clipboard.writeText(url);
                        alert(`Link untuk "${name}" berhasil disalin!`);
                      }
                    }}
                  >
                    🔗 Generate & Copy
                  </button>
                </div>

                <div className={styles.linkExample}>
                  <strong>Contoh:</strong> {shareLink}?to=Bapak+Ahmad
                </div>
              </div>
            </div>
          )}

          {/* Settings Tab */}
          {activeTab === 'settings' && (
            <div className={styles.tabContent}>
              <h2 className={styles.sectionTitle}>⚙️ Pengaturan</h2>
              
              <div className={styles.settingsCard}>
                <h3>🔗 Link Undangan</h3>
                <div className={styles.linkBox}>
                  <input 
                    type="text" 
                    value={shareLink}
                    readOnly
                    className={styles.linkInput}
                  />
                  <button 
                    className={styles.copyBtn}
                    onClick={copyShareLink}
                  >
                    📋 Salin
                  </button>
                </div>
              </div>

              <div className={styles.settingsCard}>
                <h3>🎵 Background Music</h3>
                <div className={styles.formGroup}>
                  <label>URL Music (MP3)</label>
                  <input
                    type="url"
                    value={invitation.musicUrl}
                    onChange={(e) => handleChange('musicUrl', e.target.value)}
                    placeholder="https://example.com/music.mp3"
                    className={styles.input}
                  />
                </div>
              </div>

              <div className={styles.settingsCard}>
                <h3>📢 Status Publikasi</h3>
                <div className={styles.toggleRow}>
                  <span>Undangan aktif dan bisa diakses</span>
                  <label className={styles.toggle}>
                    <input
                      type="checkbox"
                      checked={invitation.isPublished}
                      onChange={(e) => handleChange('isPublished', e.target.checked)}
                    />
                    <span className={styles.slider}></span>
                  </label>
                </div>
              </div>

              <div className={styles.settingsCard}>
                <h3>📊 Statistik</h3>
                <div className={styles.statsRow}>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>0</span>
                    <span className={styles.statLabel}>Views</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>{guests.length}</span>
                    <span className={styles.statLabel}>Tamu</span>
                  </div>
                  <div className={styles.statItem}>
                    <span className={styles.statValue}>{stats.hadir}</span>
                    <span className={styles.statLabel}>RSVP Hadir</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default function EditorPage() {
  return (
    <Suspense fallback={
      <div className={styles.page}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Memuat editor...</p>
        </div>
      </div>
    }>
      <EditorContent />
    </Suspense>
  );
}
