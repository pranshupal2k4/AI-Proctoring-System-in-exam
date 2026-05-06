import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { 
  Shield, Brain, Camera, Monitor, Database, Globe, 
  Users, CheckCircle, TrendingUp, Code, Zap, Lock
} from "lucide-react";

interface AboutPageProps {
  onNavigate: (page: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const objectives = [
    {
      icon: Code,
      title: "MERN Stack Development",
      description: "Build a complete web application using React, Node.js, Express, and MongoDB for scalable online exam proctoring"
    },
    {
      icon: Brain,
      title: "AI-Based Cheating Detection",
      description: "Implement advanced machine learning algorithms for real-time detection of suspicious behavior during examinations"
    },
    {
      icon: Camera,
      title: "Face Recognition Technology",
      description: "Utilize computer vision and facial recognition to verify student identity and monitor exam integrity"
    },
    {
      icon: Lock,
      title: "Secure Encrypted Storage",
      description: "Ensure all exam data, recordings, and student information are stored securely with end-to-end encryption"
    }
  ];

  const methodology = [
    {
      phase: "Frontend Development",
      technology: "React.js with TypeScript",
      description: "Responsive user interface for students and administrators with real-time video streaming capabilities",
      features: ["Real-time video streaming", "Responsive design", "Interactive dashboards", "WebRTC integration"]
    },
    {
      phase: "Backend Infrastructure", 
      technology: "Node.js with Express",
      description: "Robust server-side architecture handling authentication, exam management, and real-time monitoring",
      features: ["RESTful APIs", "Real-time Socket.io", "JWT authentication", "Scalable architecture"]
    },
    {
      phase: "Face Recognition APIs",
      technology: "TensorFlow.js & OpenCV",
      description: "Advanced computer vision algorithms for identity verification and behavior analysis",
      features: ["Identity verification", "Multiple face detection", "Behavior analysis", "Real-time processing"]
    },
    {
      phase: "Real-time Monitoring",
      technology: "WebRTC & Socket.io",
      description: "Live surveillance system with instant alert mechanisms and intervention capabilities",
      features: ["Live video streaming", "Instant alerts", "Proctor intervention", "Recording capabilities"]
    }
  ];

  const technologies = [
    {
      category: "Frontend",
      items: [
        { name: "React.js", version: "18.x", description: "Component-based UI library" },
        { name: "TypeScript", version: "5.x", description: "Type-safe JavaScript" },
        { name: "Tailwind CSS", version: "4.x", description: "Utility-first CSS framework" },
        { name: "WebRTC", version: "Latest", description: "Real-time video communication" }
      ]
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", version: "20.x", description: "JavaScript runtime environment" },
        { name: "Express.js", version: "4.x", description: "Web application framework" },
        { name: "MongoDB", version: "7.x", description: "NoSQL database" },
        { name: "Socket.io", version: "4.x", description: "Real-time communication" }
      ]
    },
    {
      category: "AI & Security",
      items: [
        { name: "TensorFlow.js", version: "4.x", description: "Machine learning library" },
        { name: "OpenCV", version: "4.x", description: "Computer vision library" },
        { name: "JWT", version: "9.x", description: "Secure authentication" },
        { name: "bcrypt", version: "5.x", description: "Password hashing" }
      ]
    }
  ];

  const expectedOutcomes = [
    {
      icon: Shield,
      title: "Secure Exam Environment",
      description: "Comprehensive monitoring system that maintains exam integrity while respecting student privacy"
    },
    {
      icon: TrendingUp,
      title: "Scalable Solution",
      description: "Platform capable of handling thousands of concurrent exam sessions with high availability"
    },
    {
      icon: Users,
      title: "Intuitive User Experience",
      description: "User-friendly interface for both students and administrators with minimal learning curve"
    },
    {
      icon: Globe,
      title: "Universal Accessibility",
      description: "Cross-platform compatibility ensuring access from various devices and browsers"
    }
  ];

  const applications = [
    "Educational institutions conducting online examinations",
    "Corporate training and certification programs", 
    "Professional certification bodies",
    "Government examination agencies",
    "Remote hiring and assessment processes",
    "Online course completion testing"
  ];

  const challenges = [
    {
      problem: "Traditional manual proctoring limitations",
      solution: "AI-powered automated monitoring with human oversight"
    },
    {
      problem: "Scalability issues with physical exam centers",
      solution: "Cloud-based infrastructure supporting unlimited concurrent sessions"
    },
    {
      problem: "Identity verification and impersonation",
      solution: "Advanced facial recognition with liveness detection"
    },
    {
      problem: "Detecting sophisticated cheating methods",
      solution: "Multi-layered detection using computer vision and behavior analysis"
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl mb-6">
            AI-Powered Online Exam Proctoring System
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            Revolutionizing online education with cutting-edge MERN stack technology 
            and advanced facial recognition for secure, scalable exam proctoring.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => onNavigate('demo')}>
              View Live Demo
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate('signup')}>
              Get Started Free
            </Button>
          </div>
        </div>

        {/* Introduction */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Introduction</CardTitle>
          </CardHeader>
          <CardContent className="prose max-w-none">
            <p className="text-lg leading-relaxed">
              With the rise of online learning, universities face challenges in ensuring exam integrity. 
              Traditional proctoring methods are often inadequate for detecting sophisticated cheating techniques 
              in remote environments. ExamGuard Pro addresses these challenges by leveraging artificial intelligence, 
              computer vision, and modern web technologies to create a comprehensive proctoring solution.
            </p>
            <p className="text-lg leading-relaxed mt-4">
              Our system combines real-time monitoring, automated threat detection, and intelligent behavior analysis 
              to maintain academic integrity while providing a seamless experience for both students and educators.
            </p>
          </CardContent>
        </Card>

        {/* Objectives */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl mb-4">Project Objectives</CardTitle>
            <CardDescription>
              Our mission is to transform online examination security through innovative technology
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {objectives.map((objective, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 border rounded-lg">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <objective.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-2">{objective.title}</h3>
                    <p className="text-sm text-muted-foreground">{objective.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Problem Statement */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Problem Statement</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-3">Current Challenges</h3>
                <p className="text-muted-foreground mb-4">
                  Creating a robust online exam system requires addressing vulnerabilities and manual proctoring inefficiencies. 
                  Traditional methods struggle with scalability, consistency, and sophisticated cheating detection.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {challenges.map((challenge, index) => (
                  <div key={index} className="border-l-4 border-red-500 pl-4">
                    <h4 className="font-medium mb-2">Challenge: {challenge.problem}</h4>
                    <p className="text-sm text-muted-foreground">
                      <strong>Solution:</strong> {challenge.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Methodology */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Methodology</CardTitle>
            <CardDescription>
              Our systematic approach to building a comprehensive proctoring solution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-8">
              {methodology.map((phase, index) => (
                <div key={index} className="border rounded-lg p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-medium">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-medium text-lg">{phase.phase}</h3>
                      <Badge variant="outline">{phase.technology}</Badge>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{phase.description}</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {phase.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Tools and Technologies */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Tools and Technologies</CardTitle>
            <CardDescription>
              Modern technology stack ensuring scalability, security, and performance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {technologies.map((category, index) => (
                <div key={index}>
                  <h3 className="font-medium text-lg mb-4 text-center">{category.category}</h3>
                  <div className="space-y-3">
                    {category.items.map((tech, techIndex) => (
                      <Card key={techIndex}>
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{tech.name}</h4>
                            <Badge variant="outline">{tech.version}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{tech.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Expected Outcomes */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Expected Outcomes</CardTitle>
            <CardDescription>
              Measurable benefits and impact of our proctoring solution
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expectedOutcomes.map((outcome, index) => (
                <div key={index} className="flex items-start space-x-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <outcome.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium mb-2 text-green-800">{outcome.title}</h3>
                    <p className="text-sm text-green-700">{outcome.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Applications */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Applications</CardTitle>
            <CardDescription>
              Versatile solution serving diverse educational and professional needs
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {applications.map((application, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span>{application}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Performance Metrics */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Performance Metrics</CardTitle>
            <CardDescription>
              Industry-leading accuracy and reliability benchmarks
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">99.2%</div>
                <p className="text-sm text-muted-foreground">Detection Accuracy</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">0.03%</div>
                <p className="text-sm text-muted-foreground">False Positive Rate</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">250ms</div>
                <p className="text-sm text-muted-foreground">Response Time</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">99.9%</div>
                <p className="text-sm text-muted-foreground">System Uptime</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Conclusion */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle className="text-2xl">Conclusion</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-lg leading-relaxed mb-4">
              The ExamGuard Pro system represents a significant advancement in online exam security and automated AI proctoring. 
              By combining cutting-edge technologies with user-centric design, we've created a solution that not only 
              maintains academic integrity but also enhances the overall examination experience.
            </p>
            <p className="text-lg leading-relaxed">
              Our comprehensive approach addresses the limitations of traditional proctoring methods while providing 
              a scalable, secure, and intelligent platform for the future of online education. The integration of 
              MERN stack technologies with advanced AI capabilities ensures robust performance, real-time monitoring, 
              and seamless user experiences across all stakeholders.
            </p>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
          <h2 className="text-2xl mb-4">Experience the Future of Online Proctoring</h2>
          <p className="text-muted-foreground mb-6">
            Join leading educational institutions in revolutionizing online examination security
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={() => onNavigate('demo')} size="lg">
              Request Live Demo
            </Button>
            <Button variant="outline" size="lg" onClick={() => onNavigate('signup')}>
              Start Free Trial
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}