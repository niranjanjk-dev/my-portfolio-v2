import type { ProjectDefinition } from './types';

const project: ProjectDefinition = {
  id: 'ai-waste-segregation',
  index: '05',
  featured: true,
  title: 'Real-Time AI Waste Segregation Line',
  subtitle: 'Cloud TensorFlow computer vision integrated directly with physical sorting actuators.',
  organization: 'IoT & Robotics Project',
  category: 'Computer Vision & Automation',
  role: 'Integration Specialist & Developer',
  period: 'Dec 2025 – Jan 2026',
  summary:
    'Engineered an automated sorting assembly line powered by a cloud-deployed TensorFlow computer vision model for real-time object detection and actuation.',
  tags: ['TensorFlow', 'Google Cloud', 'IoT', 'Automation'],
  imageKeyword: 'ai-waste',
  heroFallbackKeyword: 'autonomous-vehicle',
  videoUrl: null,
  videoLabel: null,
  comingSoon: false,
  comingSoonNote: null,
  blog: {
    sections: [
      {
        heading: 'Overview',
        paragraphs: [
          'An end-to-end IoT and robotics automation project connecting cloud-hosted computer vision inference directly to physical sorting hardware on a miniature assembly line.',
        ],
      },
      {
        heading: 'The Challenge',
        paragraphs: [
          'Synchronizing real-time cloud inference latency with conveyor timing so sorting actuators trigger accurately for each passing object.',
        ],
      },
      {
        heading: 'Engineering & Execution',
        bullets: [
          'Integrated a cloud-deployed TensorFlow object detection model with local embedded hardware.',
          'Engineered automated conveyor sensing and actuator triggering for multi-category sorting.',
          'Validated end-to-end pipeline reliability from camera capture through physical actuation.',
        ],
      },
      {
        heading: 'Outcome',
        highlight: true,
        paragraphs: [
          'Demonstrated real-time AI-assisted automated waste segregation across a synchronized hardware assembly line.',
        ],
      },
    ],
  },
};

export default project;
