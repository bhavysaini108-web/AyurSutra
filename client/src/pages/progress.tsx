import { useQuery } from "@tanstack/react-query";
import { TrendingUp, Star, Calendar, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Patient, TreatmentPlan, SessionWithDetails, Feedback } from "@shared/schema";

export default function PatientProgress() {
  const { data: currentPatient } = useQuery<Patient>({
    queryKey: ["/api/current-patient"],
  });

  const { data: treatmentPlans = [] } = useQuery<TreatmentPlan[]>({
    queryKey: ["/api/patient", currentPatient?.id, "treatment-plans"],
    enabled: !!currentPatient?.id,
  });

  const { data: patientSessions = [] } = useQuery<SessionWithDetails[]>({
    queryKey: ["/api/patient", currentPatient?.id, "sessions"],
    enabled: !!currentPatient?.id,
  });

  const { data: feedback = [] } = useQuery<Feedback[]>({
    queryKey: ["/api/feedback"],
  });

  const activePlan = treatmentPlans.find(plan => plan.isActive);
  const completedSessions = patientSessions.filter(session => session.status === 'completed');
  const avgRating = feedback.length > 0 ? feedback.reduce((acc, f) => acc + f.rating, 0) / feedback.length : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground" data-testid="progress-title">
          My Treatment Progress
        </h1>
        <p className="text-muted-foreground mt-2">
          Track your healing journey and recovery milestones
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sessions Completed</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="completed-sessions">
              {completedSessions.length}
            </div>
            <p className="text-xs text-muted-foreground">
              Total sessions attended
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Progress</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="overall-progress">
              {activePlan ? Math.round((activePlan.completedSessions / activePlan.totalSessions) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Treatment completion
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="average-rating">
              {avgRating.toFixed(1)}/5
            </div>
            <p className="text-xs text-muted-foreground">
              Your session ratings
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Days in Treatment</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="days-in-treatment">
              {activePlan ? Math.ceil((Date.now() - new Date(activePlan.startDate).getTime()) / (1000 * 60 * 60 * 24)) : 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Since treatment started
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Treatment Plan */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="active-plan-title">Active Treatment Plan</CardTitle>
          </CardHeader>
          <CardContent>
            {activePlan ? (
              <div>
                <h3 className="text-lg font-semibold text-foreground mb-2" data-testid="plan-name">
                  {activePlan.name}
                </h3>
                <p className="text-muted-foreground mb-4" data-testid="plan-description">
                  {activePlan.description}
                </p>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Progress</span>
                      <span className="text-sm font-medium">
                        {activePlan.completedSessions} / {activePlan.totalSessions} sessions
                      </span>
                    </div>
                    <Progress 
                      value={(activePlan.completedSessions / activePlan.totalSessions) * 100} 
                      className="h-2"
                      data-testid="plan-progress"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Started:</span>
                      <div className="font-medium">{new Date(activePlan.startDate).toLocaleDateString()}</div>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Expected End:</span>
                      <div className="font-medium">
                        {activePlan.endDate ? new Date(activePlan.endDate).toLocaleDateString() : 'TBD'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-muted-foreground">No active treatment plan</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="progress-chart-title">Weekly Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2 px-4">
              {[
                { week: "Week 1", progress: 85, mood: "good" },
                { week: "Week 2", progress: 92, mood: "improved" },
                { week: "Week 3", progress: 95, mood: "excellent" },
                { week: "Week 4", progress: 98, mood: "excellent" },
              ].map((data, index) => (
                <div key={data.week} className="flex flex-col items-center" data-testid={`week-${index + 1}`}>
                  <div 
                    className="w-12 bg-primary rounded-t transition-all duration-300" 
                    style={{ height: `${(data.progress / 100) * 200}px` }}
                  ></div>
                  <span className="text-xs text-muted-foreground mt-2">{data.week}</span>
                  <span className="text-xs font-medium text-foreground">{data.progress}%</span>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-center">
                <div className="w-3 h-3 bg-primary rounded mr-2"></div>
                <span className="text-sm text-muted-foreground">Overall Well-being Score</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Session History */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle data-testid="session-history-title">Recent Sessions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {completedSessions.slice(0, 5).map((session) => (
                <div 
                  key={session.id} 
                  className="flex items-center justify-between p-4 border border-border rounded-lg"
                  data-testid={`session-${session.id}`}
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-2 h-2 bg-primary rounded-full"></div>
                    <div>
                      <h4 className="font-medium text-foreground">{session.therapyType.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {new Date(session.scheduledDate).toLocaleDateString()} - {session.duration} minutes
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-medium">
                      Completed
                    </span>
                  </div>
                </div>
              ))}
              
              {completedSessions.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-muted-foreground">No completed sessions yet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}