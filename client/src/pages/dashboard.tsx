import { useQuery } from "@tanstack/react-query";
import { Calendar, Heart, Clock, TrendingUp, Star, Plus, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { SessionWithDetails, Patient, TreatmentPlan, Feedback } from "@shared/schema";

export default function Dashboard() {
  const { data: currentPatient } = useQuery<Patient>({
    queryKey: ["/api/current-patient"],
  });

  const { data: upcomingSessions = [] } = useQuery<SessionWithDetails[]>({
    queryKey: ["/api/patient", currentPatient?.id, "upcoming-sessions"],
    enabled: !!currentPatient?.id,
  });

  const { data: patientProgress } = useQuery<{
    patient: Patient;
    activeTreatmentPlan?: TreatmentPlan;
    completionPercentage: number;
  }>({
    queryKey: ["/api/patient", currentPatient?.id, "progress"],
    enabled: !!currentPatient?.id,
  });

  const { data: recentFeedback = [] } = useQuery<Feedback[]>({
    queryKey: ["/api/feedback"],
  });

  const nextSession = upcomingSessions[0];
  const activePlan = patientProgress?.activeTreatmentPlan;
  
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Patient Welcome */}
      <div className="hero-gradient rounded-xl p-6 mb-8 fade-in-up">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2" data-testid="patient-welcome">
              Welcome, {currentPatient?.name || "Patient"}
            </h1>
            <p className="text-muted-foreground text-lg">
              Your healing journey with traditional Panchakarma therapy
            </p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary" data-testid="completion-percentage">
                {patientProgress?.completionPercentage || 0}%
              </div>
              <div className="text-sm text-muted-foreground">Treatment Complete</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-accent" data-testid="upcoming-sessions-count">
                {upcomingSessions.length}
              </div>
              <div className="text-sm text-muted-foreground">Upcoming Sessions</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Next Appointment */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center" data-testid="next-appointment-title">
              <Calendar className="w-5 h-5 mr-2" />
              Your Next Appointment
            </CardTitle>
          </CardHeader>
          <CardContent>
            {nextSession ? (
              <div className="bg-muted/20 rounded-lg p-6" data-testid="next-session">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      {nextSession.therapyType.name}
                    </h3>
                    <p className="text-muted-foreground">
                      {new Date(nextSession.scheduledDate).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {new Date(nextSession.scheduledDate).toLocaleTimeString('en-US', {
                        hour: 'numeric',
                        minute: '2-digit',
                        hour12: true
                      })}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {nextSession.duration} minutes
                    </div>
                  </div>
                </div>
                
                {nextSession.specialInstructions && (
                  <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
                    <h4 className="font-medium text-foreground mb-2 flex items-center">
                      <Bell className="w-4 h-4 mr-2" />
                      Pre-Session Instructions
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      {nextSession.specialInstructions}
                    </p>
                  </div>
                )}
                
                <div className="flex space-x-3 mt-4">
                  <Button className="flex-1" data-testid="button-view-details">
                    View Details
                  </Button>
                  <Button variant="outline" className="flex-1" data-testid="button-reschedule">
                    Reschedule
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center py-8" data-testid="no-upcoming-sessions">
                <p className="text-muted-foreground mb-4">No upcoming appointments scheduled</p>
                <Button data-testid="button-book-appointment">
                  <Plus className="w-4 h-4 mr-2" />
                  Book New Appointment
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle data-testid="quick-actions-title">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="ghost" data-testid="button-book-session">
                <Plus className="w-4 h-4 mr-3" />
                Book New Session
              </Button>
              <Button className="w-full justify-start" variant="ghost" data-testid="button-reschedule-session">
                <Clock className="w-4 h-4 mr-3" />
                Reschedule Session
              </Button>
              <Button className="w-full justify-start" variant="ghost" data-testid="button-view-progress">
                <TrendingUp className="w-4 h-4 mr-3" />
                View My Progress
              </Button>
              <Button className="w-full justify-start" variant="ghost" data-testid="button-provide-feedback">
                <Star className="w-4 h-4 mr-3" />
                Provide Feedback
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Treatment Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <Card>
          <CardHeader>
            <CardTitle data-testid="treatment-progress-title">Your Treatment Progress</CardTitle>
          </CardHeader>
          <CardContent>
            {activePlan ? (
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <h3 className="font-medium text-foreground" data-testid="plan-name">
                      {activePlan.name}
                    </h3>
                    <p className="text-sm text-muted-foreground" data-testid="plan-description">
                      {activePlan.description}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-semibold text-foreground" data-testid="session-count">
                      {activePlan.completedSessions} / {activePlan.totalSessions}
                    </div>
                    <div className="text-xs text-muted-foreground">Sessions</div>
                  </div>
                </div>
                
                <Progress 
                  value={patientProgress?.completionPercentage || 0} 
                  className="mb-4" 
                  data-testid="progress-bar"
                />
                
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Started: {new Date(activePlan.startDate).toLocaleDateString()}</span>
                  <span>Expected End: {activePlan.endDate ? new Date(activePlan.endDate).toLocaleDateString() : 'TBD'}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No active treatment plan</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Feedback */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="recent-feedback-title">Your Recent Feedback</CardTitle>
          </CardHeader>
          <CardContent>
            {recentFeedback.length > 0 ? (
              <div className="space-y-4">
                {recentFeedback.slice(0, 2).map((feedback, index) => (
                  <div key={feedback.id} className="border border-border rounded-lg p-4" data-testid={`feedback-${index}`}>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < feedback.rating ? 'text-accent fill-current' : 'text-muted'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(feedback.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      "{feedback.comment}"
                    </p>
                    {feedback.mood && (
                      <div className="mt-2">
                        <span className={`px-2 py-1 rounded text-xs ${
                          feedback.mood === 'improved' 
                            ? 'bg-primary/10 text-primary'
                            : 'bg-muted/10 text-muted-foreground'
                        }`}>
                          Feeling: {feedback.mood}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
                
                <Button variant="outline" className="w-full" data-testid="button-provide-new-feedback">
                  <Plus className="w-4 h-4 mr-2" />
                  Provide New Feedback
                </Button>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">No feedback provided yet</p>
                <Button data-testid="button-first-feedback">
                  <Plus className="w-4 h-4 mr-2" />
                  Share Your Experience
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
