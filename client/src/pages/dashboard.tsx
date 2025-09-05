import { useQuery } from "@tanstack/react-query";
import WelcomeHero from "@/components/dashboard/welcome-hero";
import TodaySchedule from "@/components/dashboard/today-schedule";
import QuickActions from "@/components/dashboard/quick-actions";
import PatientProgress from "@/components/dashboard/patient-progress";
import FeedbackSystem from "@/components/dashboard/feedback-system";
import type { SessionWithDetails, User } from "@shared/schema";

export default function Dashboard() {
  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/user/current"],
  });

  const { data: todaySessions = [], isLoading: sessionsLoading } = useQuery<SessionWithDetails[]>({
    queryKey: ["/api/sessions/today", currentUser?.id],
    enabled: !!currentUser?.id,
  });

  const { data: sessionStats } = useQuery<{ todaySessions: number; activePatients: number }>({
    queryKey: ["/api/stats/sessions", currentUser?.id],
    enabled: !!currentUser?.id,
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <WelcomeHero 
        userName={currentUser?.name || "Dr. Sharma"}
        todaySessions={sessionStats?.todaySessions || 0}
        activePatients={sessionStats?.activePatients || 0}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <TodaySchedule 
            sessions={todaySessions}
            isLoading={sessionsLoading}
          />
        </div>

        <div className="space-y-6">
          <QuickActions />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <PatientProgress />
        <div className="bg-card rounded-xl shadow-sm border border-border p-6">
          <h3 className="text-xl font-semibold text-foreground mb-6">Treatment Effectiveness</h3>
          
          <div className="h-64 flex items-end justify-between space-x-2 px-4">
            <div className="flex flex-col items-center">
              <div className="w-8 bg-primary rounded-t" style={{ height: "120px" }}></div>
              <span className="text-xs text-muted-foreground mt-2">Week 1</span>
              <span className="text-xs font-medium text-foreground">85%</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="w-8 bg-secondary rounded-t" style={{ height: "150px" }}></div>
              <span className="text-xs text-muted-foreground mt-2">Week 2</span>
              <span className="text-xs font-medium text-foreground">92%</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 bg-accent rounded-t" style={{ height: "180px" }}></div>
              <span className="text-xs text-muted-foreground mt-2">Week 3</span>
              <span className="text-xs font-medium text-foreground">95%</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-8 bg-chart-4 rounded-t" style={{ height: "200px" }}></div>
              <span className="text-xs text-muted-foreground mt-2">Week 4</span>
              <span className="text-xs font-medium text-foreground">98%</span>
            </div>
          </div>

          <div className="flex justify-center space-x-6 mt-6 pt-4 border-t border-border">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-primary rounded mr-2"></div>
              <span className="text-sm text-muted-foreground">Patient Satisfaction</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-secondary rounded mr-2"></div>
              <span className="text-sm text-muted-foreground">Treatment Compliance</span>
            </div>
          </div>
        </div>
      </div>

      <FeedbackSystem />
    </div>
  );
}
