import { Plus, UserPlus, BarChart3, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import SchedulingModal from "@/components/modals/scheduling-modal";

export default function QuickActions() {
  const [isSchedulingModalOpen, setIsSchedulingModalOpen] = useState(false);
  const [, setLocation] = useLocation();

  const actions = [
    {
      id: "schedule",
      icon: Plus,
      label: "Schedule Session",
      color: "bg-primary/5 hover:bg-primary/10",
      iconColor: "text-primary",
      onClick: () => setIsSchedulingModalOpen(true),
    },
    {
      id: "patient",
      icon: UserPlus,
      label: "Add Patient",
      color: "bg-secondary/5 hover:bg-secondary/10",
      iconColor: "text-secondary",
      onClick: () => setLocation("/patients?action=add"),
    },
    {
      id: "reports",
      icon: BarChart3,
      label: "Generate Reports",
      color: "bg-accent/5 hover:bg-accent/10",
      iconColor: "text-accent",
      onClick: () => setLocation("/reports"),
    },
  ];

  return (
    <>
      <div className="bg-card rounded-xl shadow-sm border border-border p-6 fade-in-up">
        <h3 className="text-lg font-semibold text-foreground mb-4" data-testid="quick-actions-title">
          Quick Actions
        </h3>
        <div className="space-y-3">
          {actions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={action.onClick}
                className={`w-full flex items-center justify-between p-3 rounded-lg transition-colors ${action.color}`}
                data-testid={`button-${action.id}`}
              >
                <div className="flex items-center">
                  <Icon className={`w-5 h-5 mr-3 ${action.iconColor}`} />
                  <span className="font-medium text-foreground">{action.label}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Notifications Card */}
      <div className="bg-card rounded-xl shadow-sm border border-border p-6 fade-in-up">
        <h3 className="text-lg font-semibold text-foreground mb-4" data-testid="notifications-title">
          Recent Notifications
        </h3>
        <div className="space-y-3">
          <div className="flex items-start p-3 bg-muted/20 rounded-lg" data-testid="notification-1">
            <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full mt-2"></div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-foreground" data-testid="notification-message-1">
                Patient Rajesh Kumar completed Abhyanga session successfully
              </p>
              <p className="text-xs text-muted-foreground mt-1" data-testid="notification-time-1">
                2 minutes ago
              </p>
            </div>
          </div>

          <div className="flex items-start p-3 bg-muted/20 rounded-lg" data-testid="notification-2">
            <div className="flex-shrink-0 w-2 h-2 bg-accent rounded-full mt-2"></div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-foreground" data-testid="notification-message-2">
                Reminder: Meera Patel has pre-procedure instructions pending
              </p>
              <p className="text-xs text-muted-foreground mt-1" data-testid="notification-time-2">
                1 hour ago
              </p>
            </div>
          </div>

          <div className="flex items-start p-3 bg-muted/20 rounded-lg" data-testid="notification-3">
            <div className="flex-shrink-0 w-2 h-2 bg-destructive rounded-full mt-2"></div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-foreground" data-testid="notification-message-3">
                Schedule conflict detected for 2:00 PM slot
              </p>
              <p className="text-xs text-muted-foreground mt-1" data-testid="notification-time-3">
                3 hours ago
              </p>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <button 
            className="text-primary text-sm font-medium hover:underline"
            data-testid="button-view-all-notifications"
          >
            View All Notifications
          </button>
        </div>
      </div>

      <SchedulingModal 
        isOpen={isSchedulingModalOpen}
        onClose={() => setIsSchedulingModalOpen(false)}
      />
    </>
  );
}
