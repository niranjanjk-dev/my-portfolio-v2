export interface CertificationItem {
  /** Unique key */
  id: string;
  /** Display index, e.g. "01" */
  index: string;
  /** Certificate title */
  title: string;
  /** Short description / scope shown on the right column */
  description: string;
  /** Keyword matched against filenames in `src/assets/certifications/` */
  imageKeyword: string;
  /** Optional issuer or year */
  issuer?: string;
  /** Optional verification URL */
  credentialUrl?: string;
}

/**
 * Add new certificates right here — the count `(N)` updates automatically!
 * Drop the matching image in `src/assets/certifications/` containing `imageKeyword`.
 */
export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'ros2-foundations',
    index: '01',
    title: 'ROS 2 Foundations',
    description:
      'Architecture, Programming & Core Concepts — building modular robotic nodes, topics, services, and simulation pipelines.',
    imageKeyword: 'ros-2',
  },
  {
    id: 'google-cloud-compute',
    index: '02',
    title: 'Google Cloud Compute Foundations',
    description:
      'Core cloud compute infrastructure, virtual machines, deployment workflows, and scalable backend services.',
    imageKeyword: 'google-cloud',
  },
  {
    id: 'essentials-automation',
    index: '03',
    title: 'Certified Essentials Automation Professional',
    description:
      'Foundational certification covering enterprise workflow design, automation reliability, and process optimization.',
    imageKeyword: 'essentials-automation',
  },
  {
    id: 'automation-developer-start',
    index: '04',
    title: 'Automation Developer Start',
    description:
      'Hands-on automation development fundamentals across triggers, integrations, and structured task execution.',
    imageKeyword: 'automation-developer',
  },
  {
    id: 'fusion-360-bundle',
    index: '05',
    title: 'Autodesk Fusion 360 Skills Bundle',
    description:
      'Sketching and Part Modeling; Drawing; Rendering; Learn Fusion for CAD in 90 minutes.',
    imageKeyword: 'fusion-360',
  },
  {
    id: 'robotic-os-cert',
    index: '06',
    title: 'Robotic OS Certification',
    description:
      'Robot Operating System core concepts applied to hardware interfacing, autonomy, and multi-node systems.',
    imageKeyword: 'robotic-os',
  },
];
