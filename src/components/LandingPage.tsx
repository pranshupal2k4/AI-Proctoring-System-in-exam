import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Video, Calendar, FileText, Clock, Shield, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const features = [
    {
      icon: Video,
      title: "Video Consultations",
      description: "Connect with doctors through secure video calls from the comfort of your home"
    },
    {
      icon: Calendar,
      title: "Easy Scheduling",
      description: "Book appointments with available doctors at your preferred time"
    },
    {
      icon: FileText,
      title: "Digital Records",
      description: "Access and manage your medical records and prescriptions digitally"
    },
    {
      icon: Clock,
      title: "24/7 Availability",
      description: "Get medical consultation round the clock with our network of doctors"
    },
    {
      icon: Shield,
      title: "Secure Platform",
      description: "Your medical data is protected with industry-standard security measures"
    },
    {
      icon: Users,
      title: "Expert Doctors",
      description: "Consult with qualified and experienced medical professionals"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl mb-6">
              Healthcare at Your Fingertips
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Connect with qualified doctors, book appointments, and manage your health records 
              from anywhere, anytime. Experience the future of healthcare with MediConnect.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => onNavigate('signup')}>
                Get Started as Patient
              </Button>
              <Button variant="outline" size="lg" onClick={() => onNavigate('doctor-signup')}>
                Join as Doctor
              </Button>
            </div>
          </div>
          
          <div className="mt-16 relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1606618871497-d848be8dc159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwdGVjaG5vbG9neSUyMHRlbGVtZWRpY2luZXxlbnwxfHx8fDE3NTg2NDk4NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Healthcare Technology"
              className="w-full max-w-4xl mx-auto rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">Why Choose MediConnect?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our platform brings together cutting-edge technology and healthcare expertise 
              to provide you with the best medical consultation experience.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="text-xl text-muted-foreground">
              Get medical consultation in three simple steps
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                1
              </div>
              <h3 className="text-xl mb-2">Create Account</h3>
              <p className="text-muted-foreground">
                Sign up as a patient or doctor and complete your profile
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                2
              </div>
              <h3 className="text-xl mb-2">Book Appointment</h3>
              <p className="text-muted-foreground">
                Choose your preferred doctor and schedule a consultation
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">
                3
              </div>
              <h3 className="text-xl mb-2">Start Consultation</h3>
              <p className="text-muted-foreground">
                Connect via video call and receive digital prescriptions
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl mb-4">Ready to Transform Your Healthcare Experience?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of patients and doctors who trust MediConnect for their healthcare needs
          </p>
          <Button size="lg" variant="secondary" onClick={() => onNavigate('signup')}>
            Start Your Journey Today
          </Button>
        </div>
      </section>
    </div>
  );
}