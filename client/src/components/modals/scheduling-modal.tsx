import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { X, AlertTriangle } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import type { Patient, TherapyType, User, InsertSession } from "@shared/schema";

const schedulingSchema = z.object({
  patientId: z.string().min(1, "Patient is required"),
  therapyTypeId: z.string().min(1, "Therapy type is required"),
  scheduledDate: z.string().min(1, "Date is required"),
  scheduledTime: z.string().min(1, "Time is required"),
  duration: z.coerce.number().min(15, "Duration must be at least 15 minutes"),
  specialInstructions: z.string().optional(),
});

type SchedulingFormData = z.infer<typeof schedulingSchema>;

interface SchedulingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SchedulingModal({ isOpen, onClose }: SchedulingModalProps) {
  const [conflictWarning, setConflictWarning] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: patients = [] } = useQuery<Patient[]>({
    queryKey: ["/api/patients"],
  });

  const { data: therapyTypes = [] } = useQuery<TherapyType[]>({
    queryKey: ["/api/therapy-types"],
  });

  const { data: currentUser } = useQuery<User>({
    queryKey: ["/api/user/current"],
  });

  const form = useForm<SchedulingFormData>({
    resolver: zodResolver(schedulingSchema),
    defaultValues: {
      patientId: "",
      therapyTypeId: "",
      scheduledDate: "",
      scheduledTime: "",
      duration: 60,
      specialInstructions: "",
    },
  });

  const createSessionMutation = useMutation({
    mutationFn: async (data: InsertSession) => {
      const response = await apiRequest("POST", "/api/sessions", data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sessions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      toast({
        title: "Success",
        description: "Session scheduled successfully!",
      });
      form.reset();
      setConflictWarning(null);
      onClose();
    },
    onError: (error: any) => {
      if (error.message.includes("conflict")) {
        setConflictWarning("This time slot conflicts with another appointment. Please choose a different time.");
      } else {
        toast({
          title: "Error",
          description: "Failed to schedule session. Please try again.",
          variant: "destructive",
        });
      }
    },
  });

  const checkConflictMutation = useMutation({
    mutationFn: async (data: { practitionerId: string; scheduledDate: string; duration: number }) => {
      const response = await apiRequest("POST", "/api/sessions/check-conflict", data);
      return response.json();
    },
    onSuccess: (data) => {
      if (data.conflict) {
        setConflictWarning("This time slot conflicts with another appointment. Please choose a different time.");
      } else {
        setConflictWarning(null);
      }
    },
  });

  const onSubmit = (data: SchedulingFormData) => {
    if (!currentUser) return;

    const scheduledDateTime = new Date(`${data.scheduledDate}T${data.scheduledTime}`);
    
    const sessionData: InsertSession = {
      patientId: data.patientId,
      therapyTypeId: data.therapyTypeId,
      practitionerId: currentUser.id,
      scheduledDate: scheduledDateTime,
      duration: data.duration,
      status: "scheduled",
      specialInstructions: data.specialInstructions || null,
      notes: null,
    };

    createSessionMutation.mutate(sessionData);
  };

  const handleTimeChange = (time: string) => {
    const date = form.getValues("scheduledDate");
    const duration = form.getValues("duration");
    
    if (date && time && duration && currentUser) {
      const scheduledDateTime = `${date}T${time}`;
      checkConflictMutation.mutate({
        practitionerId: currentUser.id,
        scheduledDate: scheduledDateTime,
        duration: duration,
      });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto" data-testid="scheduling-modal">
        <DialogHeader>
          <DialogTitle data-testid="modal-title">Schedule New Session</DialogTitle>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" data-testid="scheduling-form">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="patientId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Patient</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-patient">
                          <SelectValue placeholder="Select patient..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {patients.map((patient) => (
                          <SelectItem key={patient.id} value={patient.id}>
                            {patient.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="therapyTypeId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Therapy Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-therapy">
                          <SelectValue placeholder="Select therapy..." />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {therapyTypes.map((therapy) => (
                          <SelectItem key={therapy.id} value={therapy.id}>
                            {therapy.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="scheduledDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <FormControl>
                      <Input 
                        type="date" 
                        {...field}
                        data-testid="input-date"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="scheduledTime"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time</FormLabel>
                    <FormControl>
                      <Input 
                        type="time" 
                        {...field}
                        onChange={(e) => {
                          field.onChange(e);
                          handleTimeChange(e.target.value);
                        }}
                        data-testid="input-time"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="md:col-span-2">
                <FormField
                  control={form.control}
                  name="duration"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Duration (minutes)</FormLabel>
                      <Select onValueChange={(value) => field.onChange(Number(value))} value={field.value?.toString()}>
                        <FormControl>
                          <SelectTrigger data-testid="select-duration">
                            <SelectValue />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="30">30 minutes</SelectItem>
                          <SelectItem value="60">60 minutes</SelectItem>
                          <SelectItem value="90">90 minutes</SelectItem>
                          <SelectItem value="120">120 minutes</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="md:col-span-2">
                <FormField
                  control={form.control}
                  name="specialInstructions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Special Instructions</FormLabel>
                      <FormControl>
                        <Textarea 
                          {...field}
                          rows={3}
                          placeholder="Any special preparations or notes for this session..."
                          data-testid="textarea-instructions"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            {/* Conflict Warning */}
            {conflictWarning && (
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4" data-testid="conflict-warning">
                <div className="flex items-center">
                  <AlertTriangle className="w-5 h-5 text-destructive mr-2" />
                  <p className="text-destructive font-medium">Schedule Conflict Detected</p>
                </div>
                <p className="text-sm text-destructive mt-1">{conflictWarning}</p>
              </div>
            )}

            <div className="flex justify-end space-x-3">
              <Button 
                type="button" 
                variant="outline" 
                onClick={onClose}
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button 
                type="submit"
                disabled={createSessionMutation.isPending || !!conflictWarning}
                data-testid="button-schedule"
              >
                {createSessionMutation.isPending ? "Scheduling..." : "Schedule Session"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
