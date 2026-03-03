import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
  BarChart3,
  CheckCircle,
  Clock,
  Heart,
  MapPin,
  Siren,
  TrendingUp,
  Users,
} from "lucide-react";
import { mockDashboardStats, mockReports } from "@/data/mockData";
import SeverityBadge from "@/components/sadak/SeverityBadge";
import StatusBadge from "@/components/sadak/StatusBadge";

export default function DashboardPage() {
  const stats = mockDashboardStats;
  const activeReports = mockReports.filter((r) => r.status !== "resolved");
  const recentReports = mockReports.slice(0, 6);

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <BarChart3 className="h-8 w-8 text-purple-600" />
          <h1 className="text-3xl sm:text-4xl font-bold">Live Dashboard</h1>
          <span className="status-pill bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 ml-2">
            <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            Live
          </span>
        </div>
        <p className="text-muted-foreground">
          Real-time overview of accident reports, response times, and network activity across India.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {[
          {
            label: "Total Reports",
            value: stats.totalReports.toLocaleString(),
            icon: AlertTriangle,
            color: "text-purple-600",
            bg: "bg-purple-50 dark:bg-purple-900/20",
            trend: "+23 today",
          },
          {
            label: "Resolved",
            value: stats.resolvedCases.toLocaleString(),
            icon: CheckCircle,
            color: "text-green-600",
            bg: "bg-green-50 dark:bg-green-900/20",
            trend: "87% rate",
          },
          {
            label: "Active Witnesses",
            value: stats.activeWitnesses.toLocaleString(),
            icon: Users,
            color: "text-violet-600",
            bg: "bg-violet-50 dark:bg-violet-900/20",
            trend: "+12 new",
          },
          {
            label: "Avg Response",
            value: `${stats.avgResponseTime}m`,
            icon: Clock,
            color: "text-amber-600",
            bg: "bg-amber-50 dark:bg-amber-900/20",
            trend: "-2m vs last week",
          },
          {
            label: "Lives Saved",
            value: stats.livesEstimatedSaved.toLocaleString(),
            icon: Heart,
            color: "text-pink-600",
            bg: "bg-pink-50 dark:bg-pink-900/20",
            trend: "+8 this week",
          },
          {
            label: "On Duty",
            value: stats.respondersOnDuty.toString(),
            icon: Siren,
            color: "text-orange-600",
            bg: "bg-orange-50 dark:bg-orange-900/20",
            trend: "Available now",
          },
        ].map((s) => (
          <Card key={s.label} className="glass-card card-hover">
            <CardContent className="p-4">
              <div className={`w-10 h-10 rounded-lg ${s.bg} flex items-center justify-center mb-3`}>
                <s.icon className={`h-5 w-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3" />
                {s.trend}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Active Emergencies */}
        <div className="lg:col-span-2">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Siren className="h-5 w-5 text-purple-600" />
                Active Emergencies
                <Badge variant="destructive" className="ml-auto">
                  {activeReports.length} Active
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeReports.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">
                  No active emergencies. All clear!
                </p>
              ) : (
                activeReports.map((report) => (
                  <div
                    key={report.id}
                    className="p-4 rounded-lg border border-border bg-background/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-bold text-muted-foreground">
                          {report.id}
                        </span>
                        <SeverityBadge severity={report.severity} />
                        <StatusBadge status={report.status} />
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(report.timestamp).toLocaleTimeString("en-IN", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-sm mb-2 line-clamp-2">{report.description}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {report.location.address}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="h-3 w-3" />
                        {report.injuredCount} injured
                      </span>
                      <span className="flex items-center gap-1">
                        <Siren className="h-3 w-3" />
                        {report.respondersAssigned.length} responders
                      </span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports Feed */}
        <div>
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Clock className="h-5 w-5 text-violet-600" />
                Recent Reports
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div
                    className={`w-2 h-2 rounded-full mt-2 shrink-0 ${
                      report.severity === "critical"
                        ? "bg-red-500"
                        : report.severity === "severe"
                        ? "bg-orange-500"
                        : report.severity === "moderate"
                        ? "bg-yellow-500"
                        : "bg-green-500"
                    }`}
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate">
                      {report.location.address}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {report.reporterName} &middot;{" "}
                      {new Date(report.timestamp).toLocaleString("en-IN", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </p>
                  </div>
                  <SeverityBadge severity={report.severity} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
