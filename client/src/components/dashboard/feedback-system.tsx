import { useQuery } from "@tanstack/react-query";
import { Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { FeedbackWithDetails } from "@shared/schema";

export default function FeedbackSystem() {
  const { data: feedbacks = [], isLoading } = useQuery<FeedbackWithDetails[]>({
    queryKey: ["/api/feedback"],
  });

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-accent fill-current' : 'text-muted'}`}
          />
        ))}
      </div>
    );
  };

  const getMoodBadgeColor = (mood: string | null) => {
    switch (mood) {
      case "improved":
        return "bg-primary/10 text-primary";
      case "confident":
        return "bg-secondary/10 text-secondary";
      case "same":
        return "bg-muted/10 text-muted-foreground";
      default:
        return "bg-accent/10 text-accent";
    }
  };

  if (isLoading) {
    return (
      <div className="mt-8">
        <div className="bg-card rounded-xl shadow-sm border border-border p-6">
          <div className="flex justify-between items-center mb-6">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-6 w-32" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const recentFeedbacks = feedbacks.slice(0, 2);

  return (
    <div className="mt-8 fade-in-up">
      <div className="bg-card rounded-xl shadow-sm border border-border p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-foreground" data-testid="feedback-title">
            Recent Patient Feedback
          </h3>
          <button 
            className="text-primary text-sm font-medium hover:underline"
            data-testid="button-view-all-feedback"
          >
            View All Feedback
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentFeedbacks.map((feedback) => (
            <div 
              key={feedback.id} 
              className="border border-border rounded-lg p-4"
              data-testid={`feedback-${feedback.id}`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-foreground" data-testid={`feedback-patient-name-${feedback.id}`}>
                    {feedback.patient.name}
                  </span>
                  <span className="text-xs text-muted-foreground" data-testid={`feedback-therapy-${feedback.id}`}>
                    {feedback.session.therapyType.name}
                  </span>
                </div>
                <StarRating rating={feedback.rating} />
              </div>
              <p className="text-sm text-muted-foreground mb-2" data-testid={`feedback-comment-${feedback.id}`}>
                "{feedback.comment}"
              </p>
              <div className="flex justify-between items-center text-xs text-muted-foreground">
                <span data-testid={`feedback-date-${feedback.id}`}>
                  {new Date(feedback.createdAt).toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                    hour12: true
                  })}
                </span>
                <span 
                  className={`px-2 py-1 rounded ${getMoodBadgeColor(feedback.mood)}`}
                  data-testid={`feedback-mood-${feedback.id}`}
                >
                  {feedback.mood || 'Neutral'}
                </span>
              </div>
            </div>
          ))}

          {/* Quick Feedback Form */}
          <div className="border-2 border-dashed border-muted rounded-lg p-4 flex flex-col justify-center items-center">
            <Plus className="w-8 h-8 text-muted-foreground mb-3" />
            <p className="text-sm text-muted-foreground text-center mb-3">
              Collect feedback from your last session
            </p>
            <Button variant="outline" data-testid="button-send-feedback-form">
              Send Feedback Form
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
