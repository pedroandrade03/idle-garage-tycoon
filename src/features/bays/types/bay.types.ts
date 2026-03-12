export type BayType =
  | "engine-upgrade"
  | "paint-work"
  | "performance-tuning";

export type BayPosition = {
  x: number;
  y: number;
};

export type BayState = {
  id: string;
  type: BayType;
  name: string;
  level: number;
  baseIncome: number;
  speed: number;
  quality: number;
  efficiency: number;
  upgradeCostBase: number;
  isUnlocked: boolean;
  position: BayPosition;
};
