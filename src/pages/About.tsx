import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaCanadianMapleLeaf, FaMapMarkerAlt, FaGlobe, FaCode, FaArrowRight, FaChevronDown } from 'react-icons/fa';
import { journey } from '../data/journey';

const icons = { education: FaGraduationCap, work: FaBriefcase, canada: FaCanadianMapleLeaf, now: FaMapMarkerAlt };

function About() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <>
      <section id="journey" className="portfolio-section section-block journey-layout" aria-labelledby="journey-title">
        <header className="section-heading journey-heading">
          <p className="eyebrow">{t('journey_eyebrow')}</p>
          <h2 id="journey-title">{t('about_journey_title')}</h2>
          <p className="section-copy">{t('journey_intro')}</p>
          <div className="margin-note">
            <span aria-hidden="true">↳</span>
            <p>{t('journey_note')}</p>
          </div>
        </header>
        <ol className="timeline">
          {journey.map(entry => {
            const Icon = icons[entry.kind];
            return (
              <motion.li key={entry.id} className={'timeline-entry timeline-' + entry.kind}
                initial={reduce ? false : { opacity: 0, x: 12 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.18 }} transition={{ duration: .35 }}>
                <span className="timeline-pin" aria-hidden="true"><Icon /></span>
                <div className="timeline-meta"><span>{entry.periodKey ? t(entry.periodKey) : entry.period}</span><span>{t('journey_kind_' + entry.kind)}</span></div>
                <h3>{t('journey_' + entry.id + '_role')}</h3>
                <p className="timeline-company">{t('journey_' + entry.id + '_org')}</p>
                <p className="timeline-place"><FaMapMarkerAlt aria-hidden="true"/> {t('journey_' + entry.id + '_place')}</p>
                {entry.detailKeys && entry.detailKeys.length > 0 && (
                  <details className="timeline-details">
                    <summary>{t('journey_expand')} <FaChevronDown aria-hidden="true" /></summary>
                    <ul>{entry.detailKeys.map(key => <li key={key}>{t(key)}</li>)}</ul>
                  </details>
                )}
                {entry.id === 'canada_work' && <a className="text-link" href="#canada">{t('postcard_link')} <FaArrowRight aria-hidden="true"/></a>}
              </motion.li>
            );
          })}
        </ol>
      </section>

      <section id="canada" className="portfolio-section canada-section" aria-labelledby="canada-title">
        <div className="canada-cover">
          <div className="canada-cover-label"><FaCanadianMapleLeaf aria-hidden="true"/> Vancouver, Canada</div>
          <span className="canada-cover-number">2.5<span>{t('year_unit')}</span></span>
          <span className="canada-cover-dates">MAY 2024 — NOV 2026</span>
          <div className="canada-cover-route"><span>Taiwan</span><span className="return-dashes" aria-hidden="true">↗</span><span>Canada</span><span className="return-dashes" aria-hidden="true">↘</span><span>Taiwan</span></div>
        </div>
        <div className="canada-content">
          <header className="section-heading">
            <p className="eyebrow">{t('canada_eyebrow')}</p>
            <h2 id="canada-title">{t('canada_title')}</h2>
            <p className="section-copy">{t('canada_intro')}</p>
          </header>
          <div className="canada-items">
            <article><FaGlobe aria-hidden="true"/><div><h3>{t('canada_english_title')}</h3><p>{t('canada_english_body')}</p></div></article>
            <article><FaCode aria-hidden="true"/><div><h3>{t('canada_study_title')}</h3><p>{t('canada_study_body')}</p></div></article>
            <article><FaBriefcase aria-hidden="true"/><div><h3>{t('canada_work_title')}</h3><p>{t('canada_work_body')}</p></div></article>
            <article><FaMapMarkerAlt aria-hidden="true"/><div><h3>{t('canada_return_title')}</h3><p>{t('canada_return_body')}</p></div></article>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
