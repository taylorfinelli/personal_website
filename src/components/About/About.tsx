import { aboutParagraphs } from '../../data/site';
import Section from '../Section/Section';
import styles from './About.module.css';

export default function About() {
  return (
    <Section id="about" index="01" label="About" heading="About me">
      <div className={styles.prose}>
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
