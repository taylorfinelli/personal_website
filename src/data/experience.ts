import type { ExperienceEntry } from './types';

/**
 * Source entries. Display order is derived below rather than hand-maintained,
 * so adding a role cannot silently break the chronology. Roles are grouped by
 * organization, which is what makes the Amazon SDE I → SDE II progression
 * read at a glance.
 */
const entries: ExperienceEntry[] = [
  {
    organization: 'Amazon',
    span: '2025 — Present',
    roles: [
      {
        title: 'Software Development Engineer II',
        period: 'October 2026 — Present',
        end: 'present',
        description:
          'Building the user interface and high-throughput read service for an upcoming customer-facing feature, with APIs designed to serve more than 100 million customers. Partner with engineering, applied science, product, UX, and PR teams to take the feature from design to launch.',
        note: 'More details coming after launch.',
      },
      {
        title: 'Software Development Engineer I',
        period: 'February 2025 — September 2026',
        end: '2026-09',
        description:
          'Focused on applied AI for personalization. Built an LLM-based system that catches defects in personalized recommendations, and a customer insights AI agent that lets teams dig into the shopping context behind the recommendations and search results customers see.',
      },
    ],
  },
  {
    organization: 'UNLV EMPOWER',
    span: '2024 — 2025',
    roles: [
      {
        title: 'Web Developer',
        period: 'March 2024 — January 2025',
        end: '2025-01',
        description:
          'Modernized the website for a university research initiative that uses wastewater surveillance to inform public health efforts across Southern Nevada. Rebuilt it with React, TypeScript, and cloud infrastructure, with an emphasis on maintainability, security, and usability.',
      },
    ],
  },
  {
    organization: 'Amazon Web Services',
    span: '2024',
    roles: [
      {
        title: 'Software Development Engineering Intern',
        period: 'May 2024 — August 2024',
        end: '2024-08',
        description:
          "Designed and built a dependency graph visualizer for an internal data pipeline orchestration platform, mapping an account's entire task hierarchy, including dependencies that span multiple workflows. Reconstructed large, multi-layered graphs from separate job and relationship data stores, supporting both upstream and downstream exploration, and added keyword search that isolates a matching job and automatically expands the path to it.",
      },
    ],
  },
  {
    organization: 'Scarlet & Gray Free Press',
    span: '2020 — 2024',
    roles: [
      {
        title: 'Webmaster',
        period: 'August 2020 — August 2024',
        end: '2024-08',
        description:
          "Rebuilt the university newspaper's website on a modern content management platform, giving it a refreshed visual design and a simpler article publishing workflow. Owned day-to-day site operations, kept weekly articles published on schedule, and reviewed engagement KPIs with the editorial team to identify top-performing stories.",
      },
    ],
  },
  {
    organization: 'University of Nevada, Las Vegas',
    span: '2023 — 2024',
    roles: [
      {
        title: 'Computer Science Teaching Assistant',
        period: 'August 2023 — July 2024',
        end: '2024-07',
        description:
          'Taught programming fundamentals in the introductory computer science course, guiding students, many writing code for the first time, through office hours, one-on-one tutoring, code reviews, and detailed assignment feedback. Helped beginners build the problem-solving skills and confidence that carry them through the rest of the degree.',
      },
    ],
  },
  {
    organization: 'Amazon Web Services',
    span: '2023',
    roles: [
      {
        title: 'Software Development Engineering Intern',
        period: 'June 2023 — September 2023',
        end: '2023-09',
        description:
          'Built a workflow visualizer for an internal orchestration platform powering interdependent business intelligence pipelines, giving users an at-a-glance view of task status across complex workflows. Shipped UI enhancements and bug fixes throughout the platform using TypeScript, React, and Java.',
      },
    ],
  },
  {
    organization: 'US Department of Veterans Affairs',
    span: '2021 — 2022',
    roles: [
      {
        title: 'Web Content Management Intern',
        period: 'September 2021 — May 2022',
        end: '2022-05',
        description:
          "Managed content for a public-facing federal website serving veterans and their families, producing and publishing text, imagery, video, and multimedia. Partnered with a team of interns to plan and ship improvements to the site's content and user experience.",
      },
    ],
  },
  {
    organization: 'Apple',
    span: '2021 — 2023',
    roles: [
      {
        title: 'Technical Specialist',
        period: 'August 2021 — May 2023',
        end: '2023-05',
        description:
          'Diagnosed and resolved hardware and software issues at a high-traffic Las Vegas Strip location, communicating clearly with customers from around the world, often across language barriers. Maintained a 100% customer satisfaction rating for the entire tenure while consistently handling one of the highest appointment volumes on the team.',
      },
    ],
  },
];

/** "present" sorts above any real date; otherwise compare YYYY-MM lexically. */
function endRank(end: string): string {
  return end === 'present' ? '9999-99' : end;
}

/** Reverse-chronological by each organization's most recent role. */
export const experience: ExperienceEntry[] = entries
  .map((entry) => ({
    ...entry,
    roles: [...entry.roles].sort((a, b) => endRank(b.end).localeCompare(endRank(a.end))),
  }))
  .sort((a, b) => endRank(b.roles[0].end).localeCompare(endRank(a.roles[0].end)));
