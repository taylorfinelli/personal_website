import { Fragment } from 'react';
import { projects, workIntro } from '../../data/projects';
import { ArrowIcon } from '../Icons';
import Section from '../Section/Section';
import styles from './SelectedWork.module.css';

export default function SelectedWork() {
  return (
    <Section id="work" index="03" label="Work" heading="Selected work">
      <p className={styles.intro}>{workIntro}</p>

      <ol className={styles.list}>
        {projects.map((project, i) => (
          <li key={project.name} className={styles.project}>
            <p className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </p>

            <div>
              <h3 className={styles.name}>{project.name}</h3>
              <p className={styles.category}>{project.category}</p>
              <p className={styles.description}>{project.description}</p>

              <p className={styles.topics}>
                <span className="visuallyHidden">Topics: </span>
                {project.topics.map((topic, index) => (
                  <Fragment key={topic}>
                    {/* Spaces sit outside the hidden glyph so the list still
                        reads as separate words to assistive technology. */}
                    {index > 0 && (
                      <>
                        {' '}
                        <span className={styles.separator} aria-hidden="true">
                          ·
                        </span>{' '}
                      </>
                    )}
                    {topic}
                  </Fragment>
                ))}
              </p>

              {(project.links?.length || project.caseStudyHref) && (
                <p className={styles.links}>
                  {project.caseStudyHref && (
                    <a href={project.caseStudyHref} className={styles.link}>
                      Read the {project.name} case study
                      <ArrowIcon />
                    </a>
                  )}
                  {project.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className={styles.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                      <span className="visuallyHidden"> for {project.name}</span>
                      <ArrowIcon />
                    </a>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
