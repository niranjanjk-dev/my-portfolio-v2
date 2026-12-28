import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'iot-water-flow-control',
  index: '08',
  featured: false,
  status: 'Completed',
  title: 'IoT Water Flow Control System',
  subtitle: 'Automated flow monitoring and valve control with real-time mobile telemetry.',
  organization: 'IoT & Automation Build',
  category: 'IoT & Telemetry',
  role: 'Developer & Systems Integrator',
  period: '2025 – 2026',
  summary:
    'Built a connected water flow control system featuring live mobile telemetry for remote monitoring and automated regulation.',
  tags: ['IoT', 'Mobile Telemetry', 'Flow Sensing', 'Automation'],
  imageKeyword: 'water-flow',
  videoUrl: 'https://drive.google.com/file/d/12bUirjdyZ9fZ3pzyZRMTo2nTjUkaP6ga/view?usp=drive_link',
  videoLabel: 'Working Demo',
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'An IoT-enabled fluid control system built to monitor water flow rates in real time and provide live telemetry straight to a mobile interface.',
        ],
      },
      {
        heading: 'What I Built',
        bullets: [
          'Integrated flow sensing with automated valve control logic.',
          'Set up real-time mobile telemetry for remote status visibility and control.',
        ],
      },
    ],
  },
};

export default project;
