import { useQuery } from "@tanstack/react-query";
import { User, Phone, Mail, Calendar, Shield, Edit, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import type { Patient } from "@shared/schema";

export default function PatientProfile() {
  const { data: currentPatient } = useQuery<Patient>({
    queryKey: ["/api/current-patient"],
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground" data-testid="profile-title">
          My Profile
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage your personal information and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile Overview */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center" data-testid="personal-info-title">
                <User className="w-5 h-5 mr-2" />
                Personal Information
              </CardTitle>
              <Button variant="outline" size="sm" data-testid="button-edit-profile">
                <Edit className="w-4 h-4 mr-2" />
                Edit
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {currentPatient && (
              <>
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-2xl font-semibold">
                    {currentPatient.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground" data-testid="patient-name">
                      {currentPatient.name}
                    </h3>
                    <p className="text-muted-foreground">Panchakarma Patient</p>
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Email</p>
                        <p className="font-medium" data-testid="patient-email">{currentPatient.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Phone className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Phone</p>
                        <p className="font-medium" data-testid="patient-phone">{currentPatient.phone}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm text-muted-foreground">Date of Birth</p>
                        <p className="font-medium" data-testid="patient-dob">
                          {new Date(currentPatient.dateOfBirth).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Address</p>
                      <p className="font-medium" data-testid="patient-address">{currentPatient.address}</p>
                    </div>
                  </div>
                </div>

                {currentPatient.medicalHistory && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Medical History</h4>
                      <p className="text-muted-foreground" data-testid="patient-medical-history">
                        {currentPatient.medicalHistory}
                      </p>
                    </div>
                  </>
                )}

                {currentPatient.emergencyContact && (
                  <>
                    <Separator />
                    <div>
                      <h4 className="font-medium text-foreground mb-3">Emergency Contact</h4>
                      <div className="bg-muted/20 rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-muted-foreground">Name</p>
                            <p className="font-medium" data-testid="emergency-contact-name">
                              {currentPatient.emergencyContact.name}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">Phone</p>
                            <p className="font-medium" data-testid="emergency-contact-phone">
                              {currentPatient.emergencyContact.phone}
                            </p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-sm text-muted-foreground">Relationship</p>
                            <p className="font-medium" data-testid="emergency-contact-relationship">
                              {currentPatient.emergencyContact.relationship}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </CardContent>
        </Card>

        {/* Settings & Preferences */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center" data-testid="notification-settings-title">
                <Bell className="w-5 h-5 mr-2" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Appointment Reminders</p>
                  <p className="text-sm text-muted-foreground">Get notified about upcoming sessions</p>
                </div>
                <Switch defaultChecked data-testid="switch-appointment-reminders" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Treatment Progress</p>
                  <p className="text-sm text-muted-foreground">Weekly progress updates</p>
                </div>
                <Switch defaultChecked data-testid="switch-progress-updates" />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Feedback Requests</p>
                  <p className="text-sm text-muted-foreground">Post-session feedback forms</p>
                </div>
                <Switch defaultChecked data-testid="switch-feedback-requests" />
              </div>

              <Separator />

              <div>
                <p className="font-medium mb-3">Notification Method</p>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">In-app notifications</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" defaultChecked className="rounded" />
                    <span className="text-sm">Email notifications</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="checkbox" className="rounded" />
                    <span className="text-sm">SMS notifications</span>
                  </label>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center" data-testid="privacy-title">
                <Shield className="w-5 h-5 mr-2" />
                Privacy & Security
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Data Privacy</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Your health data is processed securely and used only for your treatment and care coordination.
                </p>
                <Button variant="outline" size="sm" data-testid="button-privacy-policy">
                  View Privacy Policy
                </Button>
              </div>

              <Separator />

              <div>
                <h4 className="font-medium mb-2">Account Security</h4>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-change-password">
                    Change Password
                  </Button>
                  <Button variant="outline" size="sm" className="w-full" data-testid="button-download-data">
                    Download My Data
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}