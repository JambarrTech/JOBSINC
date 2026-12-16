export const motion = {
  duration: {
    fast: 150,
    base: 200,
    medium: 300,
    slow: 500,
  },
  easing: {
    out: 'cubic-bezier(0.16, 1, 0.3, 1)',
    standard: 'cubic-bezier(0.2, 0, 0, 1)',
  },
  stagger: 50,
} as const;

export type MotionDuration = keyof typeof motion.duration;
