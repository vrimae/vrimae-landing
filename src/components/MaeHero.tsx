import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import './MaeHero.css';

const FLOATING_QUESTIONS = [
  { text: "Berapa biaya pembuatan website?", pos: { top: "20%", left: "6%" }, delay: 0 },
  { text: "Apakah ada biaya bulanan?", pos: { top: "16%", right: "8%" }, delay: 0.8 },
  { text: "Apakah bisa request custom fitur?", pos: { top: "48%", right: "4%" }, delay: 1.6 },
  { text: "Berapa lama waktu pengerjaannya?", pos: { bottom: "18%", left: "6%" }, delay: 1.2 },
  { text: "Bagaimana sistem pembayarannya?", pos: { bottom: "16%", right: "10%" }, delay: 0.4 },
];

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

  const openMaeChat = (question?: string) => {
    window.dispatchEvent(new CustomEvent('open-mae-chat', { detail: { question } }));
  };

  return (
    <section className="mae-hero-page" aria-labelledby="mae-hero-heading">
      <div className="mae-bg-gradient" aria-hidden="true"></div>

      {/* Desktop floating question pills */}
      <div className="mae-floating-layer" aria-hidden="false">
        {FLOATING_QUESTIONS.map((item, idx) => (
          <motion.button
            key={idx}
            type="button"
            className="mae-floating-pill"
            style={item.pos}
            onClick={() => openMaeChat(item.text)}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: item.delay }}
          >
            {item.text}
          </motion.button>
        ))}
      </div>

      <div className="mae-hero-content">
        <button
          type="button"
          className="mae-character-btn"
          onClick={handleMaeClick}
          aria-label="Mae AI"
        >
          <motion.div
            className={`mae-character-large ${isAngry ? 'angry' : ''}`}
            animate={!isAngry ? { y: [0, -16, 0] } : {}}
            transition={!isAngry ? { duration: 1.5, repeat: Infinity, ease: "easeInOut" } : {}}
          >
            <div className="mae-eye-large left"></div>
            <div className="mae-eye-large right"></div>
          </motion.div>
        </button>

        <h2 id="mae-hero-heading" className="mae-hero-title">
          Hai aku Mae,<br />Asisten Bertanya Anda
        </h2>

        {/* Mobile/Tablet question chips */}
        <div className="mae-mobile-pills">
          {FLOATING_QUESTIONS.map((item, idx) => (
            <button
              key={idx}
              type="button"
              className="mae-chip-pill"
              onClick={() => openMaeChat(item.text)}
            >
              {item.text}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="mae-btn-start"
          onClick={() => openMaeChat()}
        >
          Mulai
        </button>
      </div>
    </section>
  );
}
