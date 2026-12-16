import { useState } from 'react';
import { ExternalLink, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Sistem Kasir Pintar (AiPOS)",
    category: "Software",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800",
    description: "Sistem kasir cerdas dengan manajemen stok dan laporan harian otomatis.",
  },
  {
    id: 2,
    title: "Website E-Commerce",
    category: "Website",
    image: "https://images.unsplash.com/photo-1661956602116-aa6865609028?auto=format&fit=crop&q=80&w=800",
    description: "Toko online responsif dengan integrasi payment gateway dan kurir logistik.",
  },
  {
    id: 3,
    title: "Dashboard ERP Internal",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    description: "Sistem informasi terpusat untuk memantau performa HR, keuangan, dan aset.",
  },
  {
    id: 4,
    title: "Company Profile Interaktif",
    category: "Website",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
    description: "Meningkatkan kepercayaan audiens dengan desain landing page yang modern dan elegan.",
  },
  {
    id: 5,
    title: "Aplikasi Reservasi Klinik",
    category: "Software",
    image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800",
    description: "Sistem booking online dan rekam medis digital untuk klinik kesehatan.",
  },
  {
    id: 6,
    title: "Sistem Manajemen Inventori",
    category: "Enterprise",
    image: "https://images.unsplash.com/photo-1586528116311-ad8ed7c663be?auto=format&fit=crop&q=80&w=800",
    description: "Pantau stok gudang dengan barcode scanner dan peringatan stok menipis.",
  }
];

const CATEGORIES = ["Semua", "Website", "Software", "Enterprise"];

export default function VisualGallery() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredItems = GALLERY_ITEMS.filter(item => 
    activeCategory === "Semua" ? true : item.category === activeCategory
  );

  return (
    <section className="visual-gallery-section features">
      <div className="section-header">
        <h2>Kembangkan Bisnis Anda secara Online</h2>
        <p>Lihat berbagai portofolio dan studi kasus bagaimana perangkat lunak kami telah membantu proses digitalisasi bisnis klien.</p>
      </div>

      <div className="gallery-filters">
        {CATEGORIES.map(category => (
          <button 
            key={category}
            className={`gallery-filter-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <motion.div layout className="gallery-grid">
        <AnimatePresence>
          {filteredItems.map(item => (
            <motion.div 
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="gallery-card"
            >
              <div className="gallery-card-image">
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-card-overlay">
                  <a href="#portfolio" className="gallery-card-link" aria-label={`Lihat ${item.title}`}>
                    <ExternalLink size={22} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="gallery-card-content">
                <span className="gallery-card-category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="gallery-card-features">
                  <span><CheckCircle size={14} /> UI/UX Modern</span>
                  <span><CheckCircle size={14} /> Responsif</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
