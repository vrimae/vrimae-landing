import { useState } from 'react';
import { MessageCircle, Mail, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } }
};

export default function Contact() {
  const { t } = useLanguage();
  const [waMessage, setWaMessage] = useState('');
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const sendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!waMessage.trim()) return;

    setIsSendingEmail(true);
    try {
      const res = await fetch("https://formsubmit.co/ajax/vrimae23@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          Pesan: waMessage,
          _subject: t('contact.email_subject')
        })
      });
      const data = await res.json();
      if (data.success) {
        setIsSuccess(true);
        setWaMessage('');
      } else {
        alert(t('contact.err_send'));
      }
    } catch {
      alert(t('contact.err_conn'));
    } finally {
      setIsSendingEmail(false);
    }
  };

  return (
    <div className="page-container">
      <section aria-labelledby="contact-page-heading">
        <motion.div
          className="section-header"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <h1 id="contact-page-heading">{t('contact.title')}</h1>
          <p>{t('contact.desc')}</p>
        </motion.div>

        <motion.div
          className="pricing-card"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
        >
          <div className="pricing-header">
            <h3>{t('contact.card_title')}</h3>
            <div className="price">
              <span className="amount">{t('contact.price')}</span>
            </div>
            <p style={{ marginTop: '0.5rem' }}>{t('contact.price_desc')}</p>
          </div>

          <div className="pricing-features">
            {((t('contact.features') as unknown) as string[]).map((feature: string, idx: number) => (
              <div className="p-feature" key={idx}>
                <span className="check-icon" aria-hidden="true">✓</span>
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {isSuccess ? (
            <div className="success-feedback fade-in" role="status">
              <CheckCircle2 size={48} color="#10b981" style={{ margin: '0 auto 1rem', display: 'block' }} aria-hidden="true" />
              <h3 style={{ marginBottom: '0.5rem' }}>{t('contact.success_title')}</h3>
              <p>{t('contact.success_desc')}</p>
              <button
                type="button"
                onClick={() => setIsSuccess(false)}
                className="btn btn-outline"
                style={{ marginTop: '1.5rem' }}
              >
                {t('contact.btn_another')}
              </button>
            </div>
          ) : (
            <form onSubmit={sendEmail} className="contact-form">
              <div>
                <label htmlFor="contact-message" className="sr-only">{t('contact.placeholder')}</label>
                <textarea
                  id="contact-message"
                  placeholder={t('contact.placeholder')}
                  value={waMessage}
                  onChange={(e) => setWaMessage(e.target.value)}
                  className="contact-input-modern"
                  required
                />
              </div>

              <div className="contact-meta">
                {t('contact.contact_info')} <strong>vrimae23@gmail.com</strong>
              </div>

              <div className="contact-actions">
                <a
                  href={`https://wa.me/85545832075?text=${encodeURIComponent(waMessage || t('contact.default_msg'))}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary btn-large"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>{t('contact.btn_wa')}</span>
                </a>
                <button
                  type="submit"
                  disabled={isSendingEmail || !waMessage.trim()}
                  className="btn btn-outline btn-large"
                  style={{ width: '100%' }}
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>{isSendingEmail ? t('contact.btn_email_sending') : t('contact.btn_email')}</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </section>
    </div>
  );
}
