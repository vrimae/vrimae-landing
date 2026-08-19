import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './FloatingBubbles.css';

const BUBBLES = [
  { id: 1, text: "Desain premium & kustom", top: "15%" },
  { id: 2, text: "Butuh website perusahaan yang cepat?", top: "25%" },
  { id: 3, text: "Keamanan data terjamin?", top: "35%" },
  { id: 4, text: "Tingkatkan SEO", top: "45%" },
  { id: 5, text: "Bisa integrasi API pihak ke-3", top: "55%" },
  { id: 6, text: "Otomatisasi alur kerja bisnis", top: "65%" },
  { id: 7, text: "Garansi pemeliharaan setelah rilis", top: "75%" },
  { id: 8, text: "Website lambat?", top: "85%" },
  { id: 9, text: "Butuh sistem ERP buatan lokal?", top: "20%" },
  { id: 10, text: "Hosting super cepat", top: "40%" },
  { id: 11, text: "Desain responsif mobile", top: "60%" },
  { id: 12, text: "Manajemen stok otomatis", top: "80%" },
  { id: 13, text: "Kecepatan server maksimal", top: "18%" },
  { id: 14, text: "Desain UI/UX eksklusif", top: "28%" },
  { id: 15, text: "Skalabilitas tanpa batas", top: "38%" },
  { id: 16, text: "Dukungan pelanggan 24/7", top: "48%" },
  { id: 17, text: "Website anti-down", top: "58%" },
  { id: 18, text: "Sistem POS pintar", top: "68%" },
  { id: 19, text: "Aplikasi kasir online", top: "78%" },
  { id: 20, text: "Integrasi payment gateway", top: "88%" },
  { id: 21, text: "Custom domain & SSL aman", top: "22%" },
  { id: 22, text: "Pengembangan aplikasi custom", top: "32%" },
  { id: 23, text: "Solusi e-commerce lengkap", top: "52%" },
  { id: 24, text: "Analitik pengunjung real-time", top: "72%" },
];

export default function FloatingBubbles() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="floating-bubbles-container">
      {BUBBLES.map((bubble, i) => {
        // Slight vertical bobbing
        const yOffset = (i % 2 === 0 ? -1 : 1) * (20 + (i * 5)); 
        
        // Very long duration so it glides slowly across the screen
        const duration = 20 + (i % 4) * 4; 
        
        // Large staggered delay so they appear one by one continuously
        const delay = i * 2.2; 

        return (
          <motion.div
            key={bubble.id}
            className="floating-bubble"
            style={{ top: bubble.top }}
            initial={{ opacity: 0, x: '100vw', scale: 0.8 }}
            animate={{ 
              opacity: [0, 1, 1, 0], // Muncul perlahan, bertahan, lalu hilang perlahan di ujung
              scale: [0.8, 1, 1, 0.8],
              x: ['100vw', '-100vw'], // Bergerak lurus dari ujung kanan ke ujung kiri
              y: [0, yOffset, -yOffset, 0] // Melayang naik turun dengan lembut
            }}
            transition={{
              opacity: { duration: duration, repeat: Infinity, ease: "linear", delay: delay },
              scale: { duration: duration, repeat: Infinity, ease: "linear", delay: delay },
              x: { duration: duration, repeat: Infinity, ease: "linear", delay: delay }, // Linear agar konstan jalannya
              y: { duration: duration * 0.6, repeat: Infinity, ease: "easeInOut", delay: delay } // y-axis bisa easeInOut
            }}
          >
            <Star className="icon-small" />
            <span>{bubble.text}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
