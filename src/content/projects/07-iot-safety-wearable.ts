import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'iot-safety-wearable',
  index: '07',
  featured: false,
  status: 'Prototype',
  title: 'IoT Safety Wearable',
  subtitle: 'Real-time hazard detection fusing gas, pressure, pulse, and IMU sensors.',
  organization: 'Sensor Fusion Prototype',
  category: 'IoT & Sensor Fusion',
  role: 'Developer & Systems Integrator',
  period: '2026',
  summary:
    'Engineered a wearable hazard monitoring system combining gas, pressure, pulse, and IMU (accelerometer/gyroscope) readings with a live status display.',
  tags: ['Sensor Fusion', 'IMU', 'IoT', 'Embedded Systems'],
  imageKeyword: 'safety-wearable',
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A compact wearable system built to monitor wearer vitals and surrounding environmental hazards in real time.',
        ],
      },
      {
        heading: 'Sensors Integrated',
        bullets: [
          'Gas and pressure sensing for ambient hazard alerts.',
          'Pulse monitoring paired with IMU (accelerometer/gyroscope) motion tracking.',
          'Live onboard status display for instant feedback.',
        ],
      },
    ],
  },
};

export default project;
