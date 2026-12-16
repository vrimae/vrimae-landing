import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, ArrowRight } from 'lucide-react';
import './MaeAI.css';
import { useLanguage } from '../contexts/LanguageContext';

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
};

const PREDEFINED_QUESTIONS_ID = [
  "Berapa estimasi biaya pembuatan website?",
  "Berapa lama proses pembuatan aplikasi?",
  "Apakah Vrimae melayani pembuatan aplikasi kasir (POS)?",
  "Saya ingin konsultasi langsung",
];

const PREDEFINED_QUESTIONS_EN = [
  "How much does a custom website cost?",
  "How long does app development take?",
  "Do you build POS / cashier applications?",
  "I want to schedule a direct consultation",
];

export default function MaeAI() {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'ai',
      text: 'Halo! Saya Mae, asisten virtual Vrimae. Ada yang bisa saya bantu terkait pembuatan website, aplikasi, atau sistem informasi?',
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const [tapCount, setTapCount] = useState(0);
  const [isAngry, setIsAngry] = useState(false);
  const tapTimeoutRef = useRef<number | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSend = useCallback((text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    window.setTimeout(() => {
      const lower = trimmed.toLowerCase();
      let aiText = language === 'id'
        ? "Terima kasih atas pertanyaannya! Untuk berdiskusi lebih detail, tim kami siap membantu Anda. Silakan hubungi kami via WhatsApp."
        : "Thank you for your question! To discuss the details further, our team is ready to help via WhatsApp.";

      if (lower.includes('biaya') || lower.includes('harga') || lower.includes('cost') || lower.includes('price') || lower.includes('bulanan')) {
        aiText = language === 'id'
          ? "Biaya pembuatan bervariasi bergantung pada kompleksitas fitur dan skala sistem. Kami menawarkan harga kompetitif mulai dari Rp 1.500.000 untuk company profile standar. Mari diskusikan detailnya via WhatsApp!"
          : "Development cost depends on feature complexity and system scale. Standard company profile websites start from competitive rates. Let's discuss your requirements on WhatsApp!";
      } else if (lower.includes('lama') || lower.includes('waktu') || lower.includes('long') || lower.includes('time')) {
        aiText = language === 'id'
          ? "Untuk website company profile biasanya memakan waktu 1-2 minggu. Untuk sistem informasi atau aplikasi kustom (ERP/POS), estimasinya 1-3 bulan tergantung kompleksitas."
          : "Corporate profile websites usually take 1-2 weeks, while custom information systems (ERP/POS) take 1-3 months depending on complexity.";
      } else if (lower.includes('kasir') || lower.includes('pos')) {
        aiText = language === 'id'
          ? "Tentu saja! Kami memiliki produk AiPOS (Sistem Kasir Pintar) yang dapat disesuaikan (custom) dengan alur operasional toko Anda."
          : "Certainly! We offer AiPOS (Smart Point of Sales) that can be customized to match your store's exact operational workflow.";
      } else if (lower.includes('custom') || lower.includes('fitur') || lower.includes('pembayaran')) {
        aiText = language === 'id'
          ? "Semua fitur dapat disesuaikan dengan kebutuhan bisnis Anda, dengan sistem pembayaran bertahap sesuai progres pengerjaan."
          : "All features are fully customizable to your business needs, with milestone-based payment terms.";
      }

      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), sender: 'ai', text: aiText }
      ]);
      setIsTyping(false);
    }, 800);
  }, [language]);

  // Listen for "Mulai" / floating question pills from MaeHero
  useEffect(() => {
    const onOpenMae = (event: Event) => {
      const customEvent = event as CustomEvent<{ question?: string }>;
      setIsAngry(false);
      setTapCount(0);
      setIsOpen(true);
      if (customEvent.detail?.question) {
        handleSend(customEvent.detail.question);
      }
    };
    window.addEventListener('open-mae-chat', onOpenMae);
    return () => window.removeEventListener('open-mae-chat', onOpenMae);
  }, [handleSend]);

  const handleMaeClick = () => {
    if (isAngry) return;

    const newTapCount = tapCount + 1;
    setTapCount(newTapCount);

    if (tapTimeoutRef.current) {
      window.clearTimeout(tapTimeoutRef.current);
    }

    if (newTapCount >= 3) {
      setIsAngry(true);
      setIsOpen(false);
      window.setTimeout(() => {
        setIsAngry(false);
        setTapCount(0);
      }, 5000);
    } else {
      setIsOpen((prev) => !prev);
      tapTimeoutRef.current = window.setTimeout(() => {
        setTapCount(0);
      }, 2000);
    }
  };

  const predefined = language === 'id' ? PREDEFINED_QUESTIONS_ID : PREDEFINED_QUESTIONS_EN;

  return (
    <div className="mae-ai-container">
      <AnimatePresence>
        {isOpen && !isAngry && (
          <motion.div
            className="mae-chat-window"
            role="dialog"
            aria-label="Chat dengan Mae AI"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mae-header">
              <div className="mae-header-info">
                <div className="mae-avatar-small">
                  <div className="mae-character mae-character--sm">
                    <div className="mae-eye left"></div>
                    <div className="mae-eye right"></div>
                  </div>
                </div>
                <div>
                  <h3 className="mae-header-title">Mae</h3>
                  <p className="mae-header-sub">
                    {language === 'id' ? 'Asisten AI Vrimae' : 'Vrimae AI Assistant'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="mae-close-btn"
                aria-label={language === 'id' ? 'Tutup chat Mae' : 'Close Mae chat'}
                onClick={() => { setIsOpen(false); setTapCount(0); }}
              >
                <X size={20} />
              </button>
            </div>

            <div className="mae-messages">
              {messages.map((msg) => (
                <div key={msg.id} className={`mae-message mae-message-${msg.sender}`}>
                  <div className="mae-message-content">{msg.text}</div>
                </div>
              ))}

              {isTyping && (
                <div className="mae-message mae-message-ai">
                  <div className="mae-message-content mae-typing">
                    <span className="mae-dot"></span>
                    <span className="mae-dot"></span>
                    <span className="mae-dot"></span>
                  </div>
                </div>
              )}

              {messages.length === 1 && !isTyping && (
                <div className="mae-suggestions">
                  <p>{language === 'id' ? 'Pertanyaan populer:' : 'Popular questions:'}</p>
                  {predefined.map((q, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className="mae-suggestion-btn"
                      onClick={() => handleSend(q)}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {messages.length > 1 && !isTyping && (
              <div className="mae-cta-bottom">
                <a href="https://wa.me/85545832075" target="_blank" rel="noreferrer">
                  {language === 'id' ? 'Konsultasi Langsung via WhatsApp' : 'Consult directly via WhatsApp'}
                  <ArrowRight size={14} />
                </a>
              </div>
            )}

            <form
              className="mae-input-area"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputValue);
              }}
            >
              <label htmlFor="mae-chat-input" className="sr-only">
                {language === 'id' ? 'Ketik pesan untuk Mae' : 'Type a message to Mae'}
              </label>
              <input
                id="mae-chat-input"
                type="text"
                placeholder={language === 'id' ? 'Ketik pesan...' : 'Type a message...'}
                className="mae-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              <button
                type="submit"
                className="mae-send-btn"
                disabled={!inputValue.trim() || isTyping}
                aria-label={language === 'id' ? 'Kirim pesan' : 'Send message'}
              >
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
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
