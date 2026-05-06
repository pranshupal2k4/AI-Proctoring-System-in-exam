import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Shield,
  Eye,
  Camera,
  Brain,
  Lock,
  Users,
  CheckCircle,
  AlertTriangle,
} from "lucide-react";
const exampleImage =
  "https://images.unsplash.com/photo-1579765754037-5bfef757251a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBleGFtJTIwcHJvY3RvcmluZyUyMHN5c3RlbSUyMGludGVyZmFjZXxlbnwxfHx8fDE3NTg3MDYxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

interface ExamLandingPageProps {
  onNavigate: (page: string) => void;
}

export function ExamLandingPage({
  onNavigate,
}: ExamLandingPageProps) {
  const features = [
    {
      icon: Camera,
      title: "AI Face Recognition",
      description:
        "Advanced facial recognition technology to verify student identity and detect suspicious behavior",
    },
    {
      icon: Eye,
      title: "Real-time Monitoring",
      description:
        "Continuous surveillance with intelligent alerts for potential cheating attempts",
    },
    {
      icon: Brain,
      title: "Behavior Analysis",
      description:
        "Machine learning algorithms analyze student behavior patterns during exams",
    },
    {
      icon: Lock,
      title: "Secure Environment",
      description:
        "Browser lockdown and screen monitoring ensure a controlled exam environment",
    },
    {
      icon: Shield,
      title: "Automated Detection",
      description:
        "Instant detection of multiple faces, eye movement patterns, and suspicious activities",
    },
    {
      icon: Users,
      title: "Scalable Solution",
      description:
        "Monitor thousands of students simultaneously with our robust infrastructure",
    },
  ];

  const benefits = [
    {
      icon: CheckCircle,
      title: "99.8% Accuracy",
      description:
        "Industry-leading accuracy in cheating detection",
    },
    {
      icon: Shield,
      title: "Fraud Prevention",
      description:
        "Eliminate impersonation and unauthorized assistance",
    },
    {
      icon: Eye,
      title: "Live Monitoring",
      description:
        "Real-time oversight with instant intervention capabilities",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl mb-6">
              AI-Powered Online Exam Proctoring
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Ensure exam integrity with cutting-edge AI
              technology. Our MERN stack solution provides
              comprehensive monitoring using facial recognition
              and behavior analysis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={() => onNavigate("signup")}
              >
                Start as Student
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => onNavigate("admin-signup")}
              >
                Admin Access
              </Button>
            </div>
          </div>

          <div className="mt-16 relative">
            <img
              src={exampleImage}
              alt="Exam Proctoring System"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">
              Advanced Proctoring Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI-powered system combines multiple detection
              methods to ensure the highest level of exam
              security and integrity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">
              How ExamGuard Pro Works
            </h2>
            <p className="text-xl text-muted-foreground">
              Simple, secure, and intelligent exam monitoring in
              four steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                1
              </div>
              <h3 className="text-xl mb-2">
                Identity Verification
              </h3>
              <p className="text-muted-foreground">
                Students verify their identity using facial
                recognition before starting the exam
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                2
              </div>
              <h3 className="text-xl mb-2">
                Environment Check
              </h3>
              <p className="text-muted-foreground">
                AI scans the room and ensures proper exam
                environment setup
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                3
              </div>
              <h3 className="text-xl mb-2">
                Continuous Monitoring
              </h3>
              <p className="text-muted-foreground">
                Real-time behavior analysis and suspicious
                activity detection
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                4
              </div>
              <h3 className="text-xl mb-2">Instant Alerts</h3>
              <p className="text-muted-foreground">
                Automated alerts and intervention for any
                detected violations
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">
              Why Choose ExamGuard Pro?
            </h2>
            <p className="text-xl text-muted-foreground">
              Trusted by educational institutions worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-xl mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">
                500K+
              </div>
              <p className="text-muted-foreground">
                Exams Proctored
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">
                99.8%
              </div>
              <p className="text-muted-foreground">
                Detection Accuracy
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">
                250+
              </div>
              <p className="text-muted-foreground">
                Institutions
              </p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">
                24/7
              </div>
              <p className="text-muted-foreground">Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="py-16 px-4 bg-yellow-50 border-t border-yellow-200">
        <div className="container mx-auto">
          <div className="flex items-start space-x-4 max-w-4xl mx-auto">
            <AlertTriangle className="w-6 h-6 text-yellow-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-medium text-yellow-800 mb-2">
                Privacy & Security Notice
              </h3>
              <p className="text-yellow-700">
                ExamGuard Pro processes video and audio data
                solely for exam integrity purposes. All data is
                encrypted, securely stored, and automatically
                deleted after the retention period. We comply
                with FERPA, GDPR, and other applicable privacy
                regulations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-4">
            Ready to Secure Your Exams?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of educational institutions using
            ExamGuard Pro for secure online testing
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              onClick={() => onNavigate("demo")}
            >
              Request Demo
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => onNavigate("about")}
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}