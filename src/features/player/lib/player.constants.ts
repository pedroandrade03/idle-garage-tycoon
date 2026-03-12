import type { PlayerState } from "../types/player.types";

const now = Date.now();

export const INITIAL_PLAYER_STATE: PlayerState = {
  resources: {
    cash: 500,
    parts: 20,
    techPoints: 0,
    reputation: 0,
    xp: 0,
  },
  progression: {
    level: 1,
  },
  stats: {
    passiveIncomeRate: 0,
  },
  meta: {
    createdAt: now,
    updatedAt: now,
    lastActiveAt: now,
  },
};