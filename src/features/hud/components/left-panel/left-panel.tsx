import PlayerLevelBadge from "./player-level-badge";

export default function LeftPanel() {
  return (
    <aside className="pointer-events-auto flex h-full w-72">
      <PlayerLevelBadge level={10} currentXp={20} nextLevelXp={30} />
      <span className="text-xs uppercase tracking-[0.3em] text-zinc-400">
        Left Panel
      </span>
      <div></div>
    </aside>
  );
}
