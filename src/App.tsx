import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import AppLayout from "./components/sadak/AppLayout";
import HomePage from "./pages/HomePage";
import ReportPage from "./pages/ReportPage";
import DashboardPage from "./pages/DashboardPage";
import WitnessesPage from "./pages/WitnessesPage";
import RespondersPage from "./pages/RespondersPage";
import RewardsPage from "./pages/RewardsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ThemeProvider attribute="class" defaultTheme="light" themes={["light", "dark"]}>
        <BrowserRouter basename="/mohit-kumar-dev">
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/report" element={<ReportPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/witnesses" element={<WitnessesPage />} />
              <Route path="/responders" element={<RespondersPage />} />
              <Route path="/rewards" element={<RewardsPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
