import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'mecanum-wheel-car',
  index: '10',
  featured: false,
  status: 'Completed',
  title: 'Omnidirectional Mecanum Wheel Car',
  subtitle: 'Holonomic 4-wheel mobile platform capable of strafing, diagonal, and zero-turn motion.',
  organization: 'Robotics Platform Build',
  category: 'Mobile Robotics',
  role: 'Builder & Control Developer',
  period: '2025 – 2026',
  summary:
    'Engineered an omnidirectional Mecanum wheel car with independent wheel control for holonomic movement across tight spaces.',
  tags: ['Mecanum Wheels', 'Holonomic Drive', 'Motor Control', 'Robotics'],
  imageKeyword: 'mecanum',
  videoUrl: "https://drive.google.com/file/d/1AfuaoYM2RZdyDAfEhVInFIndCZyLP1p6/view?usp=drive_link",
  videoLabel: "Working Demo",
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A custom mobile robotics platform using four Mecanum wheels to achieve true omnidirectional movement — forward, lateral strafing, diagonal travel, and in-place rotation.',
        ],
      },
      {
        heading: 'What I Built',
        bullets: [
          'Assembled the 4-wheel Mecanum chassis and wired independent motor driver channels.',
          'Implemented directional drive mixing logic for smooth holonomic control.',
        ],
      },
    ],
  },
};

export default project;
