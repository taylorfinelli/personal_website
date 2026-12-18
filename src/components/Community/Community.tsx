import { community, communityIntro } from '../../data/community';
import Section from '../Section/Section';
import styles from './Community.module.css';

export default function Community() {
  return (
    <Section id="community" index="05" label="Community" heading="Community & service">
      <p className={styles.intro}>{communityIntro}</p>

      <ul className={styles.list}>
        {community.map((entry) => (
          <li key={entry.organization} className={styles.entry}>
            <h3 className={styles.organization}>
              {entry.href ? (
                <a
                  href={entry.href}
                  className={styles.orgLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {entry.organization}
                </a>
              ) : (
                entry.organization
              )}
            </h3>

            <p className={styles.description}>{entry.description}</p>

            {entry.recognition && (
              <p className={styles.recognition}>
                {entry.recognition.lead}{' '}
                {entry.recognition.award.href ? (
                  <a
                    href={entry.recognition.award.href}
                    className="textLink"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {entry.recognition.award.label}
                  </a>
                ) : (
                  entry.recognition.award.label
                )}{' '}
                {entry.recognition.trail}
              </p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
