import { useEffect, useRef, useState, type ReactNode } from 'react';
import { links } from '../../data/site';
import { ArrowIcon, CheckIcon, CopyIcon, GithubIcon, LinkedInIcon, MailIcon } from '../Icons';
import Section from '../Section/Section';
import styles from './Contact.module.css';

interface Channel {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: ReactNode;
  /** Offer a copy button beside the link, for values people paste elsewhere. */
  copyable?: boolean;
}

const channels: Channel[] = [
  {
    label: 'Email',
    value: links.email,
    href: `mailto:${links.email}`,
    external: false,
    icon: <MailIcon />,
    copyable: true,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/taylorfinelli',
    href: links.linkedin,
    external: true,
    icon: <LinkedInIcon />,
  },
  {
    label: 'GitHub',
    value: 'github.com/taylorfinelli',
    href: links.github,
    external: true,
    icon: <GithubIcon />,
  },
];

/**
 * A mailto link does nothing for visitors without a mail app configured, so
 * the address can also be copied. It sits beside the link rather than inside
 * it, since a button cannot be nested in an anchor.
 */
function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return; // Clipboard unavailable or permission denied: leave the icon as is.
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }

  const action = `Copy ${label.toLowerCase()} address`;

  return (
    <>
      <button
        type="button"
        className={styles.copy}
        onClick={copy}
        aria-label={action}
        title={copied ? 'Copied' : action}
        data-copied={copied}
      >
        {copied ? <CheckIcon /> : <CopyIcon />}
      </button>
      <span role="status" className="visuallyHidden">
        {copied ? `${label} address copied to clipboard` : ''}
      </span>
    </>
  );
}

export default function Contact() {
  return (
    <Section id="contact" index="06" label="Contact" heading="Let’s connect." alt>
      <p className={styles.intro}>
        I’m always interested in connecting with people who care about technology, practical
        problem-solving, and building things that make a difference.
      </p>

      <ul className={styles.list}>
        {channels.map((channel) => (
          <li key={channel.label} className={styles.row}>
            <a
              href={channel.href}
              className={styles.link}
              data-copyable={channel.copyable ?? false}
              {...(channel.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              <span className={styles.icon}>{channel.icon}</span>
              <span className={styles.label}>{channel.label}</span>
              <span className={styles.value}>
                <span className="visuallyHidden">{channel.label}: </span>
                {channel.value}
              </span>
              <span className={styles.arrow}>
                <ArrowIcon />
              </span>
            </a>
            {channel.copyable && <CopyButton value={channel.value} label={channel.label} />}
          </li>
        ))}
      </ul>
    </Section>
  );
}
