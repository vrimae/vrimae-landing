import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './MaeHero.css';

export default function MaeHero() {
  const [tapCount, setTapCount] = useState(0);
  const [isAngry, setIsAngry] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);

  const handleMaeClick = () => {
    if (isAngry) return;

    const newTapCount = tapCount + 1;
    setTapCount(newTapCount);

    if (tapTimeoutRef.current) {
      window.clearTimeout(tapTimeoutRef.current);
    }

    if (newTapCount >= 3) {
      setIsAngry(true);
      setTimeout(() => {
        setIsAngry(false);
        setTapCount(0);
      }, 5000);
    } else {
      tapTimeoutRef.current = window.setTimeout(() => {
        setTapCount(0);
      }, 2000);
    }
  };

  const floatingTexts = [
    { text: "Berapa biaya pembuatan website?", top: "35%", left: "15%", delay: 0 },
    { text: "Apakah ada biaya bulanan?", top: "25%", left: "70%", delay: 1 },
    { text: "Apakah bisa request custom fitur?", top: "45%", left: "75%", delay: 2 },
    { text: "Berapa lama waktu pengerjaannya?", top: "75%", left: "20%", delay: 1.5 },
    { text: "Bagaimana sistem pembayarannya?", top: "70%", left: "60%", delay: 0.5 },
  ];

  return (
    <section className="mae-hero-page">
      <div className="mae-bg-gradient"></div>
      
      {/* Floating texts */}
      {floatingTexts.map((item, idx) => (
        <motion.div 
          key={idx}
          className="mae-floating-pill"
          style={{ top: item.top, left: item.left }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
        >
          {item.text}
        </motion.div>
      ))}

      <div className="mae-hero-content">
        <button 
          className="mae-character-btn" 
          onClick={handleMaeClick}
          aria-label="Mae AI"
        >
          <motion.div 
            className={`mae-character-large ${isAngry ? 'angry' : ''}`}
            animate={!isAngry ? { y: [0, -20, 0] } : {}}
            transition={!isAngry ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : {}}
          >
            <div className="mae-eye-large left"></div>
            <div className="mae-eye-large right"></div>
          </motion.div>
        </button>

        <h1 className="mae-hero-title">
          Hai aku Mae,<br/>Asisten Bertanya Anda
        </h1>

        <button className="mae-btn-start">
          Mulai
        </button>
      </div>
    </section>
  );
}
