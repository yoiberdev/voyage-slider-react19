/**
 * Wraps a number within a range - fixed to handle negative numbers correctly
 */
export const wrap = (n: number, max: number): number => {
  return ((n % max) + max) % max;
};

/**
 * Linear interpolation between two values
 */
export const lerp = (a: number, b: number, t: number): number => {
  return a + (b - a) * t;
};

/**
 * Clamps a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};