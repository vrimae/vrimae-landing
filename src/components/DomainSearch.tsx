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
      const isAvailable = domain.trim().length % 2 === 0;
      setResult(isAvailable ? 'available' : 'taken');
      setIsSearching(false);
    }, 1500);
  };

  return (
    <section className="domain-search-section" aria-labelledby="domain-search-heading">
      <div className="domain-search-container">
        <div className="domain-search-header">
          <h2 id="domain-search-heading">Cari Nama Domain Kustom Anda</h2>
          <p>Tingkatkan kredibilitas bisnis Anda dengan nama domain profesional (.com, .id, .co.id).</p>
        </div>

        <form className="domain-search-form" onSubmit={handleSearch}>
          <div className="domain-input-wrapper">
            <div className="domain-input-group">
              <Globe className="domain-icon" size={20} aria-hidden="true" />
              <label htmlFor="domain-search-input" className="sr-only">
                Nama domain yang ingin dicari
              </label>
              <input
                id="domain-search-input"
                type="text"
                placeholder="contoh: namabisnis.com"
                value={domain}
                onChange={(e) => setDomain(e.target.value)}
                className="domain-input"
              />
            </div>
            <button type="submit" className="domain-search-btn" disabled={isSearching || !domain.trim()}>
              {isSearching ? (
                <span className="loader-small" aria-label="Mencari domain"></span>
              ) : (
                <>
                  <Search size={18} aria-hidden="true" />
                  <span>Cari Domain</span>
                </>
              )}
            </button>
          </div>
        </form>

        {result && (
          <div className={`domain-result ${result}`} role="status" aria-live="polite">
            {result === 'available' ? (
              <div className="domain-available">
                <ShieldCheck size={24} className="success-icon" aria-hidden="true" />
                <div className="domain-result-text">
                  <h3>Selamat! <strong>{domain}</strong> tersedia.</h3>
                  <p>Amankan nama domain ini sekarang sebelum diambil orang lain.</p>
                </div>
                <a
                  href={`https://wa.me/85545832075?text=Halo%20Vrimae,%20saya%20ingin%20memesan%20domain%20${encodeURIComponent(domain)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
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
