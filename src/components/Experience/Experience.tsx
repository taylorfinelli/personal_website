import { experience } from '../../data/experience';
import Section from '../Section/Section';
import styles from './Experience.module.css';

export default function Experience() {
  return (
    <Section id="experience" index="02" label="Experience" heading="Experience" alt>
      <ol className={styles.list}>
        {experience.map((entry) => (
          <li key={`${entry.organization}-${entry.span}`} className={styles.entry}>
            <p className={styles.span}>{entry.span}</p>

            <div>
              <h3 className={styles.organization}>{entry.organization}</h3>

              <ol className={styles.roles}>
                {entry.roles.map((role) => (
                  <li key={role.title}>
                    <h4 className={styles.roleTitle}>{role.title}</h4>
                    <p className={styles.rolePeriod}>{role.period}</p>
                    <p className={styles.description}>{role.description}</p>
                    {role.note && <p className={styles.note}>{role.note}</p>}
                  </li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
