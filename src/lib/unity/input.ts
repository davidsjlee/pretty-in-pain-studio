import { clampMoveDirection } from "./stick";

let direction = 0;
let sender: ((direction: number) => void) | null = null;

export function currentMoveDirection() {
  return direction;
}

export function setMoveDirection(next: number) {
  direction = clampMoveDirection(next);
  sender?.(direction);
}

export function attachMoveDirection(send: (direction: number) => void) {
  sender = send;
  if (direction !== 0) send(direction);
  return () => {
    if (sender === send) sender = null;
  };
}
