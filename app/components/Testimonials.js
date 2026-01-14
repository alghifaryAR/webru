import Link from 'next/link';
import styles from './Testimonials.module.css';

const testimonials = [
  {
    id: 1,
    name: 'Andi & Bella',
    location: 'Jakarta',
    rating: 5,
    text: 'Undangannya cantik banget! Tamu-tamu kami banyak yang memuji. Proses editnya juga gampang, nggak perlu keahlian design.',
    template: 'Romantic Rose',
    emoji: '💑'
  },
  {
    id: 2,
    name: 'Dimas & Citra',
    location: 'Bandung',
    rating: 5,
    text: 'Worth it banget! Harganya terjangkau tapi hasilnya premium. Fitur RSVP sangat membantu menghitung tamu yang hadir.',
    template: 'Elegant Gold',
    emoji: '👫'
  },
  {
    id: 3,
    name: 'Fajar & Gita',
    location: 'Surabaya',
    rating: 5,
    text: 'Customer servicenya responsif banget. Ada kendala langsung dibantu. Undangan digitalnya bikin hemat budget kertas!',
    template: 'Minimalist White',
    emoji: '💏'
  },
  {
    id: 4,
    name: 'Hadi & Indah',
    location: 'Yogyakarta',
    rating: 5,
    text: 'Templatenya modern dan elegan. Suka banget sama fitur musik dan galeri fotonya. Recommended!',
    template: 'Garden Party',
    emoji: '💑'
  },
];

export default function Testimonials() {
  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.badge}>💬 Testimoni</span>
          <h2 className={styles.title}>
            Apa Kata Mereka tentang 
            <span className={styles.highlight}> UndanganKu</span>
          </h2>
          <p className={styles.subtitle}>
            10,000+ pasangan sudah mempercayai UndanganKu untuk hari spesial mereka
          </p>
        </div>

        {/* Grid */}
        <div className={styles.grid}>
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className={styles.card}>
              {/* Quote Icon */}
              <span className={styles.quoteIcon}>"</span>
              
              {/* Rating */}
              <div className={styles.rating}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i}>⭐</span>
                ))}
              </div>

              {/* Text */}
              <p className={styles.text}>{testimonial.text}</p>

              {/* Template */}
              <div className={styles.template}>
                Template: <strong>{testimonial.template}</strong>
              </div>

              {/* Author */}
              <div className={styles.author}>
                <span className={styles.avatar}>{testimonial.emoji}</span>
                <div className={styles.authorInfo}>
                  <span className={styles.name}>{testimonial.name}</span>
                  <span className={styles.location}>📍 {testimonial.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More */}
        <div className={styles.more}>
          <Link href="/testimonials" className="btn btn-outline">
            Lihat Semua Testimoni →
          </Link>
        </div>
      </div>
    </section>
  );
}
