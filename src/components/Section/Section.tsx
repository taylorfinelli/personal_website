import type { ReactNode } from 'react';
import { useReveal } from '../../hooks/useReveal';
import styles from './Section.module.css';

interface SectionProps {
  id: string;
  /** Rail label, e.g. "About". Also labels the section for assistive tech. */
  label: string;
  /** Two-digit editorial index shown in the left rail. */
  index: string;
  /** Visible display heading, e.g. "About me". */
  heading: string;
  alt?: boolean;
  children: ReactNode;
}

export default function Section({ id, label, index, heading, alt, children }: SectionProps) {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`${styles.section}${alt ? ` ${styles.alt}` : ''}`}
    >
      <div className="shell">
        <div ref={ref} data-visible={visible} className={`${styles.grid} reveal`}>
          <p className={styles.rail}>
            <span className={styles.index}>{index}</span>
            <span>{label}</span>
          </p>

          <div className={styles.body}>
            <h2 id={headingId} className={styles.heading}>
              {heading}
            </h2>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
