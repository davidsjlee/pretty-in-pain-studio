export const STICK_MAX_ANGLE = 30;

export const STICK_VIEWBOX = {
  width: 80,
  height: 120,
  pivotX: 40,
  pivotY: 103,
} as const;

export function clampMoveDirection(value: number) {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(-1, value));
}

export function directionFromAngle(angle: number) {
  if (angle <= -STICK_MAX_ANGLE) return -1;
  if (angle >= STICK_MAX_ANGLE) return 1;
  if (angle === 0) return 0;
  return clampMoveDirection(angle / STICK_MAX_ANGLE);
}

export function stickPivot(rect: {
  left: number;
  top: number;
  width: number;
  height: number;
}) {
  const scale = Math.min(
    rect.width / STICK_VIEWBOX.width,
    rect.height / STICK_VIEWBOX.height,
  );
  const offsetX = (rect.width - STICK_VIEWBOX.width * scale) / 2;
  const offsetY = (rect.height - STICK_VIEWBOX.height * scale) / 2;
  return {
    x: rect.left + offsetX + STICK_VIEWBOX.pivotX * scale,
    y: rect.top + offsetY + STICK_VIEWBOX.pivotY * scale,
  };
}

export function poseFromPointer(
  pivotX: number,
  pivotY: number,
  clientX: number,
  clientY: number,
) {
  const degrees =
    (Math.atan2(clientX - pivotX, -(clientY - pivotY)) * 180) / Math.PI;
  const angle = Math.min(STICK_MAX_ANGLE, Math.max(-STICK_MAX_ANGLE, degrees));
  return { angle, direction: directionFromAngle(angle) };
}
