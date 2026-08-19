import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send } from 'lucide-react';
import './MaeAI.css';
import { useLanguage } from '../contexts/LanguageContext';

export default function MaeAI() {
  const [isOpen, setIsOpen] = useState(false);
  const { language } = useLanguage();

  return (
    <div className="mae-ai-container">
      <AnimatePresence>
        {isOpen && (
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
                  <div className="mae-orb-small"></div>
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600 }}>Mae</h3>
                  <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.8 }}>
                    {language === 'id' ? 'Asisten AI Vrimae' : 'Vrimae AI Assistant'}
                  </p>
                </div>
              </div>
              <button className="mae-close-btn" onClick={() => setIsOpen(false)}>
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
        className={`mae-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chat with Mae AI"
      >
        <div className="mae-orb">
          <Sparkles className="mae-icon" size={24} />
        </div>
      </button>
    </div>
  );
}
