import { Search, PenTool, Code, Rocket } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLanguage } from '../contexts/LanguageContext';

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const TimelineStep = ({
  icon,
  title,
  desc,
  isLast
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
  isLast?: boolean;
}) => {
  const [stepLabel, stepTitle] = title.split(':');
  return (
    <motion.div className="timeline-item" variants={fadeInUp}>
      <div className="timeline-marker">
        <div className="timeline-icon" aria-hidden="true">{icon}</div>
        {!isLast && <div className="timeline-line" aria-hidden="true"></div>}
      </div>
      <div className="timeline-content">
        <h2 className="timeline-title">
          <span className="step-num">{stepLabel}:</span>
          {stepTitle}
        </h2>
        <p>{desc}</p>
      </div>
    </motion.div>
  );
};

export default function Process() {
  const { t } = useLanguage();
  const processData = t('process.items') as unknown as { title: string; desc: string }[];

  return (
    <div className="page-container page-container--narrow">
      <motion.div
        className="section-header"
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
      >
        <h1>{t('process.title')}</h1>
        <p>{t('process.desc')}</p>
      </motion.div>

      <motion.div
        className="timeline-container"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={staggerContainer}
      >
        <TimelineStep
          icon={<Search size={24} />}
          title={`${t('process.step')} 1:${processData[0].title}`}
          desc={processData[0].desc}
        />
        <TimelineStep
          icon={<PenTool size={24} />}
          title={`${t('process.step')} 2:${processData[1].title}`}
          desc={processData[1].desc}
        />
        <TimelineStep
          icon={<Code size={24} />}
          title={`${t('process.step')} 3:${processData[2].title}`}
          desc={processData[2].desc}
        />
        <TimelineStep
          icon={<Rocket size={24} />}
          title={`${t('process.step')} 4:${processData[3].title}`}
          desc={processData[3].desc}
          isLast
        />
      </motion.div>
    </div>
  );
}
