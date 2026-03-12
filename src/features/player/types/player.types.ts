export type ResourceType =
  | "cash"
  | "parts"
  | "techPoints"
  | "reputation"
  | "xp";

export type PlayerResources = Record<ResourceType, number>;

export type PlayerProgression = {
  level: number;
};

export type PlayerStats = {
  passiveIncomeRate: number;
};

export type PlayerMeta = {
  createdAt: number;
  updatedAt: number;
  lastActiveAt: number;
};

export type PlayerState = {
  resources: PlayerResources;
  progression: PlayerProgression;
  stats: PlayerStats;
  meta: PlayerMeta;
};