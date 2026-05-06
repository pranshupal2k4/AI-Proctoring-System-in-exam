import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";
import { Badge } from "./ui/badge";
import { 
  Search, MessageCircle, Phone, Mail, Book, Video, 
  Download, ExternalLink, CheckCircle, Clock, AlertTriangle,
  Users, Shield, Camera, Monitor, Brain, Headphones
} from "lucide-react";

interface HelpSupportProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function HelpSupport({ user, onNavigate }: HelpSupportProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "",
    priority: "",
    description: ""
  });

  const faqCategories = [
    { id: "all", name: "All Topics", count: 24 },
    { id: "getting-started", name: "Getting Started", count: 8 },
    { id: "exams", name: "Taking Exams", count: 6 },
    { id: "technical", name: "Technical Issues", count: 5 },
    { id: "proctoring", name: "AI Proctoring", count: 5 }
  ];

  const faqs = [
    {
      id: 1,
      category: "getting-started",
      question: "How do I prepare for a proctored exam?",
      answer: "To prepare for a proctored exam: 1) Run a system check 24 hours before, 2) Ensure you have a stable internet connection (minimum 5 Mbps), 3) Set up in a quiet, well-lit room, 4) Have a government-issued photo ID ready, 5) Remove any unauthorized materials from your workspace."
    },
    {
      id: 2,
      category: "technical",
      question: "What should I do if my camera isn't working?",
      answer: "If your camera isn't working: 1) Check that your browser has camera permissions enabled, 2) Close other applications that might be using the camera, 3) Try refreshing the page, 4) Update your browser to the latest version, 5) Contact technical support if the issue persists."
    },
    {
      id: 3,
      category: "proctoring",
      question: "What behaviors will trigger alerts during proctoring?",
      answer: "Behaviors that may trigger alerts include: Looking away from the screen for extended periods, multiple faces detected in the camera view, loud noises or talking, attempting to switch browser tabs or applications, covering the camera, and leaving the camera view entirely."
    },
    {
      id: 4,
      category: "exams",
      question: "Can I take breaks during a proctored exam?",
      answer: "Break policies vary by exam. Some exams allow scheduled breaks, while others require continuous monitoring. Check your exam instructions or contact your instructor for specific break policies. If breaks are allowed, you'll need to remain visible to the camera."
    },
    {
      id: 5,
      category: "technical",
      question: "What browsers are supported for proctored exams?",
      answer: "Supported browsers include: Google Chrome (recommended), Mozilla Firefox, Microsoft Edge, and Safari. Make sure you're using the latest version of your browser. Chrome is recommended for the best experience with our proctoring technology."
    },
    {
      id: 6,
      category: "proctoring",
      question: "How does the AI face recognition work?",
      answer: "Our AI uses advanced facial recognition to verify your identity at the start of the exam and monitor for suspicious behavior. It detects multiple faces, extended periods of looking away, and other unusual activities. The system is trained to minimize false positives while maintaining security."
    }
  ];

  const tutorials = [
    {
      title: "Getting Started with ExamGuard Pro",
      description: "Complete guide for first-time users",
      duration: "8 min",
      type: "video",
      difficulty: "Beginner"
    },
    {
      title: "Running Your First System Check",
      description: "Step-by-step system verification process",
      duration: "5 min",
      type: "video",
      difficulty: "Beginner"
    },
    {
      title: "Understanding AI Proctoring Alerts",
      description: "What triggers alerts and how to avoid them",
      duration: "6 min",
      type: "video",
      difficulty: "Intermediate"
    },
    {
      title: "Troubleshooting Common Issues",
      description: "Solutions for technical problems",
      duration: "10 min",
      type: "guide",
      difficulty: "Intermediate"
    }
  ];

  const resources = [
    {
      title: "Student Handbook",
      description: "Complete guide to using ExamGuard Pro",
      type: "PDF",
      size: "2.3 MB"
    },
    {
      title: "Technical Requirements",
      description: "System requirements and compatibility",
      type: "PDF",
      size: "1.1 MB"
    },
    {
      title: "Privacy Policy",
      description: "How we protect your data and privacy",
      type: "Web Page",
      size: ""
    },
    {
      title: "Accessibility Guide",
      description: "Accessibility features and accommodations",
      type: "PDF",
      size: "1.8 MB"
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const submitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Support ticket submitted successfully! You'll receive a response within 24 hours.");
    setTicketForm({ subject: "", category: "", priority: "", description: "" });
  };

  const updateTicketForm = (field: string, value: string) => {
    setTicketForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">Help & Support</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to your questions or get in touch with our support team
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <MessageCircle className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-1">Live Chat</h3>
              <p className="text-sm text-muted-foreground">Chat with support</p>
              <Badge variant="outline" className="mt-2">Available 24/7</Badge>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Phone className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1">Phone Support</h3>
              <p className="text-sm text-muted-foreground">Call us directly</p>
              <Badge variant="outline" className="mt-2">Mon-Fri 9AM-6PM</Badge>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Mail className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-1">Email Support</h3>
              <p className="text-sm text-muted-foreground">Send us a message</p>
              <Badge variant="outline" className="mt-2">Response in 24hrs</Badge>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="mb-1">System Check</h3>
              <p className="text-sm text-muted-foreground">Test your setup</p>
              <Button size="sm" className="mt-2" onClick={() => onNavigate('system-check')}>
                Run Check
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* FAQ Section */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Book className="w-5 h-5 mr-2" />
                  Frequently Asked Questions
                </CardTitle>
                <CardDescription>Find quick answers to common questions</CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filter */}
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search FAQs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {faqCategories.map((category) => (
                        <SelectItem key={category.id} value={category.id}>
                          {category.name} ({category.count})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* FAQ List */}
                <Accordion type="single" collapsible>
                  {filteredFaqs.map((faq) => (
                    <AccordionItem key={faq.id} value={`faq-${faq.id}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>

                {filteredFaqs.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Search className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No FAQs found matching your search criteria.</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Video Tutorials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Video className="w-5 h-5 mr-2" />
                  Video Tutorials
                </CardTitle>
                <CardDescription>Step-by-step video guides</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tutorials.map((tutorial, index) => (
                    <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-3">
                          <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            {tutorial.type === 'video' ? (
                              <Video className="w-5 h-5 text-red-600" />
                            ) : (
                              <Book className="w-5 h-5 text-red-600" />
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium mb-1">{tutorial.title}</h4>
                            <p className="text-sm text-muted-foreground mb-2">{tutorial.description}</p>
                            <div className="flex items-center space-x-2">
                              <Badge variant="outline">{tutorial.duration}</Badge>
                              <Badge variant="outline">{tutorial.difficulty}</Badge>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Submit Ticket */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Submit a Support Ticket
                </CardTitle>
                <CardDescription>Can't find what you're looking for? Contact our support team</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitTicket} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={ticketForm.subject}
                        onChange={(e) => updateTicketForm('subject', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select value={ticketForm.category} onValueChange={(value) => updateTicketForm('category', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="technical">Technical Issue</SelectItem>
                          <SelectItem value="account">Account Problem</SelectItem>
                          <SelectItem value="exam">Exam Related</SelectItem>
                          <SelectItem value="billing">Billing Question</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select value={ticketForm.priority} onValueChange={(value) => updateTicketForm('priority', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      rows={4}
                      placeholder="Please describe your issue in detail..."
                      value={ticketForm.description}
                      onChange={(e) => updateTicketForm('description', e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full">
                    Submit Ticket
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Phone Support</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                    <p className="text-xs text-muted-foreground">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email Support</p>
                    <p className="text-sm text-muted-foreground">support@examguardpro.com</p>
                    <p className="text-xs text-muted-foreground">Response within 24 hours</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Live Chat</p>
                    <p className="text-sm text-muted-foreground">Available 24/7</p>
                    <Badge variant="outline" className="mt-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-1" />
                      Online
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Resources */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Download className="w-5 h-5 mr-2" />
                  Resources
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {resources.map((resource, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer">
                    <div>
                      <p className="font-medium text-sm">{resource.title}</p>
                      <p className="text-xs text-muted-foreground">{resource.description}</p>
                      {resource.size && (
                        <p className="text-xs text-muted-foreground">{resource.type} • {resource.size}</p>
                      )}
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* System Status */}
            <Card>
              <CardHeader>
                <CardTitle>System Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Proctoring System</span>
                  <Badge variant="outline" className="bg-green-50 border-green-200 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Video Processing</span>
                  <Badge variant="outline" className="bg-green-50 border-green-200 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Authentication</span>
                  <Badge variant="outline" className="bg-green-50 border-green-200 text-green-800">
                    <CheckCircle className="w-3 h-3 mr-1" />
                    Operational
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Database</span>
                  <Badge variant="outline" className="bg-yellow-50 border-yellow-200 text-yellow-800">
                    <Clock className="w-3 h-3 mr-1" />
                    Maintenance
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}