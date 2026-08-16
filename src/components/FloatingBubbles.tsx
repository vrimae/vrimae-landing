import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import './FloatingBubbles.css';

const BUBBLES = [
  { id: 1, text: "Desain premium & kustom", top: "15%", left: "70%" },
  { id: 2, text: "Butuh website perusahaan yang cepat?", top: "25%", left: "55%" },
  { id: 3, text: "Keamanan data terjamin?", top: "35%", left: "15%" },
  { id: 4, text: "Tingkatkan SEO", top: "42%", left: "85%" },
  { id: 5, text: "Bisa integrasi API pihak ke-3", top: "50%", left: "78%" },
  { id: 6, text: "Otomatisasi alur kerja bisnis", top: "60%", left: "75%" },
  { id: 7, text: "Garansi pemeliharaan setelah rilis", top: "72%", left: "60%" },
  { id: 8, text: "Website lambat?", top: "75%", left: "88%" },
  { id: 9, text: "Butuh sistem ERP buatan lokal?", top: "82%", left: "10%" },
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
        // Create pseudo-random subtle movements based on index
        const yOffset = (i % 2 === 0 ? 1 : -1) * (15 + (i * 2));
        const xOffset = (i % 3 === 0 ? -1 : 1) * (10 + (i * 3));
        const duration = 6 + (i % 4) * 1.5;
        const delay = i * 0.2;

        return (
          <motion.div
            key={bubble.id}
            className="floating-bubble"
            style={{ top: bubble.top, left: bubble.left }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: 1, 
              scale: 1,
              y: [0, yOffset, 0],
              x: [0, xOffset, 0]
            }}
            transition={{
              opacity: { duration: 1, delay },
              scale: { duration: 1, delay },
              y: { duration, repeat: Infinity, ease: "easeInOut", delay },
              x: { duration: duration + 1, repeat: Infinity, ease: "easeInOut", delay: delay + 0.5 }
            }}
          >
            {bubble.text}
          </motion.div>
        );
      })}
    </div>
  );
}
