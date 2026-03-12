import type { BayState } from "@/features/bays/types/bay.types";

export function calculateBayUpgradeCost(bay: BayState): number {
  return Math.floor(bay.upgradeCostBase * Math.pow(1.22, bay.level - 1));
}

export function canUpgradeBay(cash: number, bay: BayState): boolean {
  return cash >= calculateBayUpgradeCost(bay);
}

export function applyBayUpgrade(bay: BayState): BayState {
  return {
    ...bay,
    level: bay.level + 1,
    efficiency: Number((bay.efficiency + 0.05).toFixed(2)),
  };
}
