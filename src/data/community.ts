import type { CommunityEntry } from './types';

export const communityIntro =
  'I believe technical knowledge is most valuable when it is shared. Education, mentorship, and community service have been meaningful parts of my personal and professional development.';

export const community: CommunityEntry[] = [
  {
    organization: 'Hero School',
    href: 'https://heroschool.us/',
    description:
      'Volunteered for more than three years with Hero School, supporting its mission of personal development, lifelong learning, and community empowerment in Las Vegas.',
    recognition: {
      lead: 'Received the',
      award: {
        label: "President's Volunteer Service Award",
        // presidentialserviceawards.gov no longer resolves; Wikipedia is a
        // stable reference for what the award is.
        href: "https://en.wikipedia.org/wiki/President's_Volunteer_Service_Award",
      },
      trail: 'at the Gold level in recognition of my volunteer commitment.',
    },
  },
  {
    organization: 'Junior Achievement of Southern Nevada',
    href: 'https://southernnevada.ja.org/',
    description:
      'Helped deliver educational lessons to elementary school students, introducing concepts related to financial literacy, education, and responsible decision-making.',
  },
  {
    organization: 'Get Outdoors Nevada',
    href: 'https://getoutdoorsnevada.org/',
    description:
      'Supported community volunteer initiatives focused on environmental stewardship and the preservation of outdoor spaces.',
  },
  {
    organization: 'Technical education',
    description:
      "Through my experience as a computer science teaching assistant and in customer-facing technical support, I've developed a deep appreciation for helping people build confidence with technology, regardless of their starting point.",
  },
];
