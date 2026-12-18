import { site } from '../../data/site';
import styles from './Footer.module.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.inner}>
          <p className={styles.name}>{site.name}</p>
          <p className={styles.location}>{site.location}</p>
          <p className={styles.copyright}>
            Copyright © {year} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
