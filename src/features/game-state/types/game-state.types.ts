import type { BayState } from "@/features/bays/types/bay.types";
import type { PlayerState } from "@/features/player/types/player.types";

export type GameState = {
  player: PlayerState;
  bays: BayState[];
};
