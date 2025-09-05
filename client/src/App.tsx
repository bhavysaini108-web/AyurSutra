import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Dashboard from "@/pages/dashboard";
import Scheduling from "@/pages/scheduling";
import Progress from "@/pages/progress";
import Profile from "@/pages/profile";
import Support from "@/pages/support";
import NotFound from "@/pages/not-found";
import Header from "@/components/layout/header";

function Router() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/dashboard" component={Dashboard} />
        <Route path="/scheduling" component={Scheduling} />
        <Route path="/progress" component={Progress} />
        <Route path="/profile" component={Profile} />
        <Route path="/support" component={Support} />
        <Route component={NotFound} />
      </Switch>
      
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Panchakarma Care</h3>
              <p className="text-muted-foreground text-sm">Streamlining traditional Ayurveda therapy management with modern healthcare technology.</p>
            </div>
            
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">SIH 2025 Contact</h4>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>Phone: 011 2958 1239/40/41</p>
                <p>Email: sih@aicte-india.org</p>
                <p>hackathon@aicte-india.org</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">Official Website</h4>
              <p className="text-sm text-muted-foreground">sih.gov.in</p>
            </div>
          </div>
          
          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2025 Smart India Hackathon - Panchakarma Therapy Management System
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
