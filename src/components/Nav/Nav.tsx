import { useCallback, useEffect, useId, useRef, useState } from 'react';
import { HERO_NAME_ID } from '../../constants';
import { navItems, site } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrolledPast } from '../../hooks/useScrolledPast';
import styles from './Nav.module.css';

const SECTION_IDS = navItems.map((item) => item.href.slice(1));

/** Matches --nav-h (4.25rem), so the name hands off exactly as the hero
 *  heading slips behind the header rather than at the viewport edge. */
const NAV_HEIGHT_PX = 68;

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const active = useActiveSection(SECTION_IDS);

  // The hero already states the name at full size, so the header holds it back
  // until the hero heading scrolls away. Keep it on screen while the mobile
  // panel is open, where it is the only thing identifying the page.
  const heroNamePassed = useScrolledPast(HERO_NAME_ID, NAV_HEIGHT_PX);
  const showBrand = heroNamePassed || open;

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Escape closes the panel and returns focus to the control that opened it.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
        toggleRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, close]);

  // Keep the panel from staying open when the layout switches to desktop.
  useEffect(() => {
    const query = window.matchMedia('(min-width: 48rem)');
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) close();
    };

    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, [close]);

  return (
    <header className={styles.nav} data-scrolled={scrolled}>
      <nav aria-label="Primary" className="shell">
        <div className={styles.inner}>
          <a
            href="#top"
            className={styles.brand}
            data-visible={showBrand}
            tabIndex={showBrand ? undefined : -1}
            aria-hidden={showBrand ? undefined : true}
            onClick={close}
          >
            {site.name}
          </a>

          <ul className={styles.list}>
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={styles.link}
                  aria-current={active === item.href.slice(1) ? 'true' : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Close' : 'Menu'}
            <span className={styles.bars} aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>

        {open && (
          <div id={panelId} className={styles.panel}>
            <ul className={styles.panelList}>
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={styles.panelLink}
                    aria-current={active === item.href.slice(1) ? 'true' : undefined}
                    onClick={close}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
