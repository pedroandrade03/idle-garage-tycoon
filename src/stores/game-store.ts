import { create } from "zustand";

import { INITIAL_GAME_STATE } from "@/features/game-state/lib/game-state.constants";
import type { GameState } from "@/features/game-state/types/game-state.types";
import { calculateTotalIncome } from "@/features/economy/lib/income-calculator";
import {
  applyBayUpgrade,
  canUpgradeBay,
  calculateBayUpgradeCost,
} from "@/features/economy/lib/upgrade-calculator";

export type GameStore = {
  game: GameState;
  isRunning: boolean;
  lastTickAt: number | null;

  setGameState: (next: GameState) => void;
  resetGame: () => void;

  recalculatePassiveIncome: () => void;
  addCash: (amount: number) => void;
  tick: (deltaMs: number) => void;
  upgradeBay: (bayId: string) => boolean;

  setRunning: (isRunning: boolean) => void;
};

export const useGameStore = create<GameStore>((set, get) => ({
  game: INITIAL_GAME_STATE,
  isRunning: false,
  lastTickAt: null,

  setGameState: (next) => {
    set({ game: next });
  },

  resetGame: () => {
    set({
      game: INITIAL_GAME_STATE,
      isRunning: false,
      lastTickAt: null,
    });
  },

  recalculatePassiveIncome: () => {
    const { game } = get();
    const totalIncome = calculateTotalIncome(game.bays);

    set({
      game: {
        ...game,
        player: {
          ...game.player,
          stats: {
            ...game.player.stats,
            passiveIncomeRate: totalIncome,
          },
          meta: {
            ...game.player.meta,
            updatedAt: Date.now(),
          },
        },
      },
    });
  },

  addCash: (amount) => {
    const { game } = get();

    set({
      game: {
        ...game,
        player: {
          ...game.player,
          resources: {
            ...game.player.resources,
            cash: game.player.resources.cash + amount,
          },
          meta: {
            ...game.player.meta,
            updatedAt: Date.now(),
          },
        },
      },
    });
  },

  tick: (deltaMs) => {
    const { game } = get();
    const incomePerSecond = game.player.stats.passiveIncomeRate;
    const earned = incomePerSecond * (deltaMs / 1000);

    if (earned <= 0) return;

    set({
      game: {
        ...game,
        player: {
          ...game.player,
          resources: {
            ...game.player.resources,
            cash: game.player.resources.cash + earned,
          },
          meta: {
            ...game.player.meta,
            updatedAt: Date.now(),
            lastActiveAt: Date.now(),
          },
        },
      },
      lastTickAt: Date.now(),
    });
  },

  upgradeBay: (bayId) => {
    const { game } = get();
    const targetBay = game.bays.find((bay) => bay.id === bayId);

    if (!targetBay) return false;

    const playerCash = game.player.resources.cash;

    if (!canUpgradeBay(playerCash, targetBay)) {
      return false;
    }

    const upgradeCost = calculateBayUpgradeCost(targetBay);
    const upgradedBay = applyBayUpgrade(targetBay);

    const nextBays = game.bays.map((bay) =>
      bay.id === bayId ? upgradedBay : bay
    );

    const nextPassiveIncome = calculateTotalIncome(nextBays);

    set({
      game: {
        ...game,
        bays: nextBays,
        player: {
          ...game.player,
          resources: {
            ...game.player.resources,
            cash: game.player.resources.cash - upgradeCost,
          },
          stats: {
            ...game.player.stats,
            passiveIncomeRate: nextPassiveIncome,
          },
          meta: {
            ...game.player.meta,
            updatedAt: Date.now(),
          },
        },
      },
    });

    return true;
  },

  setRunning: (isRunning) => {
    set({ isRunning });
  },
}));