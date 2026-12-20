import { community, communityAward } from '../../data/community';
import Section from '../Section/Section';
import styles from './Community.module.css';

export default function Community() {
  return (
    <Section id="community" index="05" label="Community" heading="Community & service">
      <p className={styles.intro}>
        {communityAward.lead}{' '}
        <a
          href={communityAward.href}
          className="textLink"
          target="_blank"
          rel="noopener noreferrer"
        >
          {communityAward.name}
        </a>{' '}
        {communityAward.trail}
      </p>

      <ul className={styles.list}>
        {community.map((entry) => (
          <li key={entry.organization} className={styles.entry}>
            <div>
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
            </div>

            <img className={styles.photo} {...entry.photo} loading="lazy" decoding="async" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
