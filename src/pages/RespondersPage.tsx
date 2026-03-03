import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Ambulance,
  CheckCircle,
  Clock,
  Flame,
  Phone,
  Shield,
  Siren,
  Star,
  Stethoscope,
  XCircle,
} from "lucide-react";
import { mockResponders } from "@/data/mockData";
import type { ResponderType } from "@/types/accident";

const responderConfig: Record<
  ResponderType,
  { icon: React.ElementType; color: string; bg: string; label: string }
> = {
  ambulance: {
    icon: Ambulance,
    color: "text-purple-600",
    bg: "bg-purple-100 dark:bg-purple-900/30",
    label: "Ambulance",
  },
  doctor: {
    icon: Stethoscope,
    color: "text-violet-600",
    bg: "bg-violet-100 dark:bg-violet-900/30",
    label: "Doctor",
  },
  police: {
    icon: Shield,
    color: "text-indigo-600",
    bg: "bg-indigo-100 dark:bg-indigo-900/30",
    label: "Police",
  },
  fire: {
    icon: Flame,
    color: "text-orange-600",
    bg: "bg-orange-100 dark:bg-orange-900/30",
    label: "Fire & Rescue",
  },
};

export default function RespondersPage() {
  const available = mockResponders.filter((r) => r.available);
  const unavailable = mockResponders.filter((r) => !r.available);

  return (
    <div className="section-container">
      {/* Header */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-2">
          <Siren className="h-8 w-8 text-orange-600" />
          <h1 className="text-3xl sm:text-4xl font-bold">
            Emergency Responders
          </h1>
        </div>
        <p className="text-muted-foreground max-w-2xl">
          Our network of verified ambulances, doctors, police, and fire services
          ensures help reaches accident victims within minutes.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Total Responders", value: mockResponders.length, icon: Siren, color: "text-purple-600" },
          { label: "Currently Available", value: available.length, icon: CheckCircle, color: "text-green-600" },
          { label: "Avg Response Time", value: `${Math.round(mockResponders.reduce((a, r) => a + r.responseTimeMinutes, 0) / mockResponders.length)} min`, icon: Clock, color: "text-amber-600" },
          { label: "Total Cases Handled", value: mockResponders.reduce((a, r) => a + r.casesHandled, 0).toLocaleString(), icon: Shield, color: "text-violet-600" },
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

      {/* Available Responders */}
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <CheckCircle className="h-5 w-5 text-green-600" />
        Available Now ({available.length})
      </h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {available.map((responder) => {
          const config = responderConfig[responder.type];
          const Icon = config.icon;
          return (
            <Card key={responder.id} className="glass-card card-hover border-green-200 dark:border-green-900/30">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center`}>
                    <Icon className={`h-6 w-6 ${config.color}`} />
                  </div>
                  <Badge
                    variant="outline"
                    className="bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-1.5 animate-pulse" />
                    Available
                  </Badge>
                </div>

                <h3 className="font-bold text-lg mb-1">{responder.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">
                  {responder.location.address}
                </p>

                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-center gap-1 text-sm font-bold">
                      <Clock className="h-3 w-3 text-amber-600" />
                      {responder.responseTimeMinutes}m
                    </div>
                    <p className="text-[10px] text-muted-foreground">Response</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <div className="flex items-center justify-center gap-1 text-sm font-bold">
                      <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                      {responder.rating}
                    </div>
                    <p className="text-[10px] text-muted-foreground">Rating</p>
                  </div>
                  <div className="text-center p-2 rounded-lg bg-muted/50">
                    <p className="text-sm font-bold">{responder.casesHandled}</p>
                    <p className="text-[10px] text-muted-foreground">Cases</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Phone className="h-3 w-3" />
                  {responder.phone}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Unavailable */}
      {unavailable.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <XCircle className="h-5 w-5 text-muted-foreground" />
            Currently Unavailable ({unavailable.length})
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {unavailable.map((responder) => {
              const config = responderConfig[responder.type];
              const Icon = config.icon;
              return (
                <Card key={responder.id} className="glass-card opacity-60">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-xl ${config.bg} flex items-center justify-center`}>
                        <Icon className={`h-6 w-6 ${config.color}`} />
                      </div>
                      <Badge variant="outline" className="text-muted-foreground">
                        <span className="h-1.5 w-1.5 rounded-full bg-gray-400 mr-1.5" />
                        Unavailable
                      </Badge>
                    </div>
                    <h3 className="font-bold text-lg mb-1">{responder.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {responder.location.address}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
