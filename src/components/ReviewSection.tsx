import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, User, MessageCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface Review {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
  created_at?: string;
}

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45 } }
};

export default function ReviewSection() {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newText, setNewText] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    const dummyReviews = [
      { id: 1, name: 'Budi Santoso', role: 'CEO PT Jaya', text: 'Pelayanan sangat cepat dan memuaskan. Website kami jadi jauh lebih bagus!', rating: 5 },
      { id: 2, name: 'Siti Aminah', role: 'Pemilik Toko Online', text: 'Sangat direkomendasikan. Timnya ramah dan responsif.', rating: 5 },
    ];
    setReviews(dummyReviews);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newText.trim()) return;

    setIsSubmitting(true);

    const savedReview: Review = {
      id: Date.now(),
      name: newName.trim(),
      role: newRole.trim() || t('reviews.default_role'),
      text: newText.trim(),
      rating: newRating
    };

    setReviews((prev) => [savedReview, ...prev]);
    setNewName('');
    setNewRole('');
    setNewText('');
    setNewRating(5);
    setIsSubmitting(false);
  };

  return (
    <motion.section
      className="features"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      variants={fadeInUp}
    >
      <div className="section-header">
        <h2>{t('reviews.title')}</h2>
        <p>{t('reviews.desc')}</p>
      </div>

      <div className="reviews-layout">
        {/* Form Add Review */}
        <motion.div className="review-form-card" variants={fadeInUp}>
          <h3 className="review-form-title">
            <MessageCircle size={22} className="text-gradient" aria-hidden="true" />
            <span>{t('reviews.form_title')}</span>
          </h3>

          <form onSubmit={handleSubmit} className="review-form">
            <div>
              <label htmlFor="review-name" className="sr-only">{t('reviews.name_placeholder')}</label>
              <input
                id="review-name"
                type="text"
                placeholder={t('reviews.name_placeholder')}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
                className="form-input"
              />
            </div>

            <div>
              <label htmlFor="review-role" className="sr-only">{t('reviews.role_placeholder')}</label>
              <input
                id="review-role"
                type="text"
                placeholder={t('reviews.role_placeholder')}
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="rating-row">
              <span className="rating-label">{t('reviews.rating_label')}</span>
              <div className="rating-stars" role="group" aria-label={t('reviews.rating_label')}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    className="rating-star-btn"
                    onClick={() => setNewRating(star)}
                    aria-label={`${star} bintang`}
                    aria-pressed={star <= newRating}
                  >
                    <Star
                      size={20}
                      style={{
                        color: star <= newRating ? 'var(--color-accent)' : 'var(--color-border-strong)',
                        fill: star <= newRating ? 'var(--color-accent)' : 'none',
                      }}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review-text" className="sr-only">{t('reviews.text_placeholder')}</label>
              <textarea
                id="review-text"
                placeholder={t('reviews.text_placeholder')}
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                required
                rows={4}
                className="form-input form-textarea"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? t('reviews.submitting') : <>{t('reviews.submit')} <Send size={18} aria-hidden="true" /></>}
            </button>
          </form>
        </motion.div>

        {/* List Reviews */}
        <div className="review-list-container">
          <AnimatePresence>
            {reviews.map((r) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="review-item-card"
              >
                <div className="review-item-header">
                  <div className="review-item-author">
                    <div className="review-item-avatar" aria-hidden="true">
                      <User size={20} />
                    </div>
                    <div>
                      <h4>{r.name}</h4>
                      <span>{r.role}</span>
                    </div>
                  </div>
                  <div className="review-item-stars" aria-label={`${r.rating} dari 5 bintang`}>
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={15}
                        color={i < r.rating ? 'var(--color-accent)' : '#cbd5e1'}
                        fill={i < r.rating ? 'var(--color-accent)' : 'none'}
                      />
                    ))}
                  </div>
                </div>
                <p className="review-item-quote">"{r.text}"</p>
              </motion.div>
            ))}
          </AnimatePresence>
          {reviews.length === 0 && (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: '2rem 0' }}>
              {t('reviews.empty')}
            </div>
          )}
        </div>
      </div>
    </motion.section>
  );
}
