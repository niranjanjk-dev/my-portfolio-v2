import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

interface SkillNode {
  id: string;
  category: string;
  skills: string[];
  style: { left: string; top: string; width: string };
}

/** 2 clean levels of 3 pure technical skill blocks each (from public/cv.pdf) */
const SKILL_NODES: SkillNode[] = [
  // Level 1 (3 blocks)
  {
    id: 'languages',
    category: 'Programming',
    skills: ['Python', 'C++'],
    style: { left: '3%', top: '6%', width: '24%' },
  },
  {
    id: 'robotics',
    category: 'Robotics Stack',
    skills: ['ROS 1 & ROS 2', 'Gazebo', 'URDF', 'Raspberry Pi'],
    style: { left: '36%', top: '14%', width: '27%' },
  },
  {
    id: 'cad',
    category: 'CAD & Prototyping',
    skills: ['SolidWorks (3D CAD)', 'Fusion 360', 'Mechanical Prototyping'],
    style: { left: '71%', top: '5%', width: '26%' },
  },
  // Level 2 (3 blocks)
  {
    id: 'embedded',
    category: 'Embedded & IoT',
    skills: ['Sensor Fusion', 'Microcontroller Interfacing', 'IoT Telemetry'],
    style: { left: '6%', top: '58%', width: '26%' },
  },
  {
    id: 'ai-cloud',
    category: 'AI & Cloud',
    skills: ['TensorFlow', 'Computer Vision', 'Google Cloud Console'],
    style: { left: '40%', top: '62%', width: '26%' },
  },
  {
    id: 'systems',
    category: 'Systems & Tools',
    skills: ['n8n Automations', 'Web Applications', 'Systems Thinking'],
    style: { left: '73%', top: '56%', width: '24%' },
  },
];

/**
 * Pure straight 90° orthogonal schematic traces.
 * Coordinate space: viewBox="0 0 1200 540"
 */
const TRACES = [
  // Programming -> Robotics Stack
  'M 324 84 L 378 84 L 378 148 L 432 148',
  // Robotics Stack -> CAD & Prototyping
  'M 756 132 L 804 132 L 804 82 L 852 82',
  // Programming -> Embedded & IoT
  'M 180 154 L 180 313',
  // Robotics Stack -> AI & Cloud
  'M 594 260 L 594 335',
  // CAD & Prototyping -> Systems & Tools
  'M 1014 195 L 1014 302',
  // Embedded & IoT -> AI & Cloud
  'M 384 398 L 480 398',
  // AI & Cloud -> Systems & Tools
  'M 792 392 L 876 392',
];

function NodeCard({ node }: { node: SkillNode }) {
  return (
    <article
      data-map-node
      className="rounded-[14px] border border-white/14 bg-black p-[clamp(0.95rem,3.8vw,1.25rem)] transition-colors duration-300 hover:border-white/35"
    >
      <p className="font-sans text-[10px] font-medium tracking-[0.16em] text-white/40 uppercase">
        {node.category}
      </p>

      <div className="my-2.5 h-px w-full bg-white/12 sm:my-3" />

      <ul className="space-y-1">
        {node.skills.map((skill) => (
          <li
            key={skill}
            className="font-display text-[clamp(0.92rem,3.8vw,1.0625rem)] leading-[1.3] font-medium tracking-[-0.015em] text-white"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function TechMap() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-map-node]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '[data-map-board]',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('[data-map-trace]', {
        opacity: 0,
        duration: 1.0,
        stagger: 0.05,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '[data-map-board]',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/15 bg-black py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1320px] px-4 sm:px-8">
        <div className="mb-10 sm:mb-16">
          <h2 className="select-none font-['Inter_Tight',sans-serif] text-[clamp(2.15rem,10.8vw,10.5rem)] leading-[0.9] font-bold tracking-[-0.055em] text-white">
            Technical Skills
          </h2>
        </div>

        {/* Desktop: 2 clean levels x 3 blocks with solid glowing straight beams */}
        <div
          data-map-board
          className="relative hidden h-[540px] w-full lg:block"
        >
          <svg
            viewBox="0 0 1200 540"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {TRACES.map((d, i) => (
              <path
                key={`base-${i}`}
                data-map-trace
                d={d}
                fill="none"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="1"
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
              />
            ))}

            {TRACES.map((d, i) => (
              <path
                key={`beam-${i}`}
                data-map-trace
                d={d}
                pathLength="100"
                fill="none"
                stroke="rgba(255,255,255,0.9)"
                strokeWidth="1.5"
                strokeDasharray="24 160"
                strokeLinejoin="miter"
                vectorEffect="non-scaling-stroke"
                className="animate-tech-beam"
                style={{ animationDelay: `${i * -0.45}s` }}
              />
            ))}
          </svg>

          {SKILL_NODES.map((node) => (
            <div
              key={node.id}
              className="absolute z-10"
              style={{
                left: node.style.left,
                top: node.style.top,
                width: node.style.width,
              }}
            >
              <NodeCard node={node} />
            </div>
          ))}
        </div>

        {/* Mobile / Tablet: Clean vertical circuit chain */}
        <div className="lg:hidden">
          {SKILL_NODES.map((node, idx) => (
            <div key={node.id}>
              <NodeCard node={node} />
              {idx < SKILL_NODES.length - 1 && (
                <div
                  className="mx-auto flex h-8 w-px flex-col items-center justify-center bg-white/20"
                  aria-hidden="true"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
