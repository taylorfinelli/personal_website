export const site = {
  name: 'Taylor Finelli',
  title: 'Software Engineer at Amazon',
  location: 'Seattle, Washington',
  intro:
    'I build reliable software systems, explore practical applications of artificial intelligence, and care deeply about making technology more useful and accessible to others.',
  url: 'https://taylorfinelli.com/',
} as const;

/** Verified links carried over from the previous site. */
export const links = {
  email: 'taylorjfinelli@gmail.com',
  linkedin: 'https://www.linkedin.com/in/taylorfinelli/',
  github: 'https://github.com/taylorfinelli',
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Community', href: '#community' },
  { label: 'Contact', href: '#contact' },
];

/** Masthead detail list shown opposite the hero introduction. */
export const heroMeta: { label: string; value: string }[] = [
  { label: 'Based in', value: 'Seattle, Washington' },
  { label: 'Currently', value: 'Software Development Engineer II, Amazon' },
  { label: 'Focus', value: 'Distributed systems, cloud infrastructure, applied AI' },
  { label: 'Studied', value: 'B.S. Computer Science, University of Nevada, Las Vegas' },
];

export const aboutParagraphs: string[] = [
  "I'm a software engineer based in Seattle, Washington, with a background in distributed systems, cloud infrastructure, and applied artificial intelligence.",
  'At Amazon, I work on building reliable software systems at scale and applying AI to solve complex problems. I’m particularly interested in the intersection of technology, business, and the people who use it.',
  'Outside of my professional work, I enjoy building independent software projects, exploring emerging technologies, and finding practical ways technology can improve everyday workflows. I believe the most valuable technology is not necessarily the most complex, but the technology that meaningfully improves someone’s life.',
  'My background in technical education, customer support, and community service has shaped how I approach engineering: with curiosity, empathy, and a focus on outcomes.',
];
