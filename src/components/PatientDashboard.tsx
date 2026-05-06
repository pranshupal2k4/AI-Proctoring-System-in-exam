import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Video, FileText, Plus, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface PatientDashboardProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function PatientDashboard({ user, onNavigate }: PatientDashboardProps) {
  const [upcomingAppointments] = useState([
    {
      id: 1,
      doctor: "Dr. Sarah Wilson",
      specialty: "Cardiology",
      date: "2024-12-28",
      time: "10:00 AM",
      type: "Video Consultation",
      status: "confirmed"
    },
    {
      id: 2,
      doctor: "Dr. Michael Chen",
      specialty: "General Medicine",
      date: "2024-12-30",
      time: "2:30 PM",
      type: "Follow-up",
      status: "confirmed"
    }
  ]);

  const [recentConsultations] = useState([
    {
      id: 1,
      doctor: "Dr. Emily Johnson",
      specialty: "Dermatology",
      date: "2024-12-20",
      diagnosis: "Mild eczema",
      prescription: "Prescribed topical cream"
    },
    {
      id: 2,
      doctor: "Dr. Robert Davis",
      specialty: "General Medicine",
      date: "2024-12-15",
      diagnosis: "Annual checkup",
      prescription: "All vitals normal"
    }
  ]);

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome back, {user.name}</h1>
          <p className="text-muted-foreground">Manage your health appointments and medical records</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('book-appointment')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-1">Book Appointment</h3>
              <p className="text-sm text-muted-foreground">Schedule a consultation</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('consultations')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Video className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-1">Video Calls</h3>
              <p className="text-sm text-muted-foreground">Join consultations</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('records')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1">Medical Records</h3>
              <p className="text-sm text-muted-foreground">View your history</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('prescriptions')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-1">Prescriptions</h3>
              <p className="text-sm text-muted-foreground">Digital prescriptions</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Appointments */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Upcoming Appointments
              </CardTitle>
              <CardDescription>Your scheduled consultations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{appointment.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.specialty}</p>
                      </div>
                      <Badge variant="outline">{appointment.status}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground space-x-4">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {appointment.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {appointment.time}
                      </span>
                    </div>
                    <div className="mt-3">
                      <Button size="sm" className="w-full">
                        <Video className="w-4 h-4 mr-2" />
                        Join Consultation
                      </Button>
                    </div>
                  </div>
                ))}
                
                {upcomingAppointments.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No upcoming appointments</p>
                    <Button variant="outline" className="mt-2" onClick={() => onNavigate('book-appointment')}>
                      Book Your First Appointment
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Consultations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Recent Consultations
              </CardTitle>
              <CardDescription>Your consultation history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentConsultations.map((consultation) => (
                  <div key={consultation.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{consultation.doctor}</h4>
                        <p className="text-sm text-muted-foreground">{consultation.specialty}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{consultation.date}</span>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm"><strong>Diagnosis:</strong> {consultation.diagnosis}</p>
                      <p className="text-sm"><strong>Treatment:</strong> {consultation.prescription}</p>
                    </div>
                    <div className="mt-3 flex space-x-2">
                      <Button variant="outline" size="sm">View Details</Button>
                      <Button variant="outline" size="sm">
                        <Star className="w-4 h-4 mr-1" />
                        Rate
                      </Button>
                    </div>
                  </div>
                ))}
                
                {recentConsultations.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No consultation history</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Health Tips */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Health Tips</CardTitle>
            <CardDescription>Daily wellness recommendations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  💧
                </div>
                <div>
                  <h4 className="font-medium mb-1">Stay Hydrated</h4>
                  <p className="text-sm text-muted-foreground">Drink at least 8 glasses of water daily</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  🏃‍♂️
                </div>
                <div>
                  <h4 className="font-medium mb-1">Regular Exercise</h4>
                  <p className="text-sm text-muted-foreground">30 minutes of activity daily keeps you healthy</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  😴
                </div>
                <div>
                  <h4 className="font-medium mb-1">Quality Sleep</h4>
                  <p className="text-sm text-muted-foreground">7-9 hours of sleep improves overall health</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}