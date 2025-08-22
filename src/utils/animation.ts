import type { Vec2 } from "@/types/common.types";
import { lerp } from "./math";

/**
 * Creates a new Vec2 instance
 */
export const vec2 = (x = 0, y = 0): Vec2 => ({ x, y });

/**
 * Lerps a Vec2 towards another Vec2
 */
export const lerpVec2 = (from: Vec2, to: Vec2, t: number): Vec2 => ({
  x: lerp(from.x, to.x, t),
  y: lerp(from.y, to.y, t),
});

/**
 * Generates a unique ID
 */
export const genId = (() => {
  let count = 0;
  return (): string => {
    return (count++).toString();
  };
})();
