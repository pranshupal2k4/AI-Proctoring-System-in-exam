import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Play, Shield, Camera, Monitor, Brain, Users, CheckCircle, 
  Calendar, Clock, Mail, Phone, Building, ArrowRight 
} from "lucide-react";

interface ExamDemoProps {
  onNavigate: (page: string) => void;
}

export function ExamDemo({ onNavigate }: ExamDemoProps) {
  const [demoForm, setDemoForm] = useState({
    name: "",
    email: "",
    institution: "",
    role: "",
    phone: "",
    studentCount: "",
    message: ""
  });

  const [demoScheduled, setDemoScheduled] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDemoScheduled(true);
  };

  const updateField = (field: string, value: string) => {
    setDemoForm(prev => ({ ...prev, [field]: value }));
  };

  const demoFeatures = [
    {
      title: "Live AI Monitoring",
      description: "See real-time face detection and behavior analysis in action",
      icon: Camera,
      duration: "5 minutes"
    },
    {
      title: "Exam Creation Workflow",
      description: "Complete walkthrough of creating and configuring a proctored exam",
      icon: Shield,
      duration: "10 minutes"
    },
    {
      title: "Student Experience",
      description: "Experience the exam flow from a student's perspective",
      icon: Users,
      duration: "8 minutes"
    },
    {
      title: "Admin Dashboard",
      description: "Explore monitoring tools and analytics capabilities",
      icon: Monitor,
      duration: "7 minutes"
    }
  ];

  const integrationOptions = [
    { name: "Canvas LMS", status: "Available", type: "LMS" },
    { name: "Blackboard", status: "Available", type: "LMS" },
    { name: "Moodle", status: "Available", type: "LMS" },
    { name: "Google Classroom", status: "Beta", type: "LMS" },
    { name: "Banner SIS", status: "Available", type: "SIS" },
    { name: "PeopleSoft", status: "Available", type: "SIS" },
    { name: "SAML SSO", status: "Available", type: "Auth" },
    { name: "OAuth 2.0", status: "Available", type: "Auth" }
  ];

  if (demoScheduled) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-green-50 to-blue-50">
        <Card className="w-full max-w-2xl text-center">
          <CardContent className="p-12">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-3xl mb-4">Demo Request Submitted!</h1>
            <p className="text-xl text-muted-foreground mb-6">
              Thank you for your interest in ExamGuard Pro. Our team will contact you within 24 hours to schedule your personalized demonstration.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-6">
              <h3 className="font-medium text-blue-800 mb-3">What to Expect:</h3>
              <ul className="text-left text-blue-700 space-y-2">
                <li>• 30-minute personalized demo session</li>
                <li>• Live AI proctoring demonstration</li>
                <li>• Q&A with our technical experts</li>
                <li>• Custom pricing and implementation timeline</li>
                <li>• Free 30-day trial setup</li>
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => onNavigate('landing')} variant="outline">
                Return to Home
              </Button>
              <Button onClick={() => onNavigate('signup')}>
                Start Free Trial
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">See ExamGuard Pro in Action</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience our AI-powered proctoring system with a personalized demo. 
            See how we can transform your online examination process.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Demo Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Request Your Demo
                </CardTitle>
                <CardDescription>
                  Fill out the form below and we'll schedule a personalized demonstration
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={demoForm.name}
                        onChange={(e) => updateField('name', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={demoForm.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="institution">Institution/Organization *</Label>
                      <Input
                        id="institution"
                        value={demoForm.institution}
                        onChange={(e) => updateField('institution', e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="role">Your Role *</Label>
                      <Input
                        id="role"
                        placeholder="e.g., IT Director, Academic Administrator"
                        value={demoForm.role}
                        onChange={(e) => updateField('role', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={demoForm.phone}
                        onChange={(e) => updateField('phone', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="studentCount">Number of Students</Label>
                      <Input
                        id="studentCount"
                        placeholder="e.g., 500, 1000+"
                        value={demoForm.studentCount}
                        onChange={(e) => updateField('studentCount', e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="message">Additional Information</Label>
                    <Textarea
                      id="message"
                      rows={3}
                      placeholder="Tell us about your specific requirements or questions..."
                      value={demoForm.message}
                      onChange={(e) => updateField('message', e.target.value)}
                    />
                  </div>

                  <Button type="submit" size="lg" className="w-full">
                    <Play className="w-5 h-5 mr-2" />
                    Request Demo
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Demo Details */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Demo Highlights</CardTitle>
                <CardDescription>What you'll see in your personalized session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {demoFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">{feature.title}</h4>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                      <Badge variant="outline" className="mt-1">
                        <Clock className="w-3 h-3 mr-1" />
                        {feature.duration}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Prefer to speak with us directly?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">sales@examguardpro.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Building className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Business Hours</p>
                    <p className="text-sm text-muted-foreground">Mon-Fri, 9AM-6PM EST</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Integration Options */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Integration Capabilities</CardTitle>
            <CardDescription>ExamGuard Pro seamlessly integrates with your existing systems</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="lms">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="lms">Learning Management</TabsTrigger>
                <TabsTrigger value="sis">Student Information</TabsTrigger>
                <TabsTrigger value="auth">Authentication</TabsTrigger>
              </TabsList>
              
              <TabsContent value="lms" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {integrationOptions.filter(opt => opt.type === 'LMS').map((integration, index) => (
                    <Card key={index} className="text-center">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">{integration.name}</h4>
                        <Badge variant={integration.status === 'Available' ? 'default' : 'secondary'}>
                          {integration.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="sis" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {integrationOptions.filter(opt => opt.type === 'SIS').map((integration, index) => (
                    <Card key={index} className="text-center">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">{integration.name}</h4>
                        <Badge variant={integration.status === 'Available' ? 'default' : 'secondary'}>
                          {integration.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
              
              <TabsContent value="auth" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {integrationOptions.filter(opt => opt.type === 'Auth').map((integration, index) => (
                    <Card key={index} className="text-center">
                      <CardContent className="p-4">
                        <h4 className="font-medium mb-2">{integration.name}</h4>
                        <Badge variant={integration.status === 'Available' ? 'default' : 'secondary'}>
                          {integration.status}
                        </Badge>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Technical Specifications */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Technical Specifications</CardTitle>
            <CardDescription>Built with modern technology stack for scalability and performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h4 className="font-medium mb-3">Frontend</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• React.js with TypeScript</li>
                  <li>• Tailwind CSS</li>
                  <li>• WebRTC for video streaming</li>
                  <li>• Real-time Socket.io</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">Backend</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Node.js with Express</li>
                  <li>• MongoDB database</li>
                  <li>• JWT authentication</li>
                  <li>• RESTful APIs</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">AI & Detection</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• TensorFlow.js</li>
                  <li>• OpenCV face recognition</li>
                  <li>• Machine learning models</li>
                  <li>• Real-time processing</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium mb-3">Security</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• AES-256 encryption</li>
                  <li>• FERPA & GDPR compliant</li>
                  <li>• Secure cloud storage</li>
                  <li>• Data retention policies</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-12 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h2 className="text-2xl mb-4">Ready to Get Started?</h2>
          <p className="text-muted-foreground mb-6">
            Join over 250 institutions already using ExamGuard Pro for secure online examinations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('signup')} size="lg">
              Start Free Trial
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate('landing')}>
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}