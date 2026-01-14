import Link from 'next/link';
import styles from './page.module.css';

export const metadata = {
  title: 'Tentang Kami - UndanganKu',
  description: 'Kenali lebih dekat UndanganKu, platform undangan digital pernikahan terbaik di Indonesia.',
};

const team = [
  { name: 'Andi Pratama', role: 'Founder & CEO', emoji: '👨‍💼' },
  { name: 'Bella Sari', role: 'Head of Design', emoji: '👩‍🎨' },
  { name: 'Candra Wijaya', role: 'Lead Developer', emoji: '👨‍💻' },
  { name: 'Dina Kusuma', role: 'Customer Success', emoji: '👩‍💼' },
];

const stats = [
  { number: '10,000+', label: 'Pasangan Bahagia', emoji: '💑' },
  { number: '100+', label: 'Template Premium', emoji: '🎨' },
  { number: '50+', label: 'Fitur Lengkap', emoji: '⚡' },
  { number: '4.9★', label: 'Rating App Store', emoji: '⭐' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <span className={styles.badge}>💒 Tentang Kami</span>
          <h1 className={styles.title}>
            Membantu Pasangan Indonesia
            <span className={styles.highlight}> Merayakan Cinta</span>
          </h1>
          <p className={styles.subtitle}>
            Kami percaya setiap pernikahan layak mendapatkan undangan yang indah, 
            tanpa harus menguras kantong atau merusak lingkungan.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className={styles.story}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div className={styles.storyContent}>
              <span className={styles.storyBadge}>📖 Our Story</span>
              <h2>Berawal dari Pengalaman Pribadi</h2>
              <p>
                UndanganKu lahir pada tahun 2020, saat pandemi membatasi perayaan pernikahan. 
                Kami melihat banyak pasangan kesulitan membagikan undangan ke tamu mereka.
              </p>
              <p>
                Dari situlah ide kami muncul: bagaimana jika undangan pernikahan bisa dibuat 
                secara digital, cantik, praktis, dan ramah lingkungan?
              </p>
              <p>
                Kini, UndanganKu telah membantu lebih dari 10,000 pasangan di seluruh Indonesia 
                untuk berbagi kebahagiaan mereka melalui undangan digital yang cantik.
              </p>
            </div>
            <div className={styles.storyImage}>
              <div className={styles.storyCard}>
                <span className={styles.storyEmoji}>💕</span>
                <span className={styles.storyText}>Love Made Digital</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className={styles.stats}>
        <div className={styles.container}>
          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={styles.statCard}>
                <span className={styles.statEmoji}>{stat.emoji}</span>
                <span className={styles.statNumber}>{stat.number}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className={styles.values}>
        <div className={styles.container}>
          <h2 className={styles.valuesTitle}>Nilai-Nilai Kami</h2>
          <div className={styles.valuesGrid}>
            <div className={styles.valueCard}>
              <span className={styles.valueEmoji}>🌱</span>
              <h3>Ramah Lingkungan</h3>
              <p>Kurangi penggunaan kertas dengan undangan digital yang sustainable</p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueEmoji}>💰</span>
              <h3>Terjangkau</h3>
              <p>Harga transparan tanpa biaya tersembunyi, sesuai budget</p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueEmoji}>✨</span>
              <h3>Berkualitas</h3>
              <p>Design premium dengan standar tinggi untuk hari spesialmu</p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueEmoji}>🤝</span>
              <h3>Support 24/7</h3>
              <p>Kami siap membantu kapanpun kamu membutuhkan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className={styles.team}>
        <div className={styles.container}>
          <h2 className={styles.teamTitle}>Tim Kami</h2>
          <p className={styles.teamSubtitle}>
            Orang-orang passionate yang berkomitmen membuat hari pernikahanmu lebih spesial
          </p>
          <div className={styles.teamGrid}>
            {team.map((member, index) => (
              <div key={index} className={styles.teamCard}>
                <span className={styles.teamEmoji}>{member.emoji}</span>
                <h3 className={styles.teamName}>{member.name}</h3>
                <span className={styles.teamRole}>{member.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.cta}>
        <div className={styles.container}>
          <h2>Siap Membuat Undangan Impianmu?</h2>
          <p>Bergabung dengan ribuan pasangan yang sudah mempercayai UndanganKu</p>
          <div className={styles.ctaButtons}>
            <Link href="/templates" className="btn btn-primary btn-lg">
              Lihat Template
            </Link>
            <Link href="/contact" className="btn btn-outline btn-lg">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
