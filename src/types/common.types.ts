export interface Vec2 {
  x: number;
  y: number;
}

export interface Vec2Target {
  current: Vec2;
  target: Vec2;
}

export type RafCallback = (params: { id: string }) => void;

export interface RafCallbackEntry {
  callback: RafCallback;
  id: string;
}
