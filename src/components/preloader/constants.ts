export const PRELOADER_CONFIG = {
  /** 3 letters split cleanly: first -> left, middle -> center, last -> right */
  text: 'NJK',
  targetId: 'main-content',
  durations: {
    slideIn: 0.8,
    stagger: 0.04,
    breathe: 0.5,
    split: 2.5,
    bgFade: 0.8,
    contentFade: 1.25,
    revealDelay: 3.0,
    reveal: 2.5,
    exitFade: 0.5,
  },
  easing: {
    slideIn: 'power3.out',
    breathe: 'sine.inOut',
    split: 'expo.inOut',
    fade: 'power2.inOut',
    contentFade: 'power2.out',
    reveal: 'power4.out',
  },
} as const;
