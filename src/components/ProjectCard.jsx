import { ArrowUpRight, Github } from 'lucide-react'
import TechIcon from './TechIcon'
import { brandIcons } from '../data/brandIcons'

export default function ProjectCard({ project, clone = false }) {
  const hasLinks = Boolean(project.github || project.demo)
  const titleId = clone ? `project-${project.id}-clone` : `project-${project.id}`
  const linkTabIndex = clone ? -1 : undefined
  const stackNames = project.stack.map((icon) => brandIcons[icon]?.title ?? icon)

  return (
    <article
      className="project-card"
      aria-labelledby={titleId}
      aria-hidden={clone ? 'true' : undefined}
    >
      <div className="project-media">
        <span className="project-number" aria-hidden="true">
          {project.number}
        </span>

        <ul
          className="project-logos"
          aria-label={`Stack: ${stackNames.join(', ')}`}
        >
          {project.stack.map((icon, index) => (
            <li key={icon} title={stackNames[index]}>
              <TechIcon icon={icon} size={30} />
            </li>
          ))}
        </ul>

        <span className="project-category">{project.category}</span>
      </div>

      <div className="project-body">
        <h3 id={titleId} className="project-title">
          {project.title}
        </h3>

        <p className="project-copy">{project.description}</p>

        {hasLinks ? (
          <div className="project-foot">
            <div className="project-links">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={linkTabIndex}
                  aria-label={`${project.title} repository on GitHub`}
                >
                  <Github size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              ) : null}

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={linkTabIndex}
                  aria-label={`${project.title} demo`}
                >
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Demo</span>
                </a>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </article>
  )
}
