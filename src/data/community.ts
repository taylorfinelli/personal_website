import type { CommunityEntry } from './types';

/** Rendered as the section intro, with the award name linked. */
export const communityAward = {
  lead: 'Earned the',
  name: "President's Volunteer Service Award",
  href: "https://en.wikipedia.org/wiki/President's_Volunteer_Service_Award",
  trail:
    'at the Bronze, Silver, and Gold levels, representing more than 500 hours of community service.',
};

export const community: CommunityEntry[] = [
  {
    organization: 'Hero School',
    href: 'https://heroschool.us/',
    description:
      'Volunteered for more than three years with Hero School, supporting its mission of personal development, lifelong learning, and community empowerment in Las Vegas.',
    photo: {
      src: '/assets/HeroSchool.JPG',
      alt: 'Four Hero School volunteers hold signs offering to work for millions, peace, love, and joy.',
      width: 960,
      height: 640,
    },
  },
  {
    organization: 'Junior Achievement of Southern Nevada',
    href: 'https://southernnevada.ja.org/',
    description:
      'Taught an elementary school class in a low-income community, emphasizing the long-term value of education and the principles of responsible financial decision-making.',
    photo: {
      src: '/assets/JuniorAchievement.jpeg',
      alt: 'Junior Achievement volunteers pose together in an elementary school classroom.',
      width: 1284,
      height: 963,
    },
  },
  {
    organization: 'Get Outdoors Nevada',
    href: 'https://getoutdoorsnevada.org/',
    description:
      'Planted trees and cleared litter from a local park as part of a community effort to preserve public green spaces.',
    photo: {
      src: '/assets/GetOutdoorsNevada.JPG',
      alt: 'Three Get Outdoors Nevada volunteers steady a young tree and spread mulch around its base.',
      width: 960,
      height: 814,
    },
  },
];
