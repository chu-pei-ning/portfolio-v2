import { FaGithub } from 'react-icons/fa';
import { BiLinkExternal } from 'react-icons/bi';
import type { Project } from '../data/projects';
import { useTranslation } from 'react-i18next';

type Props = { project: Project; isDark: boolean };

function ProjectCard({ project, isDark }: Props) {
  const { t } = useTranslation();
  return (
    <article className="project-card">
      <div className="project-image">
        <img src={'/' + (isDark ? project.imageDark : project.imageLight)} alt={t(project.titlekey)}
          loading="lazy" width={640} height={360}/>
      </div>
      <div className="project-body">
        <h3>{t(project.titlekey)}</h3>
        <p>{t(project.titlekey + '_description')}</p>
        <div className="project-tech" aria-hidden="true">{project.techs.map((icon, index) => <span key={index}>{icon}</span>)}</div>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true"/> GitHub</a>
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer"><BiLinkExternal aria-hidden="true"/> {t('live_demo')}</a>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
