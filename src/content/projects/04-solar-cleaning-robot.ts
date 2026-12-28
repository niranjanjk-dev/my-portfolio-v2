import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'solar-cleaning-robot',
  index: '04',
  featured: true,
  title: 'Autonomous Solar Panel Cleaning Robot',
  subtitle: 'Modular SolidWorks chassis with adaptive hooks and ESP32 slope stabilization.',
  organization: 'Mechanical & Embedded System',
  category: 'Robotics Project',
  role: 'Team Lead & Developer',
  period: 'Jan – Mar 2026',
  videoUrl: 'https://drive.google.com/file/d/1lwwsHOELgB8wtftut2hoj6KAJbCF4P2i/view?usp=drive_link',
  videoLabel: 'Working Demo', // optional,
  summary:
    'Designed a modular chassis with an adaptive hook mechanism and programmed an ESP32 for autonomous surface navigation across tilted solar panels.',
  tags: ['SolidWorks', 'ESP32', '3D CAD', 'Autonomous Navigation'],
  imageKeyword: 'solar-panel',
  heroFallbackKeyword: 'solar-panel',
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Dust accumulation noticeably reduces solar panel efficiency. As Team Lead & Developer, I built a lightweight autonomous robot capable of cleaning tilted solar arrays without manual intervention.',
        ],
      },
      {
        heading: 'The Challenge',
        paragraphs: [
          'Maintaining traction, alignment, and safe edge retention across angled glass surfaces while keeping the mechanical structure modular and lightweight.',
        ],
      },
      {
        heading: 'Engineering & Execution',
        bullets: [
          'Modeled a modular 3D chassis in SolidWorks incorporating an adaptive hook retention mechanism.',
          'Programmed an ESP32 microcontroller for autonomous surface navigation and slope stabilization.',
          'Fabricated and field-tested roller cleaning hardware against outdoor solar array conditions.',
        ],
      },
      {
        heading: 'Outcome',
        highlight: true,
        paragraphs: [
          'Delivered a working autonomous prototype capable of traversing inclined panels with stable mechanical guidance.',
        ],
      },
    ],
  },
};

export default project;
