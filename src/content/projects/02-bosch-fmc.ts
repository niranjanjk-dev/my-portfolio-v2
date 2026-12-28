import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'bosch-fmc',
  index: '02',
  featured: true,
  title: 'Bosch Future Mobility Challenge',
  subtitle:
    'Global Pre-Finals in Romania — selected Top 22 out of 156 international teams.',
  organization: 'Global Pre-Finals · Romania',
  category: 'Global Competition',
  role: 'Localization, Sign Detection & Dashboard',
  period: 'May 2026',
  badge: 'Top 22 / 156',
  videoUrl: 'https://drive.google.com/file/d/1_NgVzNw3tk8fhLIdjZXP5yFuvKrSFdg_/view?usp=drive_link',
  videoLabel: 'Working Demo', // optional,
  summary:
    'Built real-time vehicle localization, traffic sign detection, and the live monitoring dashboard on Raspberry Pi (C++, Python) for end-to-end track runs.',
  tags: ['Localization', 'Sign Detection', 'Dashboard', 'Raspberry Pi'],
  imageKeyword: 'bosch-romania',
  heroFallbackKeyword: 'bosch-romania',
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'The Bosch Future Mobility Challenge brings together university teams worldwide to build autonomous driving algorithms for 1:10 scale vehicles navigating miniature smart-city environments.',
        ],
      },
      {
        heading: 'The Challenge',
        paragraphs: [
          'Maintaining accurate vehicle localization, low-latency traffic sign detection, and live telemetry visibility simultaneously on constrained onboard hardware (Raspberry Pi) under varied track lighting.',
        ],
      },
      {
        heading: 'What I Built',
        bullets: [
          'Vehicle Localization — tracked real-time position and orientation for reliable track navigation.',
          'Sign Detection — implemented real-time traffic sign recognition pipelines using Python & C++.',
          'Live Dashboard — built a monitoring interface to visualize vehicle state, detections, and telemetry during testing and pre-finals runs in Romania.',
        ],
      },
      {
        heading: 'Outcome',
        highlight: true,
        paragraphs: [
          'Selected in the Top 22 teams out of 156 international entries globally and represented our team at the global pre-finals in Romania.',
        ],
      },
    ],
  },
};

export default project;
