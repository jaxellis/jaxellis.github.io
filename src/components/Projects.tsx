import Image from 'next/image';
import { FiArrowUpRight, FiChevronDown, FiExternalLink } from 'react-icons/fi';
import { FaGithub } from 'react-icons/fa6';
import { projects, otherProjects, github } from '../data/projects';

export default function Projects() {
  return (
    <section className="container section" id="projects">
      <div className="section-heading">
        <h2>Selected projects</h2>
        <a
          href={github + '?tab=repositories'}
          target="_blank"
          rel="noreferrer"
          className="all-projects"
        >
          View all on GitHub <FiArrowUpRight />
        </a>
      </div>
      <div className="projects-grid">
        {projects.map(({ repo, title, image, description, tech, demo }) => (
          <article key={repo} className="project-card">
            <Image
              src={'/images/' + image + '.webp'}
              alt=""
              width={1024}
              height={512}
            />
            <div className="project-content">
              <h3>{title}</h3>
              <p>{description}</p>
              <ul className="tags">
                {tech.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <div className="project-links">
                <a
                  href={github + '/' + repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={'View ' + title + ' on GitHub'}
                >
                  <FaGithub /> GitHub <FiArrowUpRight />
                </a>
                {demo && (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noreferrer"
                    className="demo"
                  >
                    Live site <FiExternalLink />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <details>
        <summary>
          More projects <FiChevronDown />
        </summary>
        {otherProjects.map(({ title, repo, description }) => (
          <a
            className="repo"
            key={repo}
            href={github + '/' + repo}
            target="_blank"
            rel="noreferrer"
          >
            <strong>{title}</strong>
            <span>{description}</span>
            <FiArrowUpRight />
          </a>
        ))}
      </details>
    </section>
  );
}
