import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'osmania-research',
  index: '03',
  featured: true,
  title: 'Wearable Sensor Fusion for Tremor Rehab',
  subtitle: 'Research internship at Osmania University (NAAC A+ · NIRF Top 30).',
  organization: 'Osmania University',
  category: 'Research Internship',
  role: 'Research Intern — Wearable Sensor Fusion',
  period: 'Jun – Jul 2026',
  summary:
    'Proof-of-concept study on predictive closed-loop TENS for functional tremor rehabilitation using wearable sensor fusion and applied control systems.',
  tags: ['Sensor Fusion', 'Control Systems', 'Closed-Loop TENS', 'Research'],
  imageKeyword: 'osmania-university',
  heroFallbackKeyword: 'osmania-university',
  videoUrl: null,
  videoLabel: null,
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'Completed a research internship at Osmania University (NAAC A+ Accredited; NIRF Top 30 University) focused on wearable biomedical robotics and real-time tremor suppression.',
        ],
      },
      {
        heading: 'The Challenge',
        paragraphs: [
          'Accurately detecting involuntary tremor motion in real time and translating noisy multi-sensor signals into responsive, safe closed-loop stimulation timing.',
        ],
      },
      {
        heading: 'Research & Execution',
        bullets: [
          'Contributed to the proof-of-concept study: "Predictive Closed Loop TENS for Functional Tremor Rehabilitation Using Wearable Sensor Fusion."',
          'Integrated wearable sensor fusion concepts with feedback control methodologies.',
          'Explored practical design constraints for comfort, latency, and human-centered rehabilitation.',
        ],
      },
      {
        heading: 'Outcome',
        highlight: true,
        paragraphs: [
          'Established a functional research proof-of-concept demonstrating how applied control systems can drive real human impact in rehabilitation technology.',
        ],
      },
    ],
  },
};

export default project;
