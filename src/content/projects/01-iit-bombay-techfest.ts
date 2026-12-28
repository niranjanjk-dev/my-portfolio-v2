import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'iit-bombay-techfest',
  index: '01',
  featured: true,
  title: 'Urban Autonomous Mobility Challenge',
  subtitle: 'Led Team Alpha to 2nd Place nationally at IIT Bombay Techfest 2026.',
  organization: 'IIT Bombay Techfest 2026',
  category: 'National Competition',
  role: 'Team Lead — Team Alpha (5 Members)',
  period: 'Dec 2026',
  badge: '2nd Place',
  summary:
    'Built a custom autonomous vehicle from scratch, directing mechanical fabrication, embedded integration, and autonomous navigation testing.',
  tags: ['Autonomous Vehicle', 'Team Lead', 'Embedded Systems', 'Navigation'],
  imageKeyword: 'iit-bombay',
  heroFallbackKeyword: 'iit-bombay',
  videoUrl: "https://drive.google.com/file/d/1HgWIvKeiAB9NrdMqP6NgoPHJOdLzHVhG/view?usp=sharing",
  videoLabel: "Working Video",
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'At IIT Bombay Techfest 2026 (Dec 16–18, 2026), I led Team Alpha — a 5-member cross-functional engineering squad — in the Urban Autonomous Mobility Challenge.',
        ],
      },
      {
        heading: 'The Challenge',
        paragraphs: [
          'Designing, fabricating, and validating a track-ready custom autonomous vehicle from scratch under strict competition timelines while aligning mechanical, electrical, and software milestones.',
        ],
      },
      {
        heading: 'Engineering & Execution',
        bullets: [
          'Directed end-to-end mechanical fabrication and chassis integration for stability and serviceability.',
          'Coordinated embedded system interfacing across sensors, actuators, and compute modules.',
          'Led on-track autonomous navigation testing, debugging edge cases iteratively between runs.',
        ],
      },
      {
        heading: 'Outcome',
        highlight: true,
        paragraphs: [
          'Secured 2nd Place nationally at IIT Bombay Techfest 2026 against competitive collegiate teams from across India.',
        ],
      },
    ],
  },
};

export default project;
