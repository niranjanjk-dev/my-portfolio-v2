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
    'Actively developing a 4-legged spider robot for RL-based gait generation; mechanical assembly and servo horn fitment complete.',
  tags: ['Robotics', 'Reinforcement Learning', 'Mechanical Assembly'],
  imageKeyword: 'spider-robot',
  videoUrl: null,
  videoLabel: null,
  comingSoon: true,
  comingSoonNote:
    'Mechanical assembly and servo horn fitment are complete — RL locomotion testing, build log, photos, and demo video are coming soon.',
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'An ongoing quadruped robotics build designed as a physical testbed for Reinforcement Learning locomotion experiments, with custom-fitted servo horn mounts and assembled 3D-printed mechanics.',
        ],
      },
      {
        heading: 'Current Progress',
        bullets: [
          'Reworked 3D-printed mounts for proper servo horn fitment and completed mechanical assembly.',
          'Preparing joint control interfacing and simulation-to-real gait testing.',
        ],
      },
    ],
  },
};

export default project;
