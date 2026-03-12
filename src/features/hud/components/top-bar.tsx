"use client";

import { GameStore, useGameStore } from "@/stores/game-store";

export default function TopBar() {

  const game = useGameStore((state: GameStore) => state.game);

  const passiveIncomeRate = useGameStore(
    (state) => state.game.player.stats.passiveIncomeRate
  );

  return (
    <header className="pointer-events-auto flex h-16 w-full items-center justify-between rounded-3xl border border-white/10 bg-black/40 px-5 backdrop-blur-sm">
      <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
        Top Bar {game.player.resources.cash} (+{passiveIncomeRate}/s)
      </span>
    </header>
  );
}
