import { projects } from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import { useTranslation } from 'react-i18next';
import { FaGithub } from 'react-icons/fa';

type Props = { isDark: boolean };

function Projects({ isDark }: Props) {
  const { t } = useTranslation();
  return (
    <section id="projects" className="portfolio-section section-block" aria-labelledby="projects-title">
      <header className="section-heading section-heading-row">
        <h2 id="projects-title">{t('project_title')}</h2>
        <p className="section-copy">{t('projects_intro')}</p>
      </header>
      <div className="project-grid">
        {projects.map(project => <ProjectCard key={project.titlekey} project={project} isDark={isDark} />)}
      </div>
      <a className="text-link projects-more" href="https://github.com/chu-pei-ning" target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true"/> {t('more_github')}</a>
    </section>
  );
}

export default Projects;
