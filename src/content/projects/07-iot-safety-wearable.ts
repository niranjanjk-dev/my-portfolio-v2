import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'iot-safety-wearable',
  index: '07',
  featured: false,
  status: 'Prototype',
  title: 'IoT Upper-Arm Safety Wearable',
  subtitle: 'Upper-arm hazard detection prototype fusing gas, pressure, pulse, and IMU sensors.',
  organization: 'Sensor Fusion Prototype',
  category: 'IoT & Sensor Fusion',
  role: 'Developer & Systems Integrator',
  period: '2026',
  summary:
    'Built an upper-arm wearable safety prototype (worn between shoulder and elbow; not a commercial product) combining gas, pressure, pulse, and IMU readings with a live status display.',
  tags: ['Upper-Arm Wearable', 'Sensor Fusion', 'IMU', 'Prototype'],
  imageKeyword: 'safety-wearable',
  videoUrl: null,
  videoLabel: null,
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A compact safety wearable prototype worn on the upper arm (below the shoulder and above the elbow) built to explore real-time monitoring of wearer vitals and surrounding environmental hazards. This was built strictly as a functional hardware prototype rather than a commercial product.',
        ],
      },
      {
        heading: 'Sensors Integrated',
        bullets: [
          'Gas and pressure sensing for ambient hazard alerts.',
          'Pulse monitoring paired with IMU (accelerometer/gyroscope) motion tracking.',
          'Live onboard status display for instant feedback right on the upper arm.',
        ],
      },
    ],
  },
};

export default project;
