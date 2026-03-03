import { Link } from "react-router-dom";
import { Shield, Heart, Github, Twitter } from "lucide-react";

export default function AppFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-1.5 bg-purple-600 rounded-lg">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">Sadak Suraksha</span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              India's Accident Witness Network. Empowering every citizen to save
              lives on the road by instantly reporting accidents, alerting
              responders, and creating verifiable witness records.
            </p>
            <div className="flex items-center gap-1 mt-4 text-sm text-muted-foreground">
              Made with <Heart className="h-3.5 w-3.5 text-purple-500 fill-purple-500" /> for India
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <div className="space-y-2 text-sm">
              <Link
                to="/report"
                className="block text-muted-foreground hover:text-foreground transition-colors"
              >
                Report Accident
              </Link>
              <Link
                to="/dashboard"
                className="block text-muted-foreground hover:text-foreground transition-colors"
              >
                Live Dashboard
              </Link>
              <Link
                to="/witnesses"
                className="block text-muted-foreground hover:text-foreground transition-colors"
              >
                Witness Records
              </Link>
              <Link
                to="/responders"
                className="block text-muted-foreground hover:text-foreground transition-colors"
              >
                Responders
              </Link>
            </div>
          </div>

          {/* Emergency */}
          <div>
            <h3 className="font-semibold mb-3">Emergency Numbers</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p><span className="font-semibold text-foreground">Police:</span> 100</p>
              <p><span className="font-semibold text-foreground">Ambulance:</span> 102 / 108</p>
              <p><span className="font-semibold text-foreground">Fire:</span> 101</p>
              <p><span className="font-semibold text-foreground">Emergency:</span> 112</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Sadak Suraksha. Saving lives, one report at a time.
          </p>
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Twitter className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
