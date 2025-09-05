import { useQuery } from "@tanstack/react-query";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import type { PatientWithProgress } from "@shared/schema";

export default function PatientProgress() {
  const { data: patients = [], isLoading } = useQuery<PatientWithProgress[]>({
    queryKey: ["/api/patients/with-progress"],
  });

  const ProgressRing = ({ percentage }: { percentage: number }) => {
    const circumference = 2 * Math.PI * 15.9155;
    const strokeDasharray = `${percentage}, 100`;
    
    return (
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 progress-ring" viewBox="0 0 36 36">
          <path 
            className="text-muted stroke-current" 
            strokeDasharray="100, 100" 
            strokeWidth="3" 
            fill="none" 
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
          <path 
            className="text-primary stroke-current progress-ring-circle" 
            strokeDasharray={strokeDasharray} 
            strokeWidth="3" 
            fill="none" 
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xs font-medium text-foreground" data-testid={`progress-percentage`}>
            {percentage}%
          </span>
        </div>
      </div>
    );
  };

  if (isLoading) {
    return (
      <div className="bg-card rounded-xl shadow-sm border border-border p-6">
        <div className="flex justify-between items-center mb-6">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-10 w-32" />
        </div>
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-xl shadow-sm border border-border p-6 fade-in-up">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-semibold text-foreground" data-testid="patient-progress-title">
          Active Patient Progress
        </h3>
        <Select defaultValue="all">
          <SelectTrigger className="w-48" data-testid="select-filter-patients">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Patients</SelectItem>
            <SelectItem value="ongoing">Ongoing Treatments</SelectItem>
            <SelectItem value="completed">Completed This Week</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-6">
        {patients.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-muted-foreground" data-testid="text-no-patients">
              No active patients found
            </p>
          </div>
        ) : (
          patients.slice(0, 3).map((patient) => (
            <div 
              key={patient.id} 
              className="flex items-center justify-between p-4 border border-border rounded-lg"
              data-testid={`patient-progress-${patient.id}`}
            >
              <div className="flex items-center space-x-4">
                <img 
                  className="w-12 h-12 rounded-full object-cover" 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100" 
                  alt="Patient photo"
                  data-testid={`patient-avatar-${patient.id}`}
                />
                <div>
                  <h4 className="font-medium text-foreground" data-testid={`patient-name-${patient.id}`}>
                    {patient.name}
                  </h4>
                  <p className="text-sm text-muted-foreground" data-testid={`patient-treatment-${patient.id}`}>
                    {patient.activeTreatmentPlan?.name || "No active treatment"}
                  </p>
                  <p className="text-xs text-muted-foreground" data-testid={`patient-progress-text-${patient.id}`}>
                    {patient.activeTreatmentPlan 
                      ? `${patient.activeTreatmentPlan.completedSessions} of ${patient.activeTreatmentPlan.totalSessions} sessions`
                      : "Not started"
                    }
                  </p>
                </div>
              </div>
              <div className="text-right">
                <ProgressRing percentage={patient.completionPercentage} />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
