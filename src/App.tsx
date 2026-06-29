import { useEffect, useState } from 'react';
import { ArrowRight, BarChart2, Briefcase, Zap, Shield, Globe, Star, MessageCircle } from 'lucide-react';
import Logo from './components/Logo';
import './index.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [waMessage, setWaMessage] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="landing-page">
      {/* Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo">
            <Logo width={36} height={32} />
            <span className="logo-text">Vrimae</span>
          </div>
          <div className="nav-links">
            <a href="#features">Fitur</a>
            <a href="#products">Produk</a>
            <a href="#pricing">Biaya</a>
            <a href="#contact">Kontak</a>
          </div>
          <div className="nav-actions">
            <a href="https://matcha-saas.vercel.app" className="btn btn-outline">Masuk</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <div className="glow glow-1"></div>
          <div className="glow glow-2"></div>
        </div>
        <div className="hero-content">
          <div className="badge">
            <Star className="icon-small" />
            <span>Platform Manajemen & Analitik Terpadu</span>
          </div>
          <h1 className="hero-title">
            Masa Depan Bisnis Anda <br />
            <span className="text-gradient">Dimulai di Sini.</span>
          </h1>
          <p className="hero-subtitle">
            Vrimae menghadirkan ekosistem perangkat lunak pintar untuk mengelola operasional harian dan menganalisis performa data secara real-time.
          </p>
          <div className="hero-cta">
            <a href="#products" className="btn btn-primary btn-large group">
              <Briefcase className="icon-medium" />
              Lihat Daftar Produk
              <ArrowRight className="icon-arrow group-hover" />
            </a>
          </div>
        </div>
        
        {/* Dashboard Mockup / Illustration */}
        <div className="hero-mockup-container">
          <div className="mockup-window">
            <div className="mockup-header">
              <div className="dots">
                <span></span><span></span><span></span>
              </div>
            </div>
            <div className="mockup-body">
              <div className="mockup-sidebar"></div>
              <div className="mockup-content">
                <div className="mockup-cards">
                  <div className="m-card skeleton pulse"></div>
                  <div className="m-card skeleton pulse" style={{animationDelay: '0.2s'}}></div>
                  <div className="m-card skeleton pulse" style={{animationDelay: '0.4s'}}></div>
                </div>
                <div className="mockup-chart skeleton pulse" style={{animationDelay: '0.6s'}}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="features">
        <div className="section-header">
          <h2>Daftar Produk Vrimae</h2>
          <p>Pilih solusi perangkat lunak yang paling sesuai dengan kebutuhan bisnis Anda.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Briefcase /></div>
            <h3>Sistem POS & Kasir</h3>
            <p>Kelola transaksi, inventaris, dan operasional harian bisnis Anda dengan mudah dan cepat.</p>
            <a href="https://matcha-saas.vercel.app" className="btn btn-primary" style={{marginTop: '1.5rem', width: '100%'}}>Buka Sistem Kasir</a>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><BarChart2 /></div>
            <h3>Pusat Analitik Data</h3>
            <p>Pantau performa penjualan, tren, dan data statistik bisnis Anda secara real-time dan mendalam.</p>
            <a href="https://matcha-saas-cabang2.vercel.app" className="btn btn-primary" style={{marginTop: '1.5rem', width: '100%'}}>Buka Pusat Analitik</a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features" style={{paddingTop: '2rem'}}>
        <div className="section-header">
          <h2>Mengapa Memilih Vrimae?</h2>
          <p>Dirancang khusus untuk skalabilitas dan kemudahan penggunaan di berbagai perangkat.</p>
        </div>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon"><Zap /></div>
            <h3>Performa Tinggi</h3>
            <p>Arsitektur modern yang memastikan sistem Anda berjalan cepat tanpa hambatan setiap saat.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Shield /></div>
            <h3>Keamanan Data</h3>
            <p>Data bisnis dan pelanggan Anda dilindungi dengan enkripsi tingkat lanjut dan infrastruktur aman.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon"><Globe /></div>
            <h3>Akses Global</h3>
            <p>Pantau bisnis Anda dari mana saja, kapan saja, melalui perangkat desktop maupun mobile.</p>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing features">
        <div className="section-header">
          <h2>Transparan & Terjangkau</h2>
          <p>Investasi cerdas untuk kemajuan bisnis Anda tanpa biaya tersembunyi.</p>
        </div>
        
        <div className="pricing-card">
          <div className="pricing-header">
            <h3>Paket Lengkap</h3>
            <div className="price">
              <span className="currency">Rp</span>
              <span className="amount">100</span>
              <span className="period">rb / bulan</span>
            </div>
          </div>
          
          <div className="pricing-features">
            <div className="p-feature">
              <span className="check-icon">✓</span>
              <span>Akses penuh ke semua fitur Vrimae</span>
            </div>
            <div className="p-feature">
              <span className="check-icon">✓</span>
              <span><strong>Biaya aktivasi awal:</strong> Rp 300.000 (Hanya bayar 1x)</span>
            </div>
            <div className="p-feature">
              <span className="check-icon">✓</span>
              <span><strong>Bebas biaya maintenance</strong> aplikasi seumur hidup</span>
            </div>
            <div className="p-feature">
              <span className="check-icon">✓</span>
              <span>Tanpa tambahan biaya terselubung lagi</span>
            </div>
          </div>
          
          <a href="https://wa.me/6285656808305" target="_blank" rel="noreferrer" className="btn btn-primary" style={{width: '100%', marginTop: '2rem'}}>Mulai Berlangganan Sekarang</a>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="features">
        <div className="section-header">
          <h2>Tanya Jawab (FAQ)</h2>
          <p>Pertanyaan yang sering diajukan seputar layanan Vrimae.</p>
        </div>
        <div className="faq-container">
          <details className="faq-item">
            <summary>Apakah ada batasan perangkat untuk menggunakan Vrimae?</summary>
            <div className="faq-content">Tidak ada batasan perangkat. Anda dapat mengakses Vrimae dari PC, laptop, tablet, maupun smartphone kapan saja karena berbasis web.</div>
          </details>
          <details className="faq-item">
            <summary>Bagaimana jika saya mengalami kendala teknis?</summary>
            <div className="faq-content">Tim support kami siap membantu Anda. Karena Anda mendapatkan bebas biaya maintenance seumur hidup, segala perbaikan bug atau error pada aplikasi akan ditangani oleh kami tanpa biaya tambahan.</div>
          </details>
          <details className="faq-item">
            <summary>Apakah data bisnis saya aman?</summary>
            <div className="faq-content">Sangat aman. Kami menggunakan sistem cloud dengan enkripsi tingkat lanjut untuk memastikan kerahasiaan data Anda terlindungi.</div>
          </details>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <div className="contact-box">
          <div className="contact-content">
            <h2>Butuh Bantuan Lebih Lanjut?</h2>
            <p>Tuliskan pertanyaan atau kebutuhan Anda di bawah ini, dan kami akan langsung merespons melalui WhatsApp.</p>
            
            <div className="wa-form">
              <textarea 
                className="wa-input" 
                placeholder="Halo admin, saya ingin bertanya tentang paket langganan..."
                value={waMessage}
                onChange={(e) => setWaMessage(e.target.value)}
                rows={3}
              ></textarea>
              <a 
                href={`https://wa.me/6285656808305?text=${encodeURIComponent(waMessage || 'Halo admin Vrimae, saya ingin bertanya lebih lanjut tentang layanan Anda.')}`} 
                target="_blank" 
                rel="noreferrer" 
                className="btn btn-whatsapp btn-large group"
              >
                <MessageCircle className="icon-medium" />
                Kirim via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="nav-logo">
              <Logo width={32} height={28} />
              <span className="logo-text">Vrimae</span>
            </div>
            <p>Memberdayakan bisnis melalui teknologi pintar.</p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <h4>Produk</h4>
              <a href="https://matcha-saas.vercel.app">Dashboard Utama</a>
              <a href="https://matcha-saas-cabang2.vercel.app">Analitik Pro</a>
            </div>
            <div className="link-group">
              <h4>Perusahaan</h4>
              <a href="#">Tentang Kami</a>
              <a href="#">Karir</a>
              <a href="#">Kontak</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Vrimae. Seluruh hak cipta dilindungi.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
