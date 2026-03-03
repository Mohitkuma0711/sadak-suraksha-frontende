import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  Calendar,
  CheckCircle,
  FileText,
  Medal,
  Search,
  Shield,
  Star,
  Users,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { mockWitnesses } from "@/data/mockData";
import { useState } from "react";

const badgeConfig: Record<
  string,
  { label: string; color: string; bg: string; icon: React.ElementType }
> = {
  bronze: {
    label: "Bronze Saathi",
    color: "text-amber-700 dark:text-amber-500",
    bg: "bg-amber-100 dark:bg-amber-900/30",
    icon: Medal,
  },
  silver: {
    label: "Silver Rakshak",
    color: "text-slate-600 dark:text-slate-300",
    bg: "bg-slate-100 dark:bg-slate-800/50",
    icon: Shield,
  },
  gold: {
    label: "Gold Hero",
    color: "text-yellow-700 dark:text-yellow-400",
    bg: "bg-yellow-100 dark:bg-yellow-900/30",
    icon: Star,
  },
  platinum: {
    label: "Platinum Guardian",
    color: "text-purple-700 dark:text-purple-400",
    bg: "bg-purple-100 dark:bg-purple-900/30",
    icon: Award,
  },
};

export default function WitnessesPage() {
  const [search, setSearch] = useState("");
  const filtered = mockWitnesses.filter((w) =>
    w.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <Users className="h-8 w-8 text-purple-600" />
          <h1 className="text-3xl sm:text-4xl font-bold">Witness Records</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Every witness matters. Verified records help prevent hit-and-runs, support legal proceedings, and reward civic responsibility.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "Total Witnesses", value: mockWitnesses.length, icon: Users, color: "text-purple-600" },
          { label: "Total Reports", value: mockWitnesses.reduce((a, w) => a + w.reportsCount, 0), icon: FileText, color: "text-violet-600" },
          { label: "Verified Reports", value: mockWitnesses.reduce((a, w) => a + w.verifiedReports, 0), icon: CheckCircle, color: "text-green-600" },
          { label: "Total Points Earned", value: mockWitnesses.reduce((a, w) => a + w.rewardPoints, 0).toLocaleString(), icon: Star, color: "text-amber-600" },
        ].map((s) => (
          <Card key={s.label} className="glass-card">
            <CardContent className="p-4 flex items-center gap-3">
              <s.icon className={`h-8 w-8 ${s.color}`} />
              <div>
                <p className="text-xl font-bold">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search witnesses by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Witness Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((witness) => {
          const badge = badgeConfig[witness.badge];
          const BadgeIcon = badge.icon;
          return (
            <Card key={witness.id} className="glass-card card-hover">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg">{witness.name}</h3>
                    <p className="text-xs text-muted-foreground font-mono">
                      {witness.id}
                    </p>
                  </div>
                  <Badge className={`${badge.bg} ${badge.color} gap-1`}>
                    <BadgeIcon className="h-3 w-3" />
                    {badge.label}
                  </Badge>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold">{witness.reportsCount}</p>
                    <p className="text-[10px] text-muted-foreground">Reports</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold">{witness.verifiedReports}</p>
                    <p className="text-[10px] text-muted-foreground">Verified</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-lg font-bold text-amber-600">{witness.rewardPoints}</p>
                    <p className="text-[10px] text-muted-foreground">Points</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3 w-3" />
                  Joined{" "}
                  {new Date(witness.joinedDate).toLocaleDateString("en-IN", {
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
          <p>No witnesses found matching "{search}"</p>
        </div>
      )}
    </div>
  );
}
