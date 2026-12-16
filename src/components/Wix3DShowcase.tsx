import { motion } from 'framer-motion';
import './Wix3DShowcase.css';

const CARDS = [
  { id: 1, title: 'TECHNOLOGY', subtitle: 'Tune into your home', color: '#ff6b35', logo: 'S' },
  { id: 2, title: 'TECHNOLOGY', subtitle: 'Tune into your home', color: '#004e64', logo: 'S' },
  { id: 3, title: 'TECHNOLOGY', subtitle: 'Latest Home Smart Devices', color: '#9dcdfa', logo: 'S' },
  { id: 4, title: 'TECHNOLOGY', subtitle: 'Get a multi-experience', color: '#6a4c93', logo: 'S' },
  { id: 5, title: 'TECHNOLOGY', subtitle: 'Experience the future of home AI', color: '#c4e0f9', logo: 'S', isCenter: true },
  { id: 6, title: 'TECHNOLOGY', subtitle: 'Smart Speakers', color: '#003049', logo: 'S' },
  { id: 7, title: 'TECHNOLOGY', subtitle: 'Minimalist Design', color: '#f77f00', logo: 'S' },
  { id: 8, title: 'TECHNOLOGY', subtitle: 'Home Automation', color: '#eae2b7', logo: 'S' },
  { id: 9, title: 'TECHNOLOGY', subtitle: 'Gaming Accessories', color: '#7b2cbf', logo: 'S' },
];

export default function Wix3DShowcase() {
  return (
    <section className="wix-3d-section">
      <div className="wix-3d-container">
        <div className="wix-3d-wrapper">
          {CARDS.map((card, index) => {
            // Calculate position relative to center
            const centerIndex = 4;
            const offset = index - centerIndex;
            const isCenter = offset === 0;
            
            // Generate classes based on position
            let positionClass = '';
            if (offset < 0) positionClass = `left-${Math.abs(offset)}`;
            if (offset > 0) positionClass = `right-${offset}`;
            if (isCenter) positionClass = 'center';

            return (
              <div key={card.id} className={`wix-card-wrapper ${positionClass}`}>
                <motion.div 
                  className={`wix-showcase-card ${isCenter ? 'center-card' : ''}`}
                  style={{ backgroundColor: card.color }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ 
                    duration: 6, 
                    repeat: Infinity, 
                    ease: "easeInOut", 
                    delay: index * 0.2 
                  }}
                >
                  <div className="wix-card-content">
                    <div className="wix-card-header">
                      <div className="wix-card-logo">{card.logo}</div>
                      <div className="wix-card-nav">
                        <span>{card.title}</span>
                      </div>
                    </div>
                    <div className="wix-card-body">
                      {isCenter ? (
                        <>
                          <h3 className="wix-center-title">{card.subtitle}</h3>
                          <button className="wix-learn-more">LEARN MORE →</button>
                        </>
                      ) : (
                        <div className="wix-side-content">
                          <div className="wix-placeholder-img"></div>
                          <p>{card.subtitle}</p>
                          <button className="wix-learn-more small">LEARN MORE →</button>
                        </div>
                      )}
                    </div>
                    {isCenter && (
                      <span className="wix-giant-text" aria-hidden="true">INGENIOX</span>
                    )}
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
      
      <div className="wix-trusted-by">
        <p>Trusted by hundreds of millions of users worldwide</p>
        <div className="wix-logos">
          <span>Circana.</span>
          <span>Hisense</span>
          <span>Stanford</span>
          <span>WildBrain</span>
          <span>CLARINS</span>
          <span>Broadridge</span>
        </div>
      </div>
    </section>
  );
}
