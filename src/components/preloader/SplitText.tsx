import { forwardRef } from 'react';

interface SplitTextProps {
  text: string;
  className?: string;
}

export const SplitText = forwardRef<Array<HTMLSpanElement | null>, SplitTextProps>(
  ({ text, className = '' }, ref) => {
    const chars = text.split('');

    return (
      <div
        aria-label={text}
        className={`flex select-none items-baseline ${className}`}
      >
        {chars.map((char, index) => (
          <span
            key={`${char}-${index}`}
            ref={(el) => {
              if (ref && typeof ref !== 'function' && ref.current) {
                ref.current[index] = el;
              }
            }}
            className="inline-block opacity-0 will-change-transform"
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>
    );
  }
);

SplitText.displayName = 'SplitText';
