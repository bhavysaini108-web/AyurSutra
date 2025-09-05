import { Phone, Mail, MessageCircle, Book, HelpCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Support() {
  const faqs = [
    {
      question: "How do I prepare for my Panchakarma session?",
      answer: "Follow the pre-session instructions provided with your appointment. Generally, avoid heavy meals 2 hours before treatment, wear comfortable clothing, and follow any specific dietary guidelines given by your practitioner."
    },
    {
      question: "What should I expect during my first Panchakarma treatment?",
      answer: "Your first session will include a consultation with the practitioner to understand your health goals. The treatment will be gentle and customized to your needs. You may feel relaxed and slightly drowsy afterwards, which is normal."
    },
    {
      question: "How can I reschedule or cancel my appointment?",
      answer: "You can reschedule or cancel appointments up to 24 hours in advance through the 'My Appointments' section or by contacting our support team directly."
    },
    {
      question: "What if I experience side effects after treatment?",
      answer: "Mild side effects like drowsiness or temporary detox symptoms are normal. However, if you experience any concerning symptoms, please contact your practitioner immediately or use our emergency contact information."
    },
    {
      question: "How do I track my treatment progress?",
      answer: "Visit the 'My Progress' section to view your treatment completion, session history, and wellness improvements. We also encourage you to provide feedback after each session to help track your journey."
    },
    {
      question: "What payment methods are accepted?",
      answer: "We accept all major credit cards, debit cards, and digital payment methods. Payment is typically due at the time of booking or before your session."
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground" data-testid="support-title">
          Help & Support
        </h1>
        <p className="text-muted-foreground mt-2">
          We're here to help you with your Panchakarma journey
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Options */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle data-testid="contact-title">Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer" data-testid="contact-phone">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Call Us</p>
                  <p className="text-sm text-muted-foreground">+91 9876543210</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer" data-testid="contact-email">
                <Mail className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Email Support</p>
                  <p className="text-sm text-muted-foreground">support@panchakarmacare.com</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-3 border border-border rounded-lg hover:bg-muted/20 transition-colors cursor-pointer" data-testid="contact-chat">
                <MessageCircle className="w-5 h-5 text-primary" />
                <div>
                  <p className="font-medium">Live Chat</p>
                  <p className="text-sm text-muted-foreground">Available 9 AM - 7 PM</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle data-testid="sih-contact-title">SIH 2025 Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-medium text-foreground">Phone</p>
                <p className="text-sm text-muted-foreground">011 2958 1239/40/41</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Email</p>
                <p className="text-sm text-muted-foreground">sih@aicte-india.org</p>
                <p className="text-sm text-muted-foreground">hackathon@aicte-india.org</p>
              </div>
              <div>
                <p className="font-medium text-foreground">Website</p>
                <p className="text-sm text-muted-foreground">sih.gov.in</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle data-testid="resources-title">Helpful Resources</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="ghost" className="w-full justify-start" data-testid="button-therapy-guide">
                <Book className="w-4 h-4 mr-3" />
                Therapy Guide
              </Button>
              <Button variant="ghost" className="w-full justify-start" data-testid="button-preparation-tips">
                <FileText className="w-4 h-4 mr-3" />
                Preparation Tips
              </Button>
              <Button variant="ghost" className="w-full justify-start" data-testid="button-wellness-articles">
                <HelpCircle className="w-4 h-4 mr-3" />
                Wellness Articles
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Section */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle data-testid="faq-title">Frequently Asked Questions</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`} data-testid={`faq-${index}`}>
                    <AccordionTrigger className="text-left">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          {/* Emergency Information */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-destructive" data-testid="emergency-title">Emergency Information</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-destructive/5 border border-destructive/20 rounded-lg p-4">
                <h4 className="font-medium text-destructive mb-2">In case of medical emergency:</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  If you experience severe side effects or medical issues related to your treatment, please:
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 mb-4">
                  <li>• Call emergency services: 108 (India)</li>
                  <li>• Contact your practitioner immediately</li>
                  <li>• Visit the nearest hospital emergency room</li>
                </ul>
                <div className="flex space-x-3">
                  <Button variant="destructive" size="sm" data-testid="button-emergency-contact">
                    Emergency Contact
                  </Button>
                  <Button variant="outline" size="sm" data-testid="button-practitioner-contact">
                    Contact Practitioner
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Feedback */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle data-testid="feedback-support-title">Help Us Improve</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Your feedback helps us improve our platform and services. Let us know about your experience or suggest new features.
              </p>
              <div className="flex space-x-3">
                <Button data-testid="button-submit-feedback">
                  Submit Feedback
                </Button>
                <Button variant="outline" data-testid="button-feature-request">
                  Feature Request
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}