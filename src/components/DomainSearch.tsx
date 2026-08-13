import { useState } from 'react';
import { Search, Globe, ShieldCheck } from 'lucide-react';

export default function DomainSearch() {
  const [domain, setDomain] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<'available' | 'taken' | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!domain.trim()) return;
    
    setIsSearching(true);
    setResult(null);

    // Simulate domain search API call
    setTimeout(() => {
      // Dummy logic: if domain length is even, it's available, otherwise taken.
      // In reality, this would query a real domain API.
      const isAvailable = domain.trim().length % 2 === 0;
      setResult(isAvailable ? 'available' : 'taken');
      setIsSearching(false);
    }, 1500);
  };

  return (
    <section className="domain-search-section">
      <div className="domain-search-container">
        <div className="domain-search-header">
          <h2>Cari Nama Domain Kustom Anda</h2>
          <p>Tingkatkan kredibilitas bisnis Anda dengan nama domain profesional (.com, .id, .co.id).</p>
        </div>
        
        <form className="domain-search-form" onSubmit={handleSearch}>
          <div className="domain-input-wrapper">
            <Globe className="domain-icon" size={20} />
            <input 
              type="text" 
              placeholder="contoh: namabisnis.com" 
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              className="domain-input"
            />
            <button type="submit" className="domain-search-btn" disabled={isSearching || !domain.trim()}>
              {isSearching ? <span className="loader-small"></span> : <><Search size={18} /> Cari Domain</>}
            </button>
          </div>
        </form>

        {result && (
          <div className={`domain-result ${result}`}>
            {result === 'available' ? (
              <div className="domain-available">
                <ShieldCheck size={24} className="success-icon" />
                <div className="domain-result-text">
                  <h3>Selamat! <strong>{domain}</strong> tersedia.</h3>
                  <p>Amankan nama domain ini sekarang sebelum diambil orang lain.</p>
                </div>
                <a href={`https://wa.me/6281234567890?text=Halo%20Vrimae,%20saya%20ingin%20memesan%20domain%20${domain}`} target="_blank" rel="noreferrer" className="btn btn-primary">
                  Pesan Sekarang
                </a>
              </div>
            ) : (
              <div className="domain-taken">
                <div className="domain-result-text">
                  <h3>Maaf, <strong>{domain}</strong> sudah digunakan.</h3>
                  <p>Coba variasi nama lain atau gunakan ekstensi domain yang berbeda (.id, .net, .biz).</p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
