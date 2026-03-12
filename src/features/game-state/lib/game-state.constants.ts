import { INITIAL_BAYS } from "@/features/bays/lib/bay.constants";
import { INITIAL_PLAYER_STATE } from "@/features/player/lib/player.constants";
import type { GameState } from "../types/game-state.types";

export const INITIAL_GAME_STATE: GameState = {
  player: INITIAL_PLAYER_STATE,
  bays: INITIAL_BAYS,
};
