import type { ReactNode } from 'react';
import { links } from '../../data/site';
import { ArrowIcon, GithubIcon, LinkedInIcon, MailIcon } from '../Icons';
import Section from '../Section/Section';
import styles from './Contact.module.css';

interface Channel {
  label: string;
  value: string;
  href: string;
  external: boolean;
  icon: ReactNode;
}

const channels: Channel[] = [
  {
    label: 'Email',
    value: links.email,
    href: `mailto:${links.email}`,
    external: false,
    icon: <MailIcon />,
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
          </li>
        ))}
      </ul>
    </Section>
  );
}
