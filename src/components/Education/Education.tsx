import { Fragment } from 'react';
import { education } from '../../data/education';
import Section from '../Section/Section';
import styles from './Education.module.css';

export default function Education() {
  return (
    <Section id="education" index="04" label="Education" heading="Education" alt>
      <ul className={styles.list}>
        {education.map((entry) => (
          <li key={entry.institution}>
            <h3 className={styles.institution}>{entry.institution}</h3>
            <p className={styles.credential}>{entry.credential}</p>
            <p className={styles.details}>
              {entry.details.map((detail, index) => (
                <Fragment key={detail}>
                  {index > 0 && (
                    <>
                      {' '}
                      <span className={styles.separator} aria-hidden="true">
                        ·
                      </span>{' '}
                    </>
                  )}
                  {detail}
                </Fragment>
              ))}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
