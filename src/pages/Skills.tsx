import { useTranslation } from 'react-i18next';
import { FaGlobe, FaRegHandshake, FaLaptopCode } from 'react-icons/fa';

const coreSkills = ['JavaScript', 'React', 'HTML / CSS', 'TypeScript'];
const exposure = ['Python', 'Django', 'Node.js', 'Express.js', 'MongoDB', 'Astro', 'Sass', 'Tailwind CSS', 'Git & GitHub', 'Postman'];

function Skills() {
  const { t } = useTranslation();
  return (
    <section id="skills" className="portfolio-section section-block" aria-labelledby="skills-title">
      <header className="section-heading section-heading-row">
        <h2 id="skills-title">{t('strengths_title')}</h2>
        <p className="section-copy">{t('strengths_intro')}</p>
      </header>
      <div className="strengths-grid">
        <article className="strength-card">
          <FaGlobe className="strength-icon" aria-hidden="true"/>
          <h3>{t('strengths_language')}</h3>
          <p>{t('strengths_language_body')}</p>
          <ul className="skill-list">
            <li>{t('skill_mandarin')}</li><li>{t('skill_english')}</li><li>{t('skill_cross_cultural')}</li>
          </ul>
        </article>
        <article className="strength-card">
          <FaRegHandshake className="strength-icon" aria-hidden="true"/>
          <h3>{t('strengths_business')}</h3>
          <p>{t('strengths_business_body')}</p>
          <ul className="skill-list">
            <li>{t('skill_admin')}</li><li>{t('skill_coordination')}</li><li>{t('skill_data')}</li><li>{t('skill_sales')}</li><li>{t('skill_digital_marketing')}</li><li>Microsoft Office</li>
          </ul>
        </article>
        <article className="strength-card strength-digital">
          <FaLaptopCode className="strength-icon" aria-hidden="true"/>
          <h3>{t('strengths_digital')}</h3>
          <p>{t('strengths_digital_body')}</p>
          <ul className="skill-list">{coreSkills.map(skill => <li key={skill}>{skill}</li>)}</ul>
          <p className="exposure-label">{t('skills_exposure_title')}</p>
          <ul className="skill-list skill-list-muted">{exposure.map(skill => <li key={skill}>{skill}</li>)}</ul>
        </article>
      </div>
    </section>
  );
}

export default Skills;
