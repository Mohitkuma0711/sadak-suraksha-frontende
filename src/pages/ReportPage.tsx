import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Loader2,
  MapPin,
  Phone,
  Send,
  User,
} from "lucide-react";
import type { SeverityLevel } from "@/types/accident";

export default function ReportPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [severity, setSeverity] = useState<SeverityLevel | "">("");
  const [gettingLocation, setGettingLocation] = useState(false);
  const [location, setLocation] = useState("");

  const handleGetLocation = () => {
    setGettingLocation(true);
    // Simulate geolocation
    setTimeout(() => {
      setLocation("28.6139° N, 77.2090° E — Near Connaught Place, New Delhi");
      setGettingLocation(false);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="section-container flex items-center justify-center min-h-[60vh]">
        <Card className="max-w-lg w-full glass-card text-center">
          <CardContent className="p-8 sm:p-12">
            <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Report Submitted!</h2>
            <p className="text-muted-foreground mb-2">
              Your accident report <span className="font-semibold text-foreground">RPT-{Math.floor(Math.random() * 9000 + 1000)}</span> has been filed successfully.
            </p>
            <div className="bg-muted rounded-lg p-4 my-6 text-sm space-y-2">
              <p className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-orange-500" />
                <span>Nearest ambulance alerted — ETA 7 min</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-500" />
                <span>Traffic police notified — Unit dispatched</span>
              </p>
              <p className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Witness record created — Tamper-proof ID generated</span>
              </p>
            </div>
            <p className="text-sm text-muted-foreground mb-6">
              You earned <span className="font-bold text-amber-600">+150 reward points</span> for this report.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                onClick={() => {
                  setIsSubmitted(false);
                  setSeverity("");
                  setLocation("");
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2"
              >
                <AlertTriangle className="h-4 w-4" />
                File Another Report
              </Button>
              <Button
                variant="outline"
                onClick={() => window.location.href = "/dashboard"}
              >
                View Dashboard
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="section-container">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-600/10 text-purple-600 dark:text-purple-400 text-sm font-medium mb-4">
            <AlertTriangle className="h-4 w-4" />
            Emergency Report
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">
            Report a Road Accident
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Fill in the details below. Your report will instantly alert nearby
            emergency responders and create a verified witness record.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            {/* Witness Info */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <User className="h-5 w-5 text-violet-600" />
                  Your Information
                </CardTitle>
              </CardHeader>
              <CardContent className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    placeholder="+91 XXXXX XXXXX"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            {/* Location */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <MapPin className="h-5 w-5 text-green-600" />
                  Accident Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>GPS Location</Label>
                  <div className="flex gap-2">
                    <Input
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="Click 'Detect' or enter manually"
                      className="flex-1"
                      required
                    />
                    <Button
                      type="button"
                      variant="outline"
                      onClick={handleGetLocation}
                      disabled={gettingLocation}
                      className="gap-1.5 shrink-0"
                    >
                      {gettingLocation ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <MapPin className="h-4 w-4" />
                      )}
                      Detect
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="landmark">Nearest Landmark</Label>
                  <Input
                    id="landmark"
                    placeholder="e.g., Near SBI Bank, Rajiv Chowk"
                  />
                </div>

                {/* Simulated map */}
                <div className="w-full h-48 rounded-xl bg-muted flex items-center justify-center border border-border overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-200/20 via-green-100/10 to-blue-100/20 dark:from-green-800/10 dark:via-green-900/5 dark:to-blue-900/10" />
                  <div className="absolute inset-0 bg-grid opacity-20" />
                  <div className="relative flex flex-col items-center gap-2 text-muted-foreground">
                    <MapPin className="h-8 w-8 text-purple-500" />
                    <p className="text-sm font-medium">
                      {location ? "Location detected" : "Map preview — click Detect"}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Accident Details */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <AlertTriangle className="h-5 w-5 text-purple-600" />
                  Accident Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>Injury Severity</Label>
                    <Select
                      value={severity}
                      onValueChange={(v) => setSeverity(v as SeverityLevel)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select severity" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="minor">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-green-500" />
                            Minor
                          </span>
                        </SelectItem>
                        <SelectItem value="moderate">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-yellow-500" />
                            Moderate
                          </span>
                        </SelectItem>
                        <SelectItem value="severe">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-orange-500" />
                            Severe
                          </span>
                        </SelectItem>
                        <SelectItem value="critical">
                          <span className="flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-red-500" />
                            Critical
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="vehicles">Vehicles Involved</Label>
                    <Input
                      id="vehicles"
                      type="number"
                      min={1}
                      max={20}
                      placeholder="e.g., 2"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="injured">People Injured</Label>
                    <Input
                      id="injured"
                      type="number"
                      min={0}
                      max={100}
                      placeholder="e.g., 3"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    rows={4}
                    placeholder="Describe what you saw — type of vehicles, road conditions, what happened..."
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Upload Photo (optional)</Label>
                  <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-purple-400 transition-colors cursor-pointer">
                    <Camera className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag & drop
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      JPG, PNG up to 10MB
                    </p>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Submit */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <Button
                type="submit"
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white gap-2 text-lg px-8"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting Report...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Submit Emergency Report
                  </>
                )}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground text-center">
              By submitting, you confirm this is a genuine report. False reports
              may result in legal action under IPC Section 182.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
