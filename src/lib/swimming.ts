export type Point = { x: number; y: number };
export type Swimmer = Point & {
  vx: number; vy: number; heading: number; speed: number; time: number;
  direction: 1 | -1; tilt: number; turnRemaining: number;
  approach: 1 | -1; goalX: number | null;
};
export const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
export const angleDelta = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export function createSwimmer(x: number, y: number): Swimmer {
  return { x, y, vx: 0, vy: 0, heading: Math.PI, speed: 0, time: 0, direction: -1, tilt: 0, turnRemaining: 0, approach: -1, goalX: null };
}

/** Velocity steering with water drag, arrival braking and a low-speed direction change.
 * Heading describes travel; body tilt is independently limited to 12 degrees.
 */
export function swim(fish: Swimmer, target: Point, dt: number, width: number, height: number, size: number, maxSpeed = 110) {
  dt = clamp(dt, 0, 0.04);
  fish.time += dt;
  const margin = size * 0.5 + 2;
  const goal = { x: clamp(target.x, margin, width - margin), y: clamp(target.y, margin, height - margin) };
  const dx = goal.x - fish.x;
  // Aim the mouth at the target, including when the target is almost directly above.
  const reach = size * 0.35;
  if (fish.goalX === null || Math.abs(goal.x - fish.goalX) > 40) {
    fish.approach = Math.abs(dx) > reach ? (dx > 0 ? 1 : -1) : fish.direction;
    // Choose the side with enough space for the body at the arena edge.
    if (goal.x - fish.approach * reach < margin) fish.approach = -1;
    if (goal.x - fish.approach * reach > width - margin) fish.approach = 1;
  }
  fish.goalX = goal.x;
  const centerX = clamp(goal.x - fish.approach * reach, margin, width - margin);
  const offsetX = centerX - fish.x;
  const desiredDirection = Math.abs(offsetX) > 10 ? (offsetX > 0 ? 1 : -1) : fish.approach;
  const reversing = desiredDirection !== fish.direction;
  let desiredX = 0, desiredY = 0;
  if (fish.turnRemaining > 0) {
    fish.turnRemaining = Math.max(0, fish.turnRemaining - dt);
  } else if (reversing) {
    // Brake the entire velocity before changing facing. No backward swimming.
    if (Math.hypot(fish.vx, fish.vy) < 5) {
      fish.vx = 0;
      fish.vy = 0;
      fish.direction = desiredDirection;
      fish.turnRemaining = 0.24;
    }
  } else {
    const offsetY = goal.y - fish.y;
    const distance = Math.hypot(offsetX, offsetY);
    const speed = Math.min(maxSpeed, distance * 1.8);
    // Horizontal velocity never points away from the face. Vertical approach remains free.
    desiredX = Math.max(0, offsetX * fish.direction) / Math.max(1, distance) * speed * fish.direction;
    desiredY = offsetY / Math.max(1, distance) * speed;
  }
  const response = 1 - Math.exp(-(reversing ? 5.5 : 3) * dt);
  let ax = (desiredX - fish.vx) * response;
  let ay = (desiredY - fish.vy) * response;
  const change = Math.hypot(ax, ay);
  const limit = (reversing ? 180 : 110) * dt;
  if (change > limit) { ax *= limit / change; ay *= limit / change; }
  fish.vx += ax;
  fish.vy += ay;
  const nextX = fish.x + fish.vx * dt, nextY = fish.y + fish.vy * dt;
  fish.x = clamp(nextX, margin, width - margin);
  fish.y = clamp(nextY, margin, height - margin);
  if (nextX !== fish.x) fish.vx = 0;
  if (nextY !== fish.y) fish.vy = 0;
  fish.speed = Math.hypot(fish.vx, fish.vy);
  if (fish.speed > 1) fish.heading = Math.atan2(fish.vy, fish.vx);
  const tilt = clamp(fish.vy / Math.max(45, Math.abs(fish.vx)) * 12, -12, 12) * fish.direction;
  fish.tilt += (tilt - fish.tilt) * (1 - Math.exp(-4 * dt));
  return fish;
}
export function fishPose(fish: Swimmer) {
  return { angle: fish.tilt, facing: -fish.direction, bob: Math.sin(fish.time * 1.7) * 1.2 };
}
export function mouth(fish: Swimmer, size: number): Point {
  const pose = fishPose(fish);
  const angle = pose.angle * Math.PI / 180;
  const reach = size * 0.35;
  return { x: fish.x + fish.direction * Math.cos(angle) * reach, y: fish.y + fish.direction * Math.sin(angle) * reach + pose.bob };
}

