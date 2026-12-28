import type { ProjectDefinition } from './types';

/**
 * COPY THIS FILE to add a new project (remove the leading underscore!):
 * Example: `09-my-new-robot.ts`
 *
 * The website automatically:
 * 1. Adds it to the All Projects Gallery (#/gallery)
 * 2. Adds it to Home "Featured Works" if `featured: true`
 * 3. Creates its dedicated blog page at #/work/<id>
 * 4. Matches every photo in `src/assets/projects/` containing `imageKeyword`
 */
const project: ProjectDefinition = {
  id: 'my-new-robot',
  index: '09',
  featured: false,
  status: 'Ongoing',
  title: 'My New Robot',
  subtitle: 'Short individual subtitle explaining what makes this build unique.',
  organization: 'Personal Build / Competition / University',
  category: 'Robotics Project',
  role: 'Team Lead — Localization & Control',
  period: 'Jan 2027',
  badge: 'Optional Badge',
  summary:
    'One or two concise sentences describing what you built and your specific contribution.',
  tags: ['ROS 2', 'C++', 'Python', 'Hardware'],
  imageKeyword: 'my-new-robot',
  videoUrl: null,
  videoLabel: null,
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Share the story behind this project — why you started it, who you built it with, and what problem you set out to solve.',
        ],
      },
      {
        heading: 'What I Worked On',
        bullets: [
          'Localization and sensor fusion setup.',
          'Embedded hardware wiring and control loops.',
          'Field testing and iteration.',
        ],
      },
      {
        heading: 'Outcome & Takeaways',
        highlight: true,
        paragraphs: [
          'Summarize the result, competition rank, or biggest lesson you learned from this build.',
        ],
      },
    ],
  },
};

export default project;
