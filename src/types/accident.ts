export type SeverityLevel = "minor" | "moderate" | "severe" | "critical";

export type AccidentStatus =
  | "reported"
  | "responders_alerted"
  | "help_enroute"
  | "resolved";

export type ResponderType = "ambulance" | "doctor" | "police" | "fire";

export interface AccidentReport {
  id: string;
  reporterName: string;
  reporterPhone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    landmark?: string;
  };
  severity: SeverityLevel;
  description: string;
  photoUrl?: string;
  vehiclesInvolved: number;
  injuredCount: number;
  timestamp: string;
  status: AccidentStatus;
  witnessIds: string[];
  respondersAssigned: string[];
}

export interface Witness {
  id: string;
  name: string;
  phone: string;
  reportsCount: number;
  rewardPoints: number;
  verifiedReports: number;
  joinedDate: string;
  badge: "bronze" | "silver" | "gold" | "platinum";
}

export interface Responder {
  id: string;
  name: string;
  type: ResponderType;
  phone: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  available: boolean;
  responseTimeMinutes: number;
  rating: number;
  casesHandled: number;
}

export interface DashboardStats {
  totalReports: number;
  resolvedCases: number;
  activeWitnesses: number;
  avgResponseTime: number;
  livesEstimatedSaved: number;
  respondersOnDuty: number;
}

export interface RewardTier {
  name: string;
  minPoints: number;
  maxPoints: number;
  badge: Witness["badge"];
  perks: string[];
}
