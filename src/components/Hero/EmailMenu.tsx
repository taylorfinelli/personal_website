import { useEffect, useId, useRef, useState, type FocusEvent } from 'react';
import { links } from '../../data/site';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { ArrowIcon, CheckIcon, ChevronIcon, CopyIcon, MailIcon } from '../Icons';
import styles from './EmailMenu.module.css';

/** How long "Copied" stays visible before the menu closes itself. */
const CLOSE_AFTER_COPY_MS = 1200;

/**
 * Email shortcut for the hero: a disclosure button whose panel offers to open
 * the visitor's mail app or copy the address. A plain disclosure rather than
 * an ARIA menu, so the two choices stay ordinary, tabbable controls.
 */
export default function EmailMenu() {
  const [open, setOpen] = useState(false);
  const { copied, copy } = useCopyToClipboard(CLOSE_AFTER_COPY_MS);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  // Close on a click outside, or on Escape (returning focus to the trigger).
  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  /** Close after a choice, keeping keyboard focus off the hidden panel. */
  function closeFromPanel() {
    if (rootRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
    setOpen(false);
  }

  // Once the copy confirmation has been shown, put the panel away.
  const wasCopied = useRef(false);
  useEffect(() => {
    if (wasCopied.current && !copied) closeFromPanel();
    wasCopied.current = copied;
  }, [copied]);

  // Tabbing out of the panel closes it, as clicking away does.
  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
  }

  return (
    <div ref={rootRef} className={styles.root} onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        className={styles.trigger}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <MailIcon />
        Email
        <span className={styles.chevron}>
          <ChevronIcon />
        </span>
      </button>

      <div id={panelId} className={styles.panel} hidden={!open}>
        <p className={styles.address}>{links.email}</p>

        <a href={`mailto:${links.email}`} className={styles.item} onClick={closeFromPanel}>
          <MailIcon />
          Send an email
          <span className={styles.itemEnd}>
            <ArrowIcon />
          </span>
        </a>

        <button
          type="button"
          className={styles.item}
          data-copied={copied}
          onClick={() => copy(links.email)}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          {copied ? 'Copied' : 'Copy email address'}
        </button>
      </div>

      <span role="status" className="visuallyHidden">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </div>
  );
}
