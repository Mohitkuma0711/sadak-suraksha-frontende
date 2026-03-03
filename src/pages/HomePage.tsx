import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  AlertTriangle,
  ArrowRight,
  Clock,
  Eye,
  Heart,
  MapPin,
  MessageSquare,
  Phone,
  Shield,
  Siren,
  Users,
  Zap,
} from "lucide-react";
import { mockDashboardStats } from "@/data/mockData";

export default function HomePage() {
  const stats = mockDashboardStats;

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-purple-600/5 via-transparent to-transparent" />

        <div className="relative section-container text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-8">
            <Siren className="h-4 w-4" />
            Every second counts. Report now.
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6">
            <span className="gradient-text">Sadak Suraksha</span>
            <br />
            <span className="text-foreground">Accident Witness Network</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10">
            Road accidents kill <span className="font-bold text-purple-600 dark:text-purple-400">170,000+ Indians yearly</span>.
            Most witnesses leave the scene. We&apos;re changing that.
            <br className="hidden sm:block" />
            Report instantly. Alert responders. Save lives.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link to="/report">
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white text-lg px-8 py-6 gap-2 emergency-pulse"
              >
                <AlertTriangle className="h-5 w-5" />
                Report an Accident
              </Button>
            </Link>
            <Link to="/dashboard">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 gap-2"
              >
                View Live Dashboard
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-5xl mx-auto">
            {[
              {
                label: "Reports Filed",
                value: stats.totalReports.toLocaleString(),
                icon: AlertTriangle,
                color: "text-purple-600",
              },
              {
                label: "Cases Resolved",
                value: stats.resolvedCases.toLocaleString(),
                icon: Shield,
                color: "text-green-600",
              },
              {
                label: "Active Witnesses",
                value: stats.activeWitnesses.toLocaleString(),
                icon: Users,
                color: "text-violet-600",
              },
              {
                label: "Avg Response",
                value: `${stats.avgResponseTime} min`,
                icon: Clock,
                color: "text-amber-600",
              },
              {
                label: "Lives Saved",
                value: stats.livesEstimatedSaved.toLocaleString(),
                icon: Heart,
                color: "text-pink-600",
              },
              {
                label: "Responders On Duty",
                value: stats.respondersOnDuty.toString(),
                icon: Siren,
                color: "text-orange-600",
              },
            ].map((stat) => (
              <Card key={stat.label} className="glass-card card-hover">
                <CardContent className="p-4 text-center">
                  <stat.icon className={`h-5 w-5 ${stat.color} mx-auto mb-2`} />
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-container">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">
          How It Works
        </h2>
        <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Three simple steps to save a life. You don&apos;t need to be a hero — just a witness.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              step: "01",
              icon: MessageSquare,
              title: "Report via WhatsApp or Web",
              desc: "Witness an accident? Send a quick report with location, photo, and injury severity — in under 30 seconds.",
              color: "from-purple-500 to-purple-600",
            },
            {
              step: "02",
              icon: Zap,
              title: "Auto-Alert Responders",
              desc: "Our system instantly alerts the nearest ambulances, doctors, and police. Help is dispatched within minutes.",
              color: "from-violet-500 to-violet-600",
            },
            {
              step: "03",
              icon: Eye,
              title: "Witness Record Created",
              desc: "A tamper-proof witness record is created, preventing hit-and-runs and aiding investigations. You earn reward points.",
              color: "from-green-500 to-green-600",
            },
          ].map((item) => (
            <Card key={item.step} className="glass-card card-hover relative overflow-hidden">
              <div
                className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`}
              />
              <CardContent className="p-6 pt-8">
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} text-white mb-4`}
                >
                  <item.icon className="h-6 w-6" />
                </div>
                <div className="text-5xl font-black text-muted-foreground/10 absolute top-4 right-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="section-container bg-muted/30">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
          Why Sadak Suraksha?
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              icon: MapPin,
              title: "Precise GPS Location",
              desc: "Automatic geolocation picks up the exact accident spot. Add a nearby landmark for better identification.",
            },
            {
              icon: Phone,
              title: "WhatsApp Integration",
              desc: "Report through WhatsApp — the app everyone already has. No downloads needed for witnesses.",
            },
            {
              icon: Siren,
              title: "Auto-Dispatch System",
              desc: "Nearest verified ambulances, on-call doctors, and traffic police are notified automatically.",
            },
            {
              icon: Eye,
              title: "Tamper-Proof Records",
              desc: "Every witness report generates an immutable record with timestamp and location for legal use.",
            },
            {
              icon: Shield,
              title: "Hit-and-Run Prevention",
              desc: "Multiple witness records make it nearly impossible for culprits to flee without consequences.",
            },
            {
              icon: Heart,
              title: "Rewards & Recognition",
              desc: "Earn points for verified reports. Redeem for FASTag cashback, fuel vouchers, and government recognition.",
            },
          ].map((feature) => (
            <Card key={feature.title} className="glass-card card-hover">
              <CardContent className="p-6">
                <feature.icon className="h-8 w-8 text-purple-600 dark:text-purple-400 mb-4" />
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="section-container text-center">
        <div className="max-w-3xl mx-auto p-8 sm:p-12 rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-grid opacity-10" />
          <div className="relative">
            <Siren className="h-12 w-12 mx-auto mb-6 opacity-90" />
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Be a Road Safety Hero
            </h2>
            <p className="text-purple-100 text-lg mb-8 max-w-xl mx-auto">
              Every report you file could save someone&apos;s life. Don&apos;t be a
              bystander — be a lifesaver. Join thousands of Indians making our
              roads safer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/report">
                <Button
                  size="lg"
                  className="bg-white text-purple-600 hover:bg-purple-50 text-lg px-8 py-6 gap-2"
                >
                  <AlertTriangle className="h-5 w-5" />
                  Report Now
                </Button>
              </Link>
              <Link to="/rewards">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-6 gap-2"
                >
                  View Rewards
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
