import { 
  type Patient, type InsertPatient,
  type TherapyType, type InsertTherapyType,
  type Session, type InsertSession,
  type TreatmentPlan, type InsertTreatmentPlan,
  type Feedback, type InsertFeedback,
  type Notification, type InsertNotification,
  type User, type InsertUser,
  type SessionWithDetails,
  type PatientWithProgress,
  type FeedbackWithDetails
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Patients
  getPatients(): Promise<Patient[]>;
  getPatient(id: string): Promise<Patient | undefined>;
  createPatient(patient: InsertPatient): Promise<Patient>;
  updatePatient(id: string, patient: Partial<InsertPatient>): Promise<Patient | undefined>;

  // Therapy Types
  getTherapyTypes(): Promise<TherapyType[]>;
  createTherapyType(therapyType: InsertTherapyType): Promise<TherapyType>;

  // Sessions
  getSessions(): Promise<SessionWithDetails[]>;
  getSessionsByDate(date: string): Promise<SessionWithDetails[]>;
  getSessionsByPatient(patientId: string): Promise<SessionWithDetails[]>;
  createSession(session: InsertSession): Promise<Session>;
  updateSession(id: string, session: Partial<InsertSession>): Promise<Session | undefined>;
  checkScheduleConflict(practitionerId: string, scheduledDate: Date, duration: number, excludeId?: string): Promise<boolean>;

  // Treatment Plans
  getTreatmentPlans(): Promise<TreatmentPlan[]>;
  getTreatmentPlansByPatient(patientId: string): Promise<TreatmentPlan[]>;
  createTreatmentPlan(plan: InsertTreatmentPlan): Promise<TreatmentPlan>;
  updateTreatmentPlan(id: string, plan: Partial<InsertTreatmentPlan>): Promise<TreatmentPlan | undefined>;

  // Feedback
  getFeedback(): Promise<FeedbackWithDetails[]>;
  getFeedbackBySession(sessionId: string): Promise<Feedback[]>;
  createFeedback(feedback: InsertFeedback): Promise<Feedback>;

  // Notifications
  getNotifications(userId: string): Promise<Notification[]>;
  createNotification(notification: InsertNotification): Promise<Notification>;
  markNotificationAsRead(id: string): Promise<void>;

  // Analytics
  getPatientsWithProgress(): Promise<PatientWithProgress[]>;
  getSessionStats(practitionerId: string): Promise<{ todaySessions: number; activePatients: number }>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User> = new Map();
  private patients: Map<string, Patient> = new Map();
  private therapyTypes: Map<string, TherapyType> = new Map();
  private sessions: Map<string, Session> = new Map();
  private treatmentPlans: Map<string, TreatmentPlan> = new Map();
  private feedbacks: Map<string, Feedback> = new Map();
  private notifications: Map<string, Notification> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    // Create default user
    const defaultUser: User = {
      id: randomUUID(),
      username: "dr.sharma",
      password: "password123",
      name: "Dr. Priya Sharma",
      role: "practitioner",
      specialization: "Ayurveda Practitioner",
      email: "priya.sharma@panchakarmacare.com"
    };
    this.users.set(defaultUser.id, defaultUser);

    // Create therapy types
    const therapyTypes: TherapyType[] = [
      {
        id: randomUUID(),
        name: "Abhyanga Massage",
        description: "Full body oil massage using warm herbal oils",
        duration: 60,
        price: 8000,
        instructions: "Fast for 2 hours before treatment. Wear comfortable clothing."
      },
      {
        id: randomUUID(),
        name: "Shirodhara",
        description: "Continuous pouring of warm oil on forehead",
        duration: 45,
        price: 12000,
        instructions: "Avoid washing hair for 24 hours after treatment."
      },
      {
        id: randomUUID(),
        name: "Panchakarma Detox",
        description: "Complete detoxification program",
        duration: 120,
        price: 25000,
        instructions: "Follow prescribed diet for 3 days before starting."
      }
    ];
    therapyTypes.forEach(type => this.therapyTypes.set(type.id, type));

    // Create sample patients
    const patients: Patient[] = [
      {
        id: randomUUID(),
        name: "Rajesh Kumar",
        email: "rajesh.kumar@email.com",
        phone: "+91 9876543210",
        dateOfBirth: "1985-06-15",
        address: "123 MG Road, Bangalore, Karnataka",
        medicalHistory: "Hypertension, mild anxiety",
        emergencyContact: {
          name: "Sunita Kumar",
          phone: "+91 9876543211",
          relationship: "Spouse"
        },
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Meera Patel",
        email: "meera.patel@email.com",
        phone: "+91 9876543212",
        dateOfBirth: "1990-03-22",
        address: "456 Park Street, Mumbai, Maharashtra",
        medicalHistory: "Chronic stress, insomnia",
        emergencyContact: {
          name: "Amit Patel",
          phone: "+91 9876543213",
          relationship: "Spouse"
        },
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        name: "Anita Singh",
        email: "anita.singh@email.com",
        phone: "+91 9876543214",
        dateOfBirth: "1978-11-08",
        address: "789 Gandhi Nagar, Delhi",
        medicalHistory: "Arthritis, digestive issues",
        emergencyContact: {
          name: "Rohit Singh",
          phone: "+91 9876543215",
          relationship: "Son"
        },
        createdAt: new Date()
      }
    ];
    patients.forEach(patient => this.patients.set(patient.id, patient));

    // Create treatment plans for patients
    const treatmentPlans: TreatmentPlan[] = [
      {
        id: randomUUID(),
        patientId: patients[0].id, // Rajesh Kumar
        name: "Complete Panchakarma Detox Program",
        description: "7-week comprehensive detoxification program",
        totalSessions: 14,
        completedSessions: 9,
        startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        isActive: true
      },
      {
        id: randomUUID(),
        patientId: patients[1].id, // Meera Patel
        name: "Stress Relief Therapy Package",
        description: "5-week stress management with Shirodhara",
        totalSessions: 10,
        completedSessions: 7,
        startDate: new Date(Date.now() - 21 * 24 * 60 * 60 * 1000), // 21 days ago
        endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
        isActive: true
      },
      {
        id: randomUUID(),
        patientId: patients[2].id, // Anita Singh
        name: "Arthritis Management Program",
        description: "8-week joint health improvement program",
        totalSessions: 16,
        completedSessions: 12,
        startDate: new Date(Date.now() - 42 * 24 * 60 * 60 * 1000), // 42 days ago
        endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
        isActive: true
      }
    ];
    treatmentPlans.forEach(plan => this.treatmentPlans.set(plan.id, plan));

    // Create upcoming sessions for patients
    const upcomingSessions: Session[] = [
      {
        id: randomUUID(),
        patientId: patients[0].id,
        therapyTypeId: therapyTypes[0].id, // Abhyanga
        practitionerId: defaultUser.id,
        scheduledDate: new Date(Date.now() + 24 * 60 * 60 * 1000), // tomorrow
        duration: 60,
        status: "confirmed",
        notes: null,
        specialInstructions: "Continue prescribed diet before session",
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        patientId: patients[0].id,
        therapyTypeId: therapyTypes[1].id, // Shirodhara
        practitionerId: defaultUser.id,
        scheduledDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        duration: 45,
        status: "scheduled",
        notes: null,
        specialInstructions: "Avoid heavy meals 2 hours before treatment",
        createdAt: new Date()
      },
      {
        id: randomUUID(),
        patientId: patients[1].id,
        therapyTypeId: therapyTypes[1].id, // Shirodhara
        practitionerId: defaultUser.id,
        scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // day after tomorrow
        duration: 45,
        status: "confirmed",
        notes: null,
        specialInstructions: "Avoid washing hair 24 hours after treatment",
        createdAt: new Date()
      }
    ];
    upcomingSessions.forEach(session => this.sessions.set(session.id, session));

    // Create sample feedback
    const sampleFeedbacks: Feedback[] = [
      {
        id: randomUUID(),
        sessionId: randomUUID(), // Previous session
        patientId: patients[0].id,
        rating: 5,
        comment: "Feeling much more energetic and relaxed after the Abhyanga massage. The oil treatment was very soothing.",
        mood: "improved",
        symptoms: "Reduced back pain, better sleep quality",
        sideEffects: null,
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        sessionId: randomUUID(),
        patientId: patients[1].id,
        rating: 4,
        comment: "The Shirodhara treatment was very calming. I felt less anxious afterwards.",
        mood: "improved",
        symptoms: "Decreased anxiety levels, improved mental clarity",
        sideEffects: "Slight drowsiness for 2 hours",
        createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
      },
      {
        id: randomUUID(),
        sessionId: randomUUID(),
        patientId: patients[2].id,
        rating: 5,
        comment: "Significant improvement in joint mobility. Very satisfied with the treatment progress.",
        mood: "improved",
        symptoms: "Better joint movement, reduced morning stiffness",
        sideEffects: null,
        createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000)
      }
    ];
    sampleFeedbacks.forEach(feedback => this.feedbacks.set(feedback.id, feedback));
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = { 
      ...insertUser, 
      id: randomUUID(),
      specialization: insertUser.specialization ?? null
    };
    this.users.set(user.id, user);
    return user;
  }

  async getPatients(): Promise<Patient[]> {
    return Array.from(this.patients.values());
  }

  async getPatient(id: string): Promise<Patient | undefined> {
    return this.patients.get(id);
  }

  async createPatient(insertPatient: InsertPatient): Promise<Patient> {
    const patient: Patient = { 
      ...insertPatient, 
      id: randomUUID(),
      createdAt: new Date(),
      medicalHistory: insertPatient.medicalHistory ?? null,
      emergencyContact: insertPatient.emergencyContact ?? null
    };
    this.patients.set(patient.id, patient);
    return patient;
  }

  async updatePatient(id: string, updates: Partial<InsertPatient>): Promise<Patient | undefined> {
    const patient = this.patients.get(id);
    if (!patient) return undefined;
    
    const updatedPatient = { ...patient, ...updates };
    this.patients.set(id, updatedPatient);
    return updatedPatient;
  }

  async getTherapyTypes(): Promise<TherapyType[]> {
    return Array.from(this.therapyTypes.values());
  }

  async createTherapyType(insertTherapyType: InsertTherapyType): Promise<TherapyType> {
    const therapyType: TherapyType = { 
      ...insertTherapyType, 
      id: randomUUID(),
      instructions: insertTherapyType.instructions ?? null
    };
    this.therapyTypes.set(therapyType.id, therapyType);
    return therapyType;
  }

  async getSessions(): Promise<SessionWithDetails[]> {
    const sessions = Array.from(this.sessions.values());
    return sessions.map(session => this.enrichSession(session)).filter(Boolean) as SessionWithDetails[];
  }

  async getSessionsByDate(date: string): Promise<SessionWithDetails[]> {
    const sessions = Array.from(this.sessions.values())
      .filter(session => {
        const sessionDate = new Date(session.scheduledDate).toISOString().split('T')[0];
        return sessionDate === date;
      });
    return sessions.map(session => this.enrichSession(session)).filter(Boolean) as SessionWithDetails[];
  }

  async getSessionsByPatient(patientId: string): Promise<SessionWithDetails[]> {
    const sessions = Array.from(this.sessions.values())
      .filter(session => session.patientId === patientId);
    return sessions.map(session => this.enrichSession(session)).filter(Boolean) as SessionWithDetails[];
  }

  async createSession(insertSession: InsertSession): Promise<Session> {
    const session: Session = { 
      ...insertSession, 
      id: randomUUID(),
      createdAt: new Date(),
      status: insertSession.status ?? "scheduled",
      notes: insertSession.notes ?? null,
      specialInstructions: insertSession.specialInstructions ?? null
    };
    this.sessions.set(session.id, session);
    return session;
  }

  async updateSession(id: string, updates: Partial<InsertSession>): Promise<Session | undefined> {
    const session = this.sessions.get(id);
    if (!session) return undefined;
    
    const updatedSession = { ...session, ...updates };
    this.sessions.set(id, updatedSession);
    return updatedSession;
  }

  async checkScheduleConflict(practitionerId: string, scheduledDate: Date, duration: number, excludeId?: string): Promise<boolean> {
    const sessions = Array.from(this.sessions.values())
      .filter(session => 
        session.practitionerId === practitionerId &&
        session.id !== excludeId &&
        session.status !== 'cancelled'
      );

    const newSessionStart = scheduledDate.getTime();
    const newSessionEnd = newSessionStart + (duration * 60 * 1000);

    return sessions.some(session => {
      const existingStart = new Date(session.scheduledDate).getTime();
      const existingEnd = existingStart + (session.duration * 60 * 1000);
      
      return (newSessionStart < existingEnd && newSessionEnd > existingStart);
    });
  }

  async getTreatmentPlans(): Promise<TreatmentPlan[]> {
    return Array.from(this.treatmentPlans.values());
  }

  async getTreatmentPlansByPatient(patientId: string): Promise<TreatmentPlan[]> {
    return Array.from(this.treatmentPlans.values())
      .filter(plan => plan.patientId === patientId);
  }

  async createTreatmentPlan(insertPlan: InsertTreatmentPlan): Promise<TreatmentPlan> {
    const plan: TreatmentPlan = { 
      ...insertPlan, 
      id: randomUUID(),
      description: insertPlan.description ?? null,
      completedSessions: insertPlan.completedSessions ?? 0,
      endDate: insertPlan.endDate ?? null,
      isActive: insertPlan.isActive ?? true
    };
    this.treatmentPlans.set(plan.id, plan);
    return plan;
  }

  async updateTreatmentPlan(id: string, updates: Partial<InsertTreatmentPlan>): Promise<TreatmentPlan | undefined> {
    const plan = this.treatmentPlans.get(id);
    if (!plan) return undefined;
    
    const updatedPlan = { ...plan, ...updates };
    this.treatmentPlans.set(id, updatedPlan);
    return updatedPlan;
  }

  async getFeedback(): Promise<FeedbackWithDetails[]> {
    const feedbacks = Array.from(this.feedbacks.values());
    return feedbacks.map(feedback => this.enrichFeedback(feedback)).filter(Boolean) as FeedbackWithDetails[];
  }

  async getFeedbackBySession(sessionId: string): Promise<Feedback[]> {
    return Array.from(this.feedbacks.values())
      .filter(feedback => feedback.sessionId === sessionId);
  }

  async createFeedback(insertFeedback: InsertFeedback): Promise<Feedback> {
    const feedback: Feedback = { 
      ...insertFeedback, 
      id: randomUUID(),
      createdAt: new Date(),
      comment: insertFeedback.comment ?? null,
      mood: insertFeedback.mood ?? null,
      symptoms: insertFeedback.symptoms ?? null,
      sideEffects: insertFeedback.sideEffects ?? null
    };
    this.feedbacks.set(feedback.id, feedback);
    return feedback;
  }

  async getNotifications(userId: string): Promise<Notification[]> {
    return Array.from(this.notifications.values())
      .filter(notification => notification.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createNotification(insertNotification: InsertNotification): Promise<Notification> {
    const notification: Notification = { 
      ...insertNotification, 
      id: randomUUID(),
      createdAt: new Date(),
      isRead: insertNotification.isRead ?? false,
      scheduledFor: insertNotification.scheduledFor ?? null
    };
    this.notifications.set(notification.id, notification);
    return notification;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    const notification = this.notifications.get(id);
    if (notification) {
      this.notifications.set(id, { ...notification, isRead: true });
    }
  }

  async getPatientsWithProgress(): Promise<PatientWithProgress[]> {
    const patients = Array.from(this.patients.values());
    const treatmentPlans = Array.from(this.treatmentPlans.values());
    
    return patients.map(patient => {
      const activePlan = treatmentPlans.find(plan => 
        plan.patientId === patient.id && plan.isActive
      );
      
      const completionPercentage = activePlan 
        ? Math.round((activePlan.completedSessions / activePlan.totalSessions) * 100)
        : 0;

      return {
        ...patient,
        activeTreatmentPlan: activePlan,
        completionPercentage
      };
    });
  }

  async getSessionStats(practitionerId: string): Promise<{ todaySessions: number; activePatients: number }> {
    const today = new Date().toISOString().split('T')[0];
    const sessions = Array.from(this.sessions.values());
    
    const todaySessions = sessions.filter(session => {
      const sessionDate = new Date(session.scheduledDate).toISOString().split('T')[0];
      return sessionDate === today && session.practitionerId === practitionerId;
    }).length;

    const uniquePatients = new Set(
      sessions
        .filter(session => session.practitionerId === practitionerId)
        .map(session => session.patientId)
    );
    
    return {
      todaySessions,
      activePatients: uniquePatients.size
    };
  }

  private enrichSession(session: Session): SessionWithDetails | null {
    const patient = this.patients.get(session.patientId);
    const therapyType = this.therapyTypes.get(session.therapyTypeId);
    const practitioner = this.users.get(session.practitionerId);

    if (!patient || !therapyType || !practitioner) return null;

    return {
      ...session,
      patient,
      therapyType,
      practitioner
    };
  }

  private enrichFeedback(feedback: Feedback): FeedbackWithDetails | null {
    const patient = this.patients.get(feedback.patientId);
    const session = this.sessions.get(feedback.sessionId);
    
    if (!patient || !session) return null;
    
    const sessionWithDetails = this.enrichSession(session);
    if (!sessionWithDetails) return null;

    return {
      ...feedback,
      patient,
      session: sessionWithDetails
    };
  }
}

export const storage = new MemStorage();
