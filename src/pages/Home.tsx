import { useTranslation } from 'react-i18next';
import { motion, useReducedMotion } from 'framer-motion';
import { resumes } from '../data/resumes';
import { FaArrowDown, FaArrowRight, FaMapMarkerAlt, FaPlane, FaCanadianMapleLeaf } from 'react-icons/fa';


function Home() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();

  return (
    <section id="home" className="hero portfolio-section" aria-labelledby="hero-title">
      <motion.div className="hero-copy" initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
        <p className="eyebrow hero-location"><FaMapMarkerAlt aria-hidden="true" /> {t('hero_location')}</p>
        <h1 id="hero-title" className="hero-title">{t('home_eyebrow')}<span>{t('home_title')}<i>.</i></span></h1>
        <p className="hero-other-name">{t('hero_other_name')}</p>
        <h2 className="hero-subtitle">{t('home_subtitle')}</h2>
        <p className="section-copy hero-description">{t('home_intro1')}</p>
        <div className="hero-actions">
          <a href="#journey" className="btn btn-primary">{t('home_btn_about')} <FaArrowDown aria-hidden="true" /></a>
          <a href="#projects" className="btn btn-outline">{t('home_btn_project')} <FaArrowRight aria-hidden="true" /></a>
        </div>
        {resumes.length > 0 && <div className="hero-resume-links">
          {resumes.map(resume => <a className="text-link" href={resume.url} key={resume.language} download>{t('resume_' + resume.language)} <FaArrowDown aria-hidden="true" /></a>)}
        </div>}
      </motion.div>
      <motion.aside className="journey-postcard" initial={reduce ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .1 }}>
        <div className="postcard-top">
          <span className="postcard-location">Vancouver, BC<br/><small>CANADA</small></span>
          <div className="postcard-stamp"><FaCanadianMapleLeaf aria-hidden="true" /><span>2024–26</span></div>
        </div>
        <div className="postcard-feature">
          <span className="postcard-years">2.5</span>
          <span className="postcard-caption">{t('canada_years')}</span>
        </div>
        <div className="flight-route">
          <span><span className="route-dot" aria-hidden="true"/>Taiwan</span>
          <div className="flight-path" aria-hidden="true"><FaPlane /></div>
          <span><span className="route-dot route-destination" aria-hidden="true"/>Vancouver</span>
        </div>
        <div className="postcard-bottom">
          <span>2024.05 — 2026.11</span>
          <a href="#canada">{t('postcard_link')} <FaArrowRight aria-hidden="true" /></a>
        </div>
      </motion.aside>
      <div className="hero-note"><span className="status-dot" aria-hidden="true"/>{t('home_availability')}</div>
    </section>
  );
}

export default Home;
