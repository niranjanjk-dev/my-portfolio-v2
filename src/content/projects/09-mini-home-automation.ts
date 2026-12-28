import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'mini-home-automation',
  index: '09',
  featured: false,
  status: 'Completed',
  title: 'Mini Home Automation System',
  subtitle: 'Offline voice-controlled appliance switching powered by the VC-02 module.',
  organization: 'Embedded & Automation Build',
  category: 'Embedded Automation',
  role: 'Developer & Hardware Builder',
  period: '2025 – 2026',
  summary:
    'Developed a compact voice-activated home automation setup using the VC-02 offline speech recognition module.',
  tags: ['VC-02 Module', 'Voice Control', 'Embedded Systems', 'Automation'],
  imageKeyword: 'home-automation',
  videoUrl: "https://drive.google.com/file/d/1ndmQRj0cSTPvW3xMcUujiF2HmAiEkHVw/view?usp=drive_link",
  videoLabel: "Working Demo",
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'A compact, responsive home automation prototype allowing reliable offline voice control of household loads without cloud dependency.',
        ],
      },
      {
        heading: 'What I Built',
        bullets: [
          'Configured the VC-02 offline voice recognition module for custom trigger commands.',
          'Interfaced switching hardware cleanly for fast, low-latency appliance actuation.',
        ],
      },
    ],
  },
};

export default project;
