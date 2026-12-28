import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'spider-robot-rl',
  index: '06',
  featured: false,
  status: 'Ongoing',
  title: '4-Legged Spider Robot',
  subtitle: 'Quadruped platform targeting Reinforcement Learning locomotion.',
  organization: 'Personal Robotics Build',
  category: 'Robotics Prototype',
  role: 'Lead Builder & Control Developer',
  period: '2026 – Present',
  summary:
    'Actively developing a 4-legged spider robot for RL-based gait generation; mechanical assembly complete.',
  tags: ['Robotics', 'Reinforcement Learning', 'Mechanical Assembly'],
  imageKeyword: 'spider-robot',
  videoUrl: null,
  videoLabel: null,
  comingSoon: true,
  comingSoonNote:
    'Mechanical assembly is complete — RL locomotion testing, build log, photos, and demo video are coming soon.',
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'An ongoing quadruped robotics build designed as a physical testbed for Reinforcement Learning locomotion experiments.',
        ],
      },
      {
        heading: 'Current Progress',
        bullets: [
          'Mechanical assembly completed.',
          'Preparing joint control interfacing and simulation-to-real gait testing.',
        ],
      },
    ],
  },
};

export default project;
