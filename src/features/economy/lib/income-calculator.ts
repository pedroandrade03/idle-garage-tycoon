import type { BayState } from "@/features/bays/types/bay.types";

export function calculateBayIncome(bay: BayState): number {
  const levelMultiplier = 1 + (bay.level - 1) * 0.18;
  const efficiencyMultiplier = bay.efficiency;
  const qualityMultiplier = 1 + (bay.quality - 1) * 0.05;
  const speedMultiplier = 1 + (bay.speed - 1) * 0.04;

  return (
    bay.baseIncome *
    levelMultiplier *
    efficiencyMultiplier *
    qualityMultiplier *
    speedMultiplier
  );
}

export function calculateTotalIncome(bays: BayState[]): number {
  return bays
    .filter((bay) => bay.isUnlocked)
    .reduce((total, bay) => total + calculateBayIncome(bay), 0);
}
