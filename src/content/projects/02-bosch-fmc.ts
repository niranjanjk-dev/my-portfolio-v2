import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'bosch-fmc',
  index: '02',
  featured: true,
  title: 'Bosch Future Mobility Challenge',
  subtitle: 'Global Pre-Finals in Romania — selected Top 22 out of 156 international teams.',
  organization: 'Global Pre-Finals · Romania',
  category: 'Global Competition',
  role: 'Core Team Member & System Integration',
  period: 'May 2026',
  badge: 'Top 22 / 156',
  summary:
    'Developed the onboard autonomous vehicle software stack on Raspberry Pi (C++, Python) for real-time lane detection, obstacle avoidance, and sign recognition.',
  tags: ['Raspberry Pi', 'C++', 'Python', 'System Integration'],
  imageKeyword: 'bosch-romania',
  heroFallbackKeyword: 'bosch-romania',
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
          'Delivering low-latency perception and reliable vehicle control simultaneously on constrained onboard hardware (Raspberry Pi) under varied lighting and dynamic track obstacles.',
        ],
      },
      {
        heading: 'Engineering & Execution',
        bullets: [
          'Engineered the onboard autonomous software stack using C++ and Python on Raspberry Pi.',
          'Implemented real-time lane detection, obstacle avoidance, and traffic sign recognition pipelines.',
          'Handled end-to-end hardware-software integration and pre-finals track calibration in Romania.',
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
