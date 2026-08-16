
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function HeroMockup() {
  const [isIframe, setIsIframe] = useState(false);
  const { t } = useLanguage();
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window !== window.parent) {
        setIsIframe(true);
      }
    }
  }, []);

  if (isIframe) return <div style={{padding: '2rem', color: 'transparent'}}>Mockup Placeholder</div>;

  return (
    <div className="bento-container fade-in-up" style={{ marginTop: '2rem' }}>
      
      {/* Top Large Card */}
      <div className="bento-card bento-top">
        <div className="bento-content">
          <h2 className="bento-title">{t('mockup.title')}</h2>
          <p className="bento-subtitle" style={{marginBottom: '1rem'}}>{t('mockup.subtitle')}</p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '2rem' }} dangerouslySetInnerHTML={{ __html: t('mockup.desc').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>') }} />
          


        </div>
      </div>



    </div>
  );
}
