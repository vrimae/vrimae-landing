import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';
import './MaeAI.css';
import { useLanguage } from '../contexts/LanguageContext';

export default function MaeAI() {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();
  
  const [tapCount, setTapCount] = useState(0);
  const [isAngry, setIsAngry] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);

  const handleMaeClick = () => {
    if (isAngry) return; // if she's already angry, ignore taps

    const newTapCount = tapCount + 1;
    setTapCount(newTapCount);

    if (tapTimeoutRef.current) {
      window.clearTimeout(tapTimeoutRef.current);
    }

    if (newTapCount >= 3) {
      setIsAngry(true);
      setIsOpen(false);
      // Calm down after 5 seconds
      setTimeout(() => {
        setIsAngry(false);
        setTapCount(0);
      }, 5000);
    } else {
      // Toggle chat if not angry
      setIsOpen(!isOpen);
      
      // Reset tap count if they don't tap again within 2 seconds
      tapTimeoutRef.current = window.setTimeout(() => {
        setTapCount(0);
      }, 2000);
    }
  };

  return (
    <div className="mae-ai-container">
      <AnimatePresence>
        {isOpen && !isAngry && (
          <motion.div 
            className="mae-chat-window"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mae-header">
              <div className="mae-header-info">
                <div className="mae-avatar-small">
                  <div className="mae-character" style={{ width: 36, height: 36 }}>
                    <div className="mae-eye left" style={{ width: 5, height: 5 }}></div>
                    <div className="mae-eye right" style={{ width: 5, height: 5 }}></div>
                  </div>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Mae</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.8 }}>
                    {language === 'id' ? 'Asisten AI Vrimae' : 'Vrimae AI Assistant'}
                  </p>
                </div>
              </div>
              <button className="mae-close-btn" onClick={() => { setIsOpen(false); setTapCount(0); }}>
                <X size={20} />
              </button>
            </div>
            
            <div className="mae-messages">
              <div className="mae-message mae-message-bot">
                <div className="mae-message-content">
                  {language === 'id' 
                    ? 'Halo! Saya Mae. Ada yang bisa saya bantu hari ini terkait layanan Vrimae?' 
                    : 'Hello! I am Mae. How can I help you today with Vrimae services?'}
                </div>
              </div>
            </div>

            <div className="mae-input-area">
              <input 
                type="text" 
                placeholder={language === 'id' ? 'Ketik pesan...' : 'Type a message...'} 
                className="mae-input"
              />
              <button className="mae-send-btn">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button 
        className={`mae-trigger ${isOpen ? 'active' : ''} ${isAngry ? 'angry-trigger' : ''}`}
        onClick={handleMaeClick}
        aria-label="Chat with Mae AI"
      >
        <div className={`mae-character ${isAngry ? 'angry' : ''}`}>
          <div className="mae-eye left"></div>
          <div className="mae-eye right"></div>
        </div>
      </button>
    </div>
  );
}
