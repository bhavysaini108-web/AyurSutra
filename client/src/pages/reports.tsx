import { useQuery } from "@tanstack/react-query";
import { BarChart3, TrendingUp, Calendar, FileText } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { SessionWithDetails, FeedbackWithDetails, User } from "@shared/schema";

export default function Reports() {
  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/user/current"],
  });

  const { data: sessions = [] } = useQuery<SessionWithDetails[]>({
    queryKey: ["/api/sessions"],
  });

  const { data: feedbacks = [] } = useQuery<FeedbackWithDetails[]>({
    queryKey: ["/api/feedback"],
  });

  const { data: sessionStats } = useQuery<{ todaySessions: number; activePatients: number }>({
    queryKey: ["/api/stats/sessions", currentUser?.id],
    enabled: !!currentUser?.id,
  });

  // Calculate metrics
  const totalSessions = sessions.length;
  const completedSessions = sessions.filter(s => s.status === 'completed').length;
  const averageRating = feedbacks.reduce((acc, f) => acc + f.rating, 0) / (feedbacks.length || 1);
  const patientSatisfaction = Math.round(averageRating * 20); // Convert to percentage

  const weeklyData = [
    { week: "Week 1", sessions: 12, satisfaction: 85 },
    { week: "Week 2", sessions: 15, satisfaction: 92 },
    { week: "Week 3", sessions: 18, satisfaction: 95 },
    { week: "Week 4", sessions: 20, satisfaction: 98 },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-foreground" data-testid="reports-title">
            Reports & Analytics
          </h1>
          <p className="text-muted-foreground mt-2">
            Track performance and patient outcomes
          </p>
        </div>
        <Button data-testid="button-export-report">
          <FileText className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" data-testid="metric-total-sessions">
              Total Sessions
            </CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="total-sessions-value">
              {totalSessions}
            </div>
            <p className="text-xs text-muted-foreground">
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" data-testid="metric-completion-rate">
              Completion Rate
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="completion-rate-value">
              {totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              +5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" data-testid="metric-patient-satisfaction">
              Patient Satisfaction
            </CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="satisfaction-value">
              {patientSatisfaction}%
            </div>
            <p className="text-xs text-muted-foreground">
              +8% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium" data-testid="metric-active-patients">
              Active Patients
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="active-patients-value">
              {sessionStats?.activePatients || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              +3 new this week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Performance Chart */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="weekly-performance-title">Weekly Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2 px-4">
              {weeklyData.map((data, index) => (
                <div key={data.week} className="flex flex-col items-center" data-testid={`week-data-${index}`}>
                  <div 
                    className="w-12 bg-primary rounded-t" 
                    style={{ height: `${(data.sessions / 20) * 200}px` }}
                  ></div>
                  <span className="text-xs text-muted-foreground mt-2">{data.week}</span>
                  <span className="text-xs font-medium text-foreground">{data.sessions}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center space-x-6 mt-6 pt-4 border-t border-border">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-primary rounded mr-2"></div>
                <span className="text-sm text-muted-foreground">Sessions Completed</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Patient Satisfaction Trends */}
        <Card>
          <CardHeader>
            <CardTitle data-testid="satisfaction-trends-title">Patient Satisfaction Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end justify-between space-x-2 px-4">
              {weeklyData.map((data, index) => (
                <div key={data.week} className="flex flex-col items-center" data-testid={`satisfaction-data-${index}`}>
                  <div 
                    className="w-12 bg-accent rounded-t" 
                    style={{ height: `${(data.satisfaction / 100) * 200}px` }}
                  ></div>
                  <span className="text-xs text-muted-foreground mt-2">{data.week}</span>
                  <span className="text-xs font-medium text-foreground">{data.satisfaction}%</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center space-x-6 mt-6 pt-4 border-t border-border">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-accent rounded mr-2"></div>
                <span className="text-sm text-muted-foreground">Patient Satisfaction</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Feedback Summary */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle data-testid="feedback-summary-title">Recent Feedback Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {feedbacks.slice(0, 5).map((feedback) => (
                <div key={feedback.id} className="border border-border rounded-lg p-4" data-testid={`feedback-summary-${feedback.id}`}>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-medium text-foreground" data-testid={`feedback-patient-${feedback.id}`}>
                        {feedback.patient.name}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {feedback.session.therapyType.name}
                      </p>
                    </div>
                    <div className="flex">
                      {Array.from({ length: 5 }, (_, i) => (
                        <span 
                          key={i}
                          className={`text-sm ${i < feedback.rating ? 'text-accent' : 'text-muted'}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground" data-testid={`feedback-comment-${feedback.id}`}>
                    "{feedback.comment}"
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {new Date(feedback.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
