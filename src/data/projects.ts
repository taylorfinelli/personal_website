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
    topics: ['AI automation', 'Event-driven workflows', 'Business intelligence'],
  },
  {
    name: 'ezrez',
    category: 'Applied AI · Independent project',
    description:
      "An AI-powered application that tailors a job seeker's resume to a specific role. It merges past resumes into a single work history, compares that history with a job description, and asks targeted questions about the gaps, with an AI coach to help draw out concrete results. It then rewrites each bullet using only details the candidate has provided, and the finished resume is typeset as a one-page PDF. Long-running AI and document generation jobs run in the background on AWS, and an interactive demo walks through the full experience with sample data.",
    topics: ['Generative AI', 'Next.js', 'AWS', 'Supabase'],
    links: [
      { label: 'Try the demo', href: 'https://www.myezrez.com/demo' },
      { label: 'Visit myezrez.com', href: 'https://myezrez.com' },
    ],
  },
  {
    name: 'Barbell',
    category: 'Mobile development · University capstone',
    description:
      'A social fitness application designed to help users track workouts and share their fitness journey with others. Built as a university senior design project using a modern mobile and backend technology stack.',
    topics: ['React Native', 'Expo', 'PostgreSQL', 'tRPC'],
  },
];
