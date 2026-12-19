import type { Project } from './types';

export const workIntro =
  'A selection of projects and technical work spanning artificial intelligence, software engineering, and real-world problem-solving.';

/**
 * Order here is the order on the page; SelectedWork derives the row numbers
 * from the array index. Links are only included where a verified public URL
 * exists — projects without one simply omit `links`.
 */
export const projects: Project[] = [
  {
    name: 'AI Evaluation Tooling',
    category: 'Applied AI · Professional work',
    description:
      'Designed and developed evaluation tooling using large language models to assess AI-generated outputs. The work focused on improving evaluation workflows and enabling more structured assessment of AI system performance.',
    topics: ['LLM evaluation', 'Automation', 'AI reliability'],
  },
  {
    name: 'Small Business AI Automation',
    category: 'Applied AI · Independent project',
    description:
      'Designed and implemented AI-powered automation workflows for a Vietnamese coffee business, integrating existing business tools to automate sales analysis and vendor opportunity discovery. Leveraged event-driven and scheduled workflows to deliver actionable business intelligence while minimizing infrastructure costs and operational complexity.',
    topics: ['AI automation', 'Event-driven workflows', 'Square POS', 'Business intelligence'],
  },
  {
    name: 'ezrez',
    category: 'Applied AI · Independent project',
    description:
      'An AI-powered resume tailoring application designed to help job seekers adapt their professional experience to individual job opportunities. The project explores how large language models can support personalized document generation and interactive career assistance.',
    topics: ['Generative AI', 'Document generation', 'Full-stack development'],
    links: [{ label: 'Visit myezrez.com', href: 'https://myezrez.com' }],
  },
  {
    name: 'Barbell',
    category: 'Mobile development · University capstone',
    description:
      'A social fitness application designed to help users track workouts and share their fitness journey with others. Built as a university senior design project using a modern mobile and backend technology stack.',
    topics: ['React Native', 'Expo', 'PostgreSQL', 'tRPC'],
  },
  {
    name: 'EMPOWER UNLV',
    category: 'Public health · Web engineering',
    description:
      'Contributed to the digital infrastructure of a university research initiative that uses wastewater surveillance to inform public health efforts across Southern Nevada.',
    topics: ['Web development', 'Cloud infrastructure', 'Public health technology'],
    links: [
      { label: 'View the repository', href: 'https://github.com/taylorfinelli/EMPOWER-UNLV' },
    ],
  },
];
