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
      "An LLM-as-a-judge platform that evaluates personalized recommendations against a customer's shopping context, flagging defects such as incompatible accessories, out-of-season products, and premature replenishment suggestions. A multi-tenant architecture lets each team run evaluations on its own Bedrock capacity and keep results in its own storage, while a companion console surfaces every flagged recommendation with the model's reasoning, defect type, and relevance score. The visibility it created helped teams substantially reduce their recommendation defect rates.",
    topics: ['LLM-as-a-judge', 'Amazon Bedrock', 'Multi-tenant architecture'],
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
];
