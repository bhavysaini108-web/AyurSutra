import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Calendar, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import SchedulingModal from "@/components/modals/scheduling-modal";
import type { SessionWithDetails } from "@shared/schema";

export default function Scheduling() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const formattedDate = selectedDate.toISOString().split('T')[0];
  
  const { data: sessions = [], isLoading } = useQuery<SessionWithDetails[]>({
    queryKey: ["/api/sessions", { date: formattedDate }],
  });

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(date));
  };

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground" data-testid="scheduling-title">
              My Appointments
            </h1>
            <p className="text-muted-foreground mt-2">
              Book, view, and manage your Panchakarma therapy sessions
            </p>
          </div>
          <Button 
            onClick={() => setIsModalOpen(true)}
            data-testid="button-new-session"
          >
            <Plus className="w-4 h-4 mr-2" />
            Book Appointment
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center" data-testid="calendar-title">
                <Calendar className="w-5 h-5 mr-2" />
                Schedule Calendar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <CalendarComponent
                mode="single"
                selected={selectedDate}
                onSelect={(date) => date && setSelectedDate(date)}
                className="rounded-md border"
                data-testid="calendar-component"
              />
              <div className="mt-4 space-y-2">
                <div className="flex items-center text-sm">
                  <div className="w-3 h-3 bg-primary rounded mr-2"></div>
                  <span className="text-muted-foreground">Confirmed Sessions</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-3 h-3 bg-accent rounded mr-2"></div>
                  <span className="text-muted-foreground">Pending Sessions</span>
                </div>
                <div className="flex items-center text-sm">
                  <div className="w-3 h-3 bg-destructive rounded mr-2"></div>
                  <span className="text-muted-foreground">Conflicts</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Sessions List */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center" data-testid="sessions-title">
                <Clock className="w-5 h-5 mr-2" />
                Sessions for {selectedDate.toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-20 bg-muted rounded-lg"></div>
                    </div>
                  ))}
                </div>
              ) : sessions.length === 0 ? (
                <div className="text-center py-8" data-testid="no-sessions">
                  <p className="text-muted-foreground">No sessions scheduled for this date</p>
                  <Button 
                    className="mt-4" 
                    onClick={() => setIsModalOpen(true)}
                    data-testid="button-schedule-first"
                  >
                    Schedule First Session
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {sessions.map((session) => (
                    <div 
                      key={session.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/20 transition-colors"
                      data-testid={`session-card-${session.id}`}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <div className="text-lg font-semibold text-foreground">
                            {formatTime(session.scheduledDate)}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {session.duration}m
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground" data-testid={`session-patient-${session.id}`}>
                            {session.patient.name}
                          </h3>
                          <p className="text-sm text-muted-foreground" data-testid={`session-therapy-${session.id}`}>
                            {session.therapyType.name}
                          </p>
                          {session.specialInstructions && (
                            <p className="text-xs text-muted-foreground mt-1">
                              {session.specialInstructions}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span 
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            session.status === 'confirmed' 
                              ? 'bg-primary/10 text-primary'
                              : session.status === 'pending'
                              ? 'bg-accent/10 text-accent'
                              : 'bg-muted/10 text-muted-foreground'
                          }`}
                          data-testid={`session-status-${session.id}`}
                        >
                          {session.status.charAt(0).toUpperCase() + session.status.slice(1)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      <SchedulingModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
