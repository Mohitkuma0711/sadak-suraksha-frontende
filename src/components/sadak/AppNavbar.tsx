import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  AlertTriangle,
  BarChart3,
  FileText,
  Gift,
  Home,
  Menu,
  Phone,
  Shield,
  Users,
  X,
} from "lucide-react";

const navLinks = [
  { path: "/", label: "Home", icon: Home },
  { path: "/report", label: "Report Accident", icon: AlertTriangle },
  { path: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { path: "/witnesses", label: "Witnesses", icon: Users },
  { path: "/responders", label: "Responders", icon: Phone },
  { path: "/rewards", label: "Rewards", icon: Gift },
];

export default function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="p-1.5 bg-purple-600 rounded-lg group-hover:bg-purple-700 transition-colors">
              <Shield className="h-5 w-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold leading-tight tracking-tight">
                Sadak Suraksha
              </span>
              <span className="text-[10px] text-muted-foreground leading-none -mt-0.5">
                Accident Witness Network
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-purple-600/10 text-purple-600 dark:text-purple-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </div>

          {/* Emergency Button & Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link to="/report">
              <Button
                size="sm"
                className="hidden sm:flex bg-purple-600 hover:bg-purple-700 text-white emergency-pulse gap-1.5"
              >
                <AlertTriangle className="h-4 w-4" />
                SOS Report
              </Button>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-muted-foreground hover:bg-muted"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-lg">
          <div className="px-4 py-3 space-y-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-purple-600/10 text-purple-600 dark:text-purple-400"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
            <Link to="/report" onClick={() => setIsOpen(false)}>
              <Button className="w-full mt-2 bg-purple-600 hover:bg-purple-700 text-white gap-1.5">
                <AlertTriangle className="h-4 w-4" />
                SOS Report Accident
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
