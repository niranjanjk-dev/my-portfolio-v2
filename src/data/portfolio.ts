import type { ShaderVariant } from '../components/shaders/HeroBackground';

export interface ProjectBlogContent {
  overview: string;
  challenge: string;
  build: string[];
  outcome: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  organization: string;
  category: string;
  role: string;
  period: string;
  badge?: string;
  summary: string;
  highlights: string[];
  tags: string[];
  link?: string;
  blog: ProjectBlogContent;
}

export interface PrototypeItem {
  title: string;
  status: string;
  description: string;
  tags: string[];
}

export interface CapabilityItem {
  index: string;
  title: string;
  description: string;
  tools: string[];
}

export interface LeadershipItem {
  organization: string;
  role: string;
  type: string;
  period: string;
  summary: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const portfolio = {
  /** Switch default hero WebGL shader: 'side-rays' | 'dark-veil' */
  defaultShader: 'side-rays' as ShaderVariant,

  brand: {
    name: 'Niranjan Jagadeesh Kumar S',
    shortName: 'Niranjan JK',
    monogram: 'NJK',
    role: 'Mechatronics Engineer · Autonomous Systems & Robotics',
    location: 'Coimbatore, Tamil Nadu, India',
    availability: 'Open to Robotics & Research Collaborations',
    email: 's.niranjanjagadeeshkumarsnk@gmail.com',
    phone: '+91-6380177122',
  },

  hero: {
    eyebrow: 'B.E. Mechatronics · KPRIET',
    basedIn: 'Based in Coimbatore, IN',
    basedRole: 'Mechatronics + Robotics Engineer',
    headlineLine1: 'Autonomous',
    headlineLine2: 'Systems Built',
    headlineLine3: 'for Reality.',
    subcopy:
      'Mechatronics engineer — robotics, sensor fusion & embedded control.',
    tickerItems: [
      'Autonomous Vehicles',
      'ROS 1 & 2',
      'Sensor Fusion',
      'SolidWorks CAD',
      'Embedded Systems',
      'Computer Vision',
      'Control Systems',
      'IoT & Automation',
    ],
    /** Drop a video (.mp4/.webm) or image URL here to replace the interactive showcase card */
    mediaUrl: '' as string,
    showcaseSlides: [
      {
        tag: 'IIT Bombay Techfest 2026',
        metric: '2nd Place',
        caption: 'Team Lead · Urban Autonomous Mobility Challenge (Team Alpha)',
      },
      {
        tag: 'Bosch Future Mobility Challenge',
        metric: 'Top 22 / 156',
        caption: 'Global Pre-Finals · Romania · Autonomous Vehicle Stack',
      },
      {
        tag: 'Osmania University Research',
        metric: 'Closed-Loop',
        caption: 'Wearable Sensor Fusion for Functional Tremor Rehabilitation',
      },
      {
        tag: 'Ongoing Prototype',
        metric: 'RL Quadruped',
        caption: '4-Legged Spider Robot targeting Reinforcement Learning locomotion',
      },
    ],
    primaryCta: { label: 'Selected Work', href: '#work' },
    secondaryCta: { label: 'Get in Touch', href: '#contact' },
  },

  about: {
    eyebrow: 'About & Education',
    headline:
      'Bridging mechanical design, embedded control, and intelligent perception.',
    paragraphs: [
      'I am a Mechatronics undergraduate at KPR Institute of Engineering and Technology (Coimbatore), building custom autonomous vehicles, sensor-fusion wearables, and automated robotic systems from CAD through field testing.',
      'My work spans leading Team Alpha to 2nd Place at IIT Bombay Techfest 2026, representing our team in the global pre-finals of the Bosch Future Mobility Challenge in Romania (Top 22 of 156 teams), and researching closed-loop tremor rehabilitation at Osmania University.',
    ],
    education: {
      institution: 'KPR Institute of Engineering and Technology',
      location: 'Coimbatore, Tamil Nadu, India',
      degree: 'Bachelor of Engineering (B.E.) in Mechatronics',
      graduation: 'Expected May 2029',
      cgpa: '9.36 / 10.0',
      foundation: 'CBSE Class XII (93%) · CBSE Class X (92%)',
    },
    stats: [
      { value: '9.36', label: 'Current CGPA / 10' },
      { value: '2nd', label: 'IIT Bombay Techfest' },
      { value: 'Top 22', label: 'Bosch Global (156 Teams)' },
    ],
  },

  projects: [
    {
      id: 'iit-bombay-techfest',
      index: '01',
      title: 'Urban Autonomous Mobility Challenge',
      organization: 'IIT Bombay Techfest 2026',
      category: 'National Competition',
      role: 'Team Lead — Team Alpha (5 Members)',
      period: 'Dec 2026',
      badge: '2nd Place',
      summary:
        'Led a 5-member cross-functional team to secure 2nd Place at IIT Bombay (Dec 16–18, 2026) with a custom autonomous vehicle built from scratch.',
      highlights: [
        'Directed mechanical fabrication, embedded system integration, and autonomous navigation testing.',
        'Coordinated cross-disciplinary execution across CAD, electronics, and perception stacks.',
      ],
      tags: ['Autonomous Vehicle', 'Team Lead', 'Embedded Systems', 'Navigation'],
      link: '#/work/iit-bombay-techfest',
      blog: {
        overview:
          'At IIT Bombay Techfest 2026 (Dec 16–18, 2026), I led Team Alpha — a 5-member cross-functional engineering squad — in the Urban Autonomous Mobility Challenge.',
        challenge:
          'Designing, fabricating, and validating a track-ready custom autonomous vehicle from scratch under strict competition timelines while aligning mechanical, electrical, and software milestones.',
        build: [
          'Directed end-to-end mechanical fabrication and chassis integration for stability and serviceability.',
          'Coordinated embedded system interfacing across sensors, actuators, and compute modules.',
          'Led on-track autonomous navigation testing, debugging edge cases iteratively between runs.',
        ],
        outcome:
          'Secured 2nd Place nationally at IIT Bombay Techfest 2026 against competitive collegiate teams from across India.',
      },
    },
    {
      id: 'bosch-fmc',
      index: '02',
      title: 'Bosch Future Mobility Challenge',
      organization: 'Global Pre-Finals · Romania',
      category: 'Global Competition',
      role: 'Localization, Sign Detection & Dashboard',
      period: 'May 2026',
      badge: 'Top 22 / 156',
      summary:
        'Selected in the top 22 out of 156 international teams globally; traveled to Romania to represent the team in the global pre-finals.',
      highlights: [
        'Built real-time vehicle localization, traffic sign detection, and the live monitoring dashboard on Raspberry Pi (C++, Python).',
        'Delivered end-to-end hardware-software integration for track-ready reliability.',
      ],
      tags: ['Localization', 'Sign Detection', 'Dashboard', 'Raspberry Pi'],
      link: '#/work/bosch-fmc',
      blog: {
        overview:
          'The Bosch Future Mobility Challenge brings together university teams worldwide to build autonomous driving algorithms for 1:10 scale vehicles navigating miniature smart-city environments.',
        challenge:
          'Delivering low-latency perception and reliable vehicle control simultaneously on constrained onboard hardware (Raspberry Pi) under varied lighting and dynamic track obstacles.',
        build: [
          'Engineered the onboard autonomous software stack using C++ and Python on Raspberry Pi.',
          'Implemented real-time lane detection, obstacle avoidance, and traffic sign recognition pipelines.',
          'Handled end-to-end hardware-software integration and pre-finals track calibration in Romania.',
        ],
        outcome:
          'Selected in the Top 22 teams out of 156 international entries globally and represented our team at the global pre-finals in Romania.',
      },
    },
    {
      id: 'osmania-research',
      index: '03',
      title: 'Wearable Sensor Fusion for Tremor Rehab',
      organization: 'Osmania University',
      category: 'Research Internship',
      role: 'Research Intern — Wearable Sensor Fusion',
      period: 'Jun – Jul 2026',
      summary:
        'Contributed to the proof-of-concept study: "Predictive Closed Loop TENS for Functional Tremor Rehabilitation Using Wearable Sensor Fusion."',
      highlights: [
        'Applied advanced control systems to develop practical physical rehabilitation solutions for tremors.',
      ],
      tags: ['Sensor Fusion', 'Control Systems', 'Closed-Loop TENS', 'Research'],
      link: '#/work/osmania-research',
      blog: {
        overview:
          'Completed a research internship at Osmania University (NAAC A+ Accredited; NIRF Top 30 University) focused on wearable biomedical robotics and real-time tremor suppression.',
        challenge:
          'Accurately detecting involuntary tremor motion in real time and translating noisy multi-sensor signals into responsive, safe closed-loop stimulation timing.',
        build: [
          'Contributed to the proof-of-concept study: "Predictive Closed Loop TENS for Functional Tremor Rehabilitation Using Wearable Sensor Fusion."',
          'Integrated wearable sensor fusion concepts with feedback control methodologies.',
          'Explored practical design constraints for comfort, latency, and human-centered rehabilitation.',
        ],
        outcome:
          'Established a functional research proof-of-concept demonstrating how applied control systems can drive real human impact in rehabilitation technology.',
      },
    },
    {
      id: 'solar-cleaning-robot',
      index: '04',
      title: 'Autonomous Solar Panel Cleaning Robot',
      organization: 'Mechanical & Embedded System',
      category: 'Robotics Project',
      role: 'Team Lead & Developer',
      period: 'Jan – Mar 2026',
      summary:
        'Designed a modular SolidWorks chassis with an adaptive hook mechanism and programmed an ESP32 for autonomous surface navigation.',
      highlights: [
        'Implemented slope stabilization and reliable surface traversal for angled solar arrays.',
      ],
      tags: ['SolidWorks', 'ESP32', '3D CAD', 'Autonomous Navigation'],
      link: '#/work/solar-cleaning-robot',
      blog: {
        overview:
          'Dust accumulation noticeably reduces solar panel efficiency. As Team Lead & Developer, I built a lightweight autonomous robot capable of cleaning tilted solar arrays without manual intervention.',
        challenge:
          'Maintaining traction, alignment, and safe edge retention across angled glass surfaces while keeping the mechanical structure modular and lightweight.',
        build: [
          'Modeled a modular 3D chassis in SolidWorks incorporating an adaptive hook retention mechanism.',
          'Programmed an ESP32 microcontroller for autonomous surface navigation and slope stabilization.',
          'Fabricated and field-tested roller cleaning hardware against outdoor solar array conditions.',
        ],
        outcome:
          'Delivered a working autonomous prototype capable of traversing inclined panels with stable mechanical guidance.',
      },
    },
    {
      id: 'ai-waste-segregation',
      index: '05',
      title: 'Real-Time AI Waste Segregation Line',
      organization: 'IoT & Robotics Project',
      category: 'Computer Vision & Automation',
      role: 'Integration Specialist & Developer',
      period: 'Dec 2025 – Jan 2026',
      summary:
        'Engineered an automated sorting assembly line powered by a cloud-deployed TensorFlow computer vision model for real-time object detection and actuation.',
      highlights: [
        'Connected cloud inference pipelines directly to physical sorting actuators.',
      ],
      tags: ['TensorFlow', 'Google Cloud', 'IoT', 'Automation'],
      link: '#/work/ai-waste-segregation',
      blog: {
        overview:
          'An end-to-end IoT and robotics automation project connecting cloud-hosted computer vision inference directly to physical sorting hardware on a miniature assembly line.',
        challenge:
          'Synchronizing real-time cloud inference latency with conveyor timing so sorting actuators trigger accurately for each passing object.',
        build: [
          'Integrated a cloud-deployed TensorFlow object detection model with local embedded hardware.',
          'Engineered automated conveyor sensing and actuator triggering for multi-category sorting.',
          'Validated end-to-end pipeline reliability from camera capture through physical actuation.',
        ],
        outcome:
          'Demonstrated real-time AI-assisted automated waste segregation across a synchronized hardware assembly line.',
      },
    },
  ] satisfies ProjectItem[],

  prototypes: [
    {
      title: '4-Legged Spider Robot (RL Locomotion)',
      status: 'Ongoing',
      description:
        'Actively developing a quadruped robot targeting Reinforcement Learning locomotion; mechanical assembly and servo horn fitment complete.',
      tags: ['Robotics', 'RL', 'Mechanical Assembly'],
    },
    {
      title: 'IoT Upper-Arm Safety Wearable',
      status: 'Prototype',
      description:
        'Upper-arm hazard detection prototype (worn between shoulder and elbow; not a commercial product) integrating gas, pressure, pulse, and IMU sensors with a live status display.',
      tags: ['Upper-Arm Wearable', 'Sensor Fusion', 'IMU'],
    },
    {
      title: 'Hardware & Automation Suite',
      status: 'Completed',
      description:
        'Built an IoT Water Flow Control System with mobile telemetry, a Mini Home Automation System (VC-02 module), and an omnidirectional Mecanum Wheel Car.',
      tags: ['Telemetry', 'VC-02', 'Mecanum'],
    },
  ] satisfies PrototypeItem[],

  capabilities: [
    {
      index: '01',
      title: 'Programming & Robotics',
      description:
        'Developing real-time perception, control, and simulation pipelines across embedded platforms and ROS ecosystems.',
      tools: [
        'Python',
        'C++',
        'ROS 1 & ROS 2',
        'Gazebo',
        'Raspberry Pi',
        'URDF',
        'Microcontrollers',
        'IoT',
      ],
    },
    {
      index: '02',
      title: 'Engineering & CAD Design',
      description:
        'Translating functional concepts into modular mechanical assemblies, prototypes, and manufacturable hardware.',
      tools: [
        'SolidWorks (3D CAD)',
        'Fusion 360',
        'Industrial Designing',
        'Mechanical Prototyping',
      ],
    },
    {
      index: '03',
      title: 'Software, Cloud & Leadership',
      description:
        'Connecting physical systems to cloud workflows, web interfaces, and disciplined cross-functional team execution.',
      tools: [
        'Google Cloud Console',
        'Web Applications',
        'n8n Automations',
        'Graphic Design',
        'Systems Thinking',
        'Team Leadership',
      ],
    },
  ] satisfies CapabilityItem[],

  leadership: [
    {
      organization: "MI QUINIX'27 (Mechatronics Department Club)",
      role: 'Technical Team Member',
      type: 'Student Club',
      period: 'Aug 2026 – Present',
      summary:
        'Contribute to technical initiatives and collaborative engineering projects within the department.',
    },
    {
      organization: 'IEEE Robotics and Automation Society (RAS)',
      role: 'Designer',
      type: 'Student Branch Chapter, KPRIET',
      period: 'Feb 2026 – Present',
      summary:
        'Conceptualize and design visual assets, promotional materials, and technical event branding for workshops and competitions.',
    },
  ] satisfies LeadershipItem[],

  contact: {
    eyebrow: 'Contact',
    headline: 'Always happy to',
    headlineAccent: 'connect',
    subcopy:
      "I'm still learning every day and love talking with engineers, researchers, and teams working on robotics or interesting ideas. Feel free to reach out for feedback, collaboration, or a quick chat.",
    /** Replace with your real Cal.com booking link */
    calUrl: 'https://cal.com/niranjan-jk/15min',
    socials: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/niranjanjk' },
      { label: 'GitHub', href: 'https://github.com/niranjanjk-dev' },
      { label: 'Call', href: 'tel:+916380177122' },
    ] satisfies SocialLink[],
  },
};
