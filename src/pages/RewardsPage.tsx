import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Award,
  CheckCircle,
  ChevronRight,
  Crown,
  Gift,
  Medal,
  Shield,
  Star,
  Trophy,
} from "lucide-react";
import { rewardTiers } from "@/data/mockData";

const tierIcons: Record<string, React.ElementType> = {
  bronze: Medal,
  silver: Shield,
  gold: Star,
  platinum: Crown,
};

const tierColors: Record<string, { gradient: string; badge: string; accent: string }> = {
  bronze: {
    gradient: "from-amber-600 to-amber-700",
    badge: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
    accent: "text-amber-600",
  },
  silver: {
    gradient: "from-slate-400 to-slate-600",
    badge: "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300",
    accent: "text-slate-500",
  },
  gold: {
    gradient: "from-yellow-500 to-amber-600",
    badge: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
    accent: "text-yellow-600",
  },
  platinum: {
    gradient: "from-purple-500 to-indigo-600",
    badge: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
    accent: "text-purple-600",
  },
};

export default function RewardsPage() {
  // Simulated user context
  const userPoints = 1500;
  const userBadge = "silver";
  const nextTier = rewardTiers.find((t) => t.minPoints > userPoints);
  const currentTier = rewardTiers.find((t) => t.badge === userBadge)!;
  const progressToNext = nextTier
    ? ((userPoints - currentTier.minPoints) / (nextTier.minPoints - currentTier.minPoints)) * 100
    : 100;

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <Gift className="h-8 w-8 text-amber-600" />
          <h1 className="text-3xl sm:text-4xl font-bold">Rewards & Recognition</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Your courage to report saves lives. We believe every witness deserves recognition and rewards for their civic duty.
        </p>
      </div>

      {/* User Progress Card */}
      <Card className="glass-card mb-10 overflow-hidden">
        <div className={`h-2 bg-gradient-to-r ${tierColors[userBadge].gradient}`} />
        <CardContent className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${tierColors[userBadge].gradient} flex items-center justify-center`}
              >
                <Trophy className="h-8 w-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">Your Progress</h2>
                <Badge className={tierColors[userBadge].badge}>
                  {currentTier.name}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-amber-600">{userPoints.toLocaleString()}</p>
              <p className="text-sm text-muted-foreground">Reward Points</p>
            </div>
          </div>

          {nextTier && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Progress to <span className="font-semibold text-foreground">{nextTier.name}</span>
                </span>
                <span className="font-semibold">
                  {userPoints} / {nextTier.minPoints} pts
                </span>
              </div>
              <Progress value={progressToNext} className="h-3" />
              <p className="text-xs text-muted-foreground">
                {nextTier.minPoints - userPoints} more points to unlock{" "}
                <span className="font-semibold">{nextTier.name}</span>
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* How to Earn */}
      <div className="mb-10">
        <h2 className="text-2xl font-bold mb-6">How to Earn Points</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              action: "File an accident report",
              points: "+100",
              icon: Award,
              desc: "Submit a new accident report with details",
            },
            {
              action: "Report gets verified",
              points: "+50",
              icon: CheckCircle,
              desc: "When responders verify your report accuracy",
            },
            {
              action: "Add photo evidence",
              points: "+25",
              icon: Star,
              desc: "Include photos of the accident scene",
            },
            {
              action: "Stay until help arrives",
              points: "+75",
              icon: Shield,
              desc: "Confirmed presence at scene when help arrives",
            },
          ].map((item) => (
            <Card key={item.action} className="glass-card card-hover">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <item.icon className="h-6 w-6 text-amber-600" />
                  <span className="text-lg font-bold text-green-600">
                    {item.points}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">{item.action}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Reward Tiers */}
      <h2 className="text-2xl font-bold mb-6">Reward Tiers</h2>
      <div className="grid sm:grid-cols-2 gap-6">
        {rewardTiers.map((tier) => {
          const Icon = tierIcons[tier.badge];
          const colors = tierColors[tier.badge];
          const isCurrentTier = tier.badge === userBadge;

          return (
            <Card
              key={tier.name}
              className={`glass-card card-hover relative overflow-hidden ${
                isCurrentTier ? "ring-2 ring-amber-400 dark:ring-amber-600" : ""
              }`}
            >
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${colors.gradient}`} />
              {isCurrentTier && (
                <div className="absolute top-3 right-3">
                  <Badge className="bg-amber-500 text-white">Current</Badge>
                </div>
              )}
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors.gradient} flex items-center justify-center`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{tier.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {tier.maxPoints === Infinity
                        ? `${tier.minPoints.toLocaleString()}+ points`
                        : `${tier.minPoints.toLocaleString()} — ${tier.maxPoints.toLocaleString()} points`}
                    </p>
                  </div>
                </div>

                <ul className="space-y-2">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <ChevronRight className={`h-4 w-4 shrink-0 mt-0.5 ${colors.accent}`} />
                      {perk}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
