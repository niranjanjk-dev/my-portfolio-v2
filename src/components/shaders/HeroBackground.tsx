import { DarkVeil } from './DarkVeil';
import { SideRays } from './SideRays';

export type ShaderVariant = 'side-rays' | 'dark-veil';

interface HeroBackgroundProps {
  variant: ShaderVariant;
}

export function HeroBackground({ variant }: HeroBackgroundProps) {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden mask-fade-bottom">
      {variant === 'side-rays' ? (
        <SideRays
          color={[0.92, 0.92, 0.95]}
          side="right"
          intensity={0.75}
          speed={0.85}
        />
      ) : (
        <DarkVeil intensity={0.6} speed={0.9} />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black"
      />
    </div>
  );
}
