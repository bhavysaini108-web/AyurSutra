import { Edit, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import SchedulingModal from "@/components/modals/scheduling-modal";
import type { SessionWithDetails } from "@shared/schema";

interface TodayScheduleProps {
  sessions: SessionWithDetails[];
  isLoading: boolean;
}

export default function TodaySchedule({ sessions, isLoading }: TodayScheduleProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "border-l-primary bg-muted/30";
      case "pending":
        return "border-l-accent bg-accent/10";
      case "conflict":
        return "border-l-destructive bg-destructive/5";
      default:
        return "border-l-muted bg-muted/20";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-primary/10 text-primary";
      case "pending":
        return "bg-accent/10 text-accent";
      case "conflict":
        return "bg-destructive/10 text-destructive";
      default:
        return "bg-muted/10 text-muted-foreground";
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl shadow-sm border border-border p-6">
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-10 w-28" />
        </div>
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-card rounded-xl shadow-sm border border-border p-6 fade-in-up">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-foreground" data-testid="today-schedule-title">
            Today's Schedule
          </h3>
          <Button 
            onClick={() => setIsModalOpen(true)}
            data-testid="button-new-session"
          >
            New Session
          </Button>
        </div>

        <div className="space-y-4">
          {sessions.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground" data-testid="text-no-sessions">
                No sessions scheduled for today
              </p>
            </div>
          ) : (
            sessions.map((session) => {
              const sessionTime = new Date(session.scheduledDate);
              const timeString = sessionTime.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
              });
              const [time, period] = timeString.split(' ');
              
              return (
                <div 
                  key={session.id} 
                  className={`flex items-center p-4 rounded-lg border-l-4 ${getStatusColor(session.status)}`}
                  data-testid={`session-${session.id}`}
                >
                  <div className="flex-shrink-0 w-16 text-center">
                    <div className="text-sm font-medium text-foreground" data-testid={`session-time-${session.id}`}>
                      {time.split(':')[0]}:{time.split(':')[1]}
                    </div>
                    <div className="text-xs text-muted-foreground">{period}</div>
                  </div>
                  <div className="flex-1 ml-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-foreground" data-testid={`patient-name-${session.id}`}>
                          {session.patient.name}
                        </h4>
                        <p className="text-sm text-muted-foreground" data-testid={`therapy-name-${session.id}`}>
                          {session.therapyType.name} - Day 3/7
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span 
                          className={`px-2 py-1 rounded text-xs font-medium ${getStatusBadgeColor(session.status)}`}
                          data-testid={`session-status-${session.id}`}
                        >
                          {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                        </span>
                        {session.status === "conflict" ? (
                          <button 
                            className="p-1 text-destructive hover:text-destructive/80"
                            data-testid={`button-resolve-conflict-${session.id}`}
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                        ) : (
                          <button 
                            className="p-1 text-muted-foreground hover:text-foreground"
                            data-testid={`button-edit-session-${session.id}`}
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}

          <div className="text-center pt-4">
            <button 
              className="text-primary text-sm font-medium hover:underline"
              data-testid="button-view-full-schedule"
            >
              View Full Schedule
            </button>
          </div>
        </div>
      </div>

      <SchedulingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
