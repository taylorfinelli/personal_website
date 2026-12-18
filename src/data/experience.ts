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
          'Build scalable software systems in an AI-focused organization, working at the intersection of backend engineering, distributed infrastructure, and applied artificial intelligence. Collaborate across engineering and product teams to deliver reliable solutions supporting customer experiences at scale.',
      },
      {
        title: 'Software Development Engineer I',
        period: 'February 2025 — September 2026',
        end: '2026-09',
        description:
          'Designed and developed cloud-native applications, internal engineering tools, and backend services. Contributed to AI evaluation tooling, workflow automation, and systems that improve the reliability and efficiency of engineering operations.',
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
          'Modernized a university public health research website using React, TypeScript, and cloud infrastructure, with an emphasis on maintainability, security, and usability.',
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
          'Developed features for internal workflow management applications, applying graph algorithms to model complex task dependencies. Collaborated with engineers and customers to translate operational requirements into practical software solutions.',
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
          "Maintained and improved the university newspaper's digital presence, supporting website operations, content publishing, accessibility, and user experience.",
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
          'Supported undergraduate computer science students through office hours, tutoring, code reviews, and assignment feedback. Helped students understand algorithms, programming fundamentals, and software engineering concepts.',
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
          'Built full-stack features for internal engineering tools using TypeScript, React, and Java. Developed functionality that improved how users visualize and understand information across complex workflows.',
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
          'Contributed to the development and management of web content, including text, images, video, and other multimedia elements. Collaborated with fellow interns to plan and deliver improvements to the website.',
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
          'Provided hands-on technical support, diagnosed hardware and software issues, and helped customers understand and resolve technical problems. Developed strong communication and problem-solving skills while working directly with people from diverse technical backgrounds.',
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
