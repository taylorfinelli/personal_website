import { HERO_NAME_ID } from '../../constants';
import { heroMeta, links, site } from '../../data/site';
import { ArrowIcon, GithubIcon, LinkedInIcon } from '../Icons';
import EmailMenu from './EmailMenu';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" aria-label="Introduction" className={styles.hero}>
      <div className="shell">
        <div className={styles.grid}>
          <div>
            {/* Location is carried by the "Based in" row of the detail list,
                so it is deliberately not repeated above the name. */}
            <h1 id={HERO_NAME_ID} className={styles.name}>
              {site.name}
            </h1>
            <p className={styles.role}>{site.title}</p>
            <p className={styles.intro}>{site.intro}</p>

            <div className={styles.actions}>
              <a href="#work" className={styles.action}>
                View my work
                <ArrowIcon direction="down" />
              </a>
              <a href="#contact" className={styles.action}>
                Get in touch
                <ArrowIcon />
              </a>
            </div>

            <div className={styles.socials}>
              <EmailMenu />
              <a
                href={links.linkedin}
                className={styles.social}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon />
                LinkedIn
              </a>
              <a
                href={links.github}
                className={styles.social}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>
          </div>

          <dl className={styles.meta}>
            {heroMeta.map((item) => (
              <div key={item.label} className={styles.metaItem}>
                <dt className={styles.metaLabel}>{item.label}</dt>
                <dd className={styles.metaValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
