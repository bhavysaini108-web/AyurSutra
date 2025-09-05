import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPatientSchema, insertSessionSchema, insertFeedbackSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get current user (mock for now)
  app.get("/api/user/current", async (req, res) => {
    try {
      const user = await storage.getUserByUsername("dr.sharma");
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  });

  // Patients routes
  app.get("/api/patients", async (req, res) => {
    try {
      const patients = await storage.getPatients();
      res.json(patients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patients" });
    }
  });

  app.get("/api/patients/:id", async (req, res) => {
    try {
      const patient = await storage.getPatient(req.params.id);
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }
      res.json(patient);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patient" });
    }
  });

  // Get patients with progress
  app.get("/api/patients/with-progress", async (req, res) => {
    try {
      const patients = await storage.getPatientsWithProgress();
      res.json(patients);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patients with progress" });
    }
  });

  app.post("/api/patients", async (req, res) => {
    try {
      const validatedData = insertPatientSchema.parse(req.body);
      const patient = await storage.createPatient(validatedData);
      res.status(201).json(patient);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid patient data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create patient" });
    }
  });

  // Therapy types routes
  app.get("/api/therapy-types", async (req, res) => {
    try {
      const therapyTypes = await storage.getTherapyTypes();
      res.json(therapyTypes);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch therapy types" });
    }
  });

  // Sessions routes
  app.get("/api/sessions", async (req, res) => {
    try {
      const { date, patientId } = req.query;
      
      let sessions;
      if (date) {
        sessions = await storage.getSessionsByDate(date as string);
      } else if (patientId) {
        sessions = await storage.getSessionsByPatient(patientId as string);
      } else {
        sessions = await storage.getSessions();
      }
      
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  app.post("/api/sessions", async (req, res) => {
    try {
      const validatedData = insertSessionSchema.parse(req.body);
      
      // Check for scheduling conflicts
      const hasConflict = await storage.checkScheduleConflict(
        validatedData.practitionerId,
        new Date(validatedData.scheduledDate),
        validatedData.duration
      );

      if (hasConflict) {
        return res.status(409).json({ 
          message: "Schedule conflict detected", 
          conflict: true 
        });
      }

      const session = await storage.createSession(validatedData);
      res.status(201).json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid session data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create session" });
    }
  });

  app.patch("/api/sessions/:id", async (req, res) => {
    try {
      const updates = req.body;
      const session = await storage.updateSession(req.params.id, updates);
      
      if (!session) {
        return res.status(404).json({ message: "Session not found" });
      }
      
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Failed to update session" });
    }
  });

  // Check schedule conflict
  app.post("/api/sessions/check-conflict", async (req, res) => {
    try {
      const { practitionerId, scheduledDate, duration, excludeId } = req.body;
      
      const hasConflict = await storage.checkScheduleConflict(
        practitionerId,
        new Date(scheduledDate),
        duration,
        excludeId
      );

      res.json({ conflict: hasConflict });
    } catch (error) {
      res.status(500).json({ message: "Failed to check schedule conflict" });
    }
  });

  // Today's sessions for a practitioner
  app.get("/api/sessions/today/:practitionerId", async (req, res) => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const sessions = await storage.getSessionsByDate(today);
      const practitionerSessions = sessions.filter(
        session => session.practitionerId === req.params.practitionerId
      );
      res.json(practitionerSessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch today's sessions" });
    }
  });

  // Feedback routes
  app.get("/api/feedback", async (req, res) => {
    try {
      const feedback = await storage.getFeedback();
      res.json(feedback);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch feedback" });
    }
  });

  app.post("/api/feedback", async (req, res) => {
    try {
      const validatedData = insertFeedbackSchema.parse(req.body);
      const feedback = await storage.createFeedback(validatedData);
      res.status(201).json(feedback);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid feedback data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create feedback" });
    }
  });

  // Notifications routes
  app.get("/api/notifications/:userId", async (req, res) => {
    try {
      const notifications = await storage.getNotifications(req.params.userId);
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch notifications" });
    }
  });

  app.patch("/api/notifications/:id/read", async (req, res) => {
    try {
      await storage.markNotificationAsRead(req.params.id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "Failed to mark notification as read" });
    }
  });

  // Session statistics
  app.get("/api/stats/sessions/:practitionerId", async (req, res) => {
    try {
      const stats = await storage.getSessionStats(req.params.practitionerId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch session stats" });
    }
  });

  // Patient-specific routes
  app.get("/api/patient/:patientId/sessions", async (req, res) => {
    try {
      const sessions = await storage.getSessionsByPatient(req.params.patientId);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patient sessions" });
    }
  });

  app.get("/api/patient/:patientId/upcoming-sessions", async (req, res) => {
    try {
      const sessions = await storage.getSessionsByPatient(req.params.patientId);
      const upcomingSessions = sessions.filter(session => 
        new Date(session.scheduledDate) > new Date() && 
        session.status !== 'cancelled'
      );
      res.json(upcomingSessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch upcoming sessions" });
    }
  });

  app.get("/api/patient/:patientId/treatment-plans", async (req, res) => {
    try {
      const plans = await storage.getTreatmentPlansByPatient(req.params.patientId);
      res.json(plans);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch treatment plans" });
    }
  });

  app.get("/api/patient/:patientId/progress", async (req, res) => {
    try {
      const patient = await storage.getPatient(req.params.patientId);
      if (!patient) {
        return res.status(404).json({ message: "Patient not found" });
      }
      
      const plans = await storage.getTreatmentPlansByPatient(req.params.patientId);
      const activePlan = plans.find(plan => plan.isActive);
      
      const progressData = {
        patient,
        activeTreatmentPlan: activePlan,
        completionPercentage: activePlan 
          ? Math.round((activePlan.completedSessions / activePlan.totalSessions) * 100)
          : 0
      };
      
      res.json(progressData);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch patient progress" });
    }
  });

  // Get current patient (simulating logged-in patient)
  app.get("/api/current-patient", async (req, res) => {
    try {
      const patients = await storage.getPatients();
      // For demo purposes, return the first patient as "current patient"
      const currentPatient = patients[0];
      if (!currentPatient) {
        return res.status(404).json({ message: "No patients found" });
      }
      res.json(currentPatient);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch current patient" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
