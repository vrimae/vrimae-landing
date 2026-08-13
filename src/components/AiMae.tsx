import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot, User, ArrowRight } from 'lucide-react';

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
};

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    sender: 'ai',
    text: 'Halo! Saya Mae, asisten virtual Vrimae. Ada yang bisa saya bantu terkait pembuatan website, aplikasi, atau sistem informasi?',
  }
];

const PREDEFINED_QUESTIONS = [
  "Berapa estimasi biaya pembuatan website?",
  "Berapa lama proses pembuatan aplikasi?",
  "Apakah Vrimae melayani pembuatan aplikasi kasir (POS)?",
  "Saya ingin konsultasi langsung",
];

export default function AiMae() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text.trim(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiText = "Terima kasih atas pertanyaannya! Untuk berdiskusi lebih detail, tim kami siap membantu Anda. Silakan hubungi kami via WhatsApp.";
      
      if (text.toLowerCase().includes('biaya') || text.toLowerCase().includes('harga')) {
        aiText = "Biaya pembuatan bervariasi bergantung pada kompleksitas fitur dan skala sistem. Kami menawarkan harga yang kompetitif mulai dari Rp 1.500.000 untuk company profile standar. Mari diskusikan detailnya via WhatsApp!";
      } else if (text.toLowerCase().includes('lama') || text.toLowerCase().includes('waktu')) {
        aiText = "Untuk website company profile biasanya memakan waktu 1-2 minggu. Untuk sistem informasi atau aplikasi kustom (ERP/POS), estimasinya 1-3 bulan tergantung kompleksitas.";
      } else if (text.toLowerCase().includes('kasir') || text.toLowerCase().includes('pos')) {
        aiText = "Tentu saja! Kami memiliki produk AiPOS (Sistem Kasir Pintar) yang dapat disesuaikan (custom) dengan alur operasional toko Anda.";
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: aiText,
      };
      
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1000);
  };

  return (
    <div className="aimae-container">
      {/* Floating Button */}
      <button 
        className={`aimae-toggle ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Tanya Mae"
      >
        {isOpen ? <X size={24} /> : <MessageSquare size={28} />}
      </button>

      {/* Chat Window */}
      <div className={`aimae-window ${isOpen ? 'open' : ''}`}>
        <div className="aimae-header">
          <div className="aimae-avatar">
            <Bot size={24} />
          </div>
          <div className="aimae-header-text">
            <h3>AI Mae</h3>
            <span>Asisten Virtual Vrimae</span>
          </div>
          <button className="aimae-close" onClick={() => setIsOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="aimae-body">
          <div className="aimae-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`aimae-message-wrapper ${msg.sender}`}>
                {msg.sender === 'ai' && (
                  <div className="aimae-msg-avatar">
                    <Bot size={16} />
                  </div>
                )}
                <div className={`aimae-bubble ${msg.sender}`}>
                  <p>{msg.text}</p>
                </div>
                {msg.sender === 'user' && (
                  <div className="aimae-msg-avatar">
                    <User size={16} />
                  </div>
                )}
              </div>
            ))}
            
            {isTyping && (
              <div className="aimae-message-wrapper ai">
                <div className="aimae-msg-avatar">
                  <Bot size={16} />
                </div>
                <div className="aimae-bubble ai typing">
                  <span className="dot"></span>
                  <span className="dot"></span>
                  <span className="dot"></span>
                </div>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="aimae-suggestions">
              <p>Pertanyaan populer:</p>
              {PREDEFINED_QUESTIONS.map((q, idx) => (
                <button 
                  key={idx} 
                  className="aimae-suggestion-btn"
                  onClick={() => handleSend(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="aimae-footer">
          <input 
            type="text" 
            placeholder="Ketik pesan Anda..." 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSend(inputValue);
              }
            }}
          />
          <button 
            className="aimae-send-btn" 
            onClick={() => handleSend(inputValue)}
            disabled={!inputValue.trim() || isTyping}
          >
            <Send size={18} />
          </button>
        </div>
        
        {messages.length > 1 && !isTyping && (
          <div className="aimae-cta-bottom">
            <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer">
              Konsultasi Langsung via WhatsApp <ArrowRight size={14} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
