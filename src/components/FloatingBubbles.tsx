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
  { id: 10, text: "Hosting super cepat", top: "10%", left: "20%" },
  { id: 11, text: "Desain responsif mobile", top: "20%", left: "80%" },
  { id: 12, text: "Manajemen stok otomatis", top: "85%", left: "35%" },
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
        // Wider horizontal movement for left/right wandering
        const xOffset = (i % 2 === 0 ? 1 : -1) * (150 + (i * 20)); 
        // Slight vertical bobbing
        const yOffset = (i % 3 === 0 ? -1 : 1) * (30 + (i * 5)); 
        
        // Slower, longer animation cycle so it feels calm
        const duration = 12 + (i % 4) * 3; 
        const delay = i * 0.5; // Staggered start times

        return (
          <motion.div
            key={bubble.id}
            className="floating-bubble"
            style={{ top: bubble.top, left: bubble.left }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ 
              opacity: [0, 1, 1, 0], // Fades in, stays visible, fades out
              scale: [0.8, 1, 1, 0.8],
              x: [0, xOffset, -xOffset * 0.5, 0], // Wanders left and right
              y: [0, yOffset, -yOffset, 0] // Bobs up and down
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: delay
            }}
          >
            {bubble.text}
          </motion.div>
        );
      })}
    </div>
  );
}
