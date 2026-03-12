import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type PlayerLevelBadgeProps = {
  level: number;
  currentXp: number;
  nextLevelXp: number;
};

export default function PlayerLevelBadge({
  level,
  currentXp,
  nextLevelXp,
}: PlayerLevelBadgeProps) {
  const progress = nextLevelXp > 0 ? (currentXp / nextLevelXp) * 100 : 0;

  return (
    <Card>
      <CardContent className="flex">
        <Avatar>
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">Level {level}</span>
          <span className="text-sm font-medium">
            {currentXp} / {nextLevelXp} XP
          </span>
        </div>
        <Progress value={progress} />
      </CardContent>
    </Card>
  );
}