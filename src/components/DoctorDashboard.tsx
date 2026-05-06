import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Video, Users, FileText, TrendingUp } from "lucide-react";

interface DoctorDashboardProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function DoctorDashboard({ user, onNavigate }: DoctorDashboardProps) {
  const [todayAppointments] = useState([
    {
      id: 1,
      patient: "John Smith",
      time: "10:00 AM",
      type: "Video Consultation",
      status: "upcoming",
      reason: "Follow-up consultation"
    },
    {
      id: 2,
      patient: "Sarah Johnson",
      time: "11:30 AM",
      type: "New Patient",
      status: "upcoming",
      reason: "General checkup"
    },
    {
      id: 3,
      patient: "Michael Brown",
      time: "2:00 PM",
      type: "Video Consultation",
      status: "completed",
      reason: "Prescription renewal"
    },
    {
      id: 4,
      patient: "Emily Davis",
      time: "3:30 PM",
      type: "Follow-up",
      status: "upcoming",
      reason: "Test results review"
    }
  ]);

  const [recentPatients] = useState([
    {
      id: 1,
      name: "Alice Cooper",
      lastVisit: "2024-12-20",
      condition: "Hypertension",
      nextAppointment: "2024-12-28"
    },
    {
      id: 2,
      name: "Robert Wilson",
      lastVisit: "2024-12-18",
      condition: "Diabetes Type 2",
      nextAppointment: "2025-01-05"
    },
    {
      id: 3,
      name: "Lisa Anderson",
      lastVisit: "2024-12-15",
      condition: "Migraine",
      nextAppointment: "Scheduled"
    }
  ]);

  const stats = [
    {
      title: "Today's Appointments",
      value: todayAppointments.length,
      icon: Calendar,
      color: "bg-blue-100 text-blue-600"
    },
    {
      title: "Total Patients",
      value: "234",
      icon: Users,
      color: "bg-green-100 text-green-600"
    },
    {
      title: "Completed Today",
      value: todayAppointments.filter(apt => apt.status === 'completed').length,
      icon: FileText,
      color: "bg-purple-100 text-purple-600"
    },
    {
      title: "Patient Rating",
      value: "4.8",
      icon: TrendingUp,
      color: "bg-orange-100 text-orange-600"
    }
  ];

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Good morning, Dr. {user.name}</h1>
          <p className="text-muted-foreground">You have {todayAppointments.filter(apt => apt.status === 'upcoming').length} appointments scheduled for today</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-medium">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Schedule */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Today's Schedule
              </CardTitle>
              <CardDescription>December 25, 2024</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <div key={appointment.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{appointment.patient}</h4>
                        <p className="text-sm text-muted-foreground">{appointment.reason}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant={appointment.status === 'completed' ? 'default' : 'outline'}>
                          {appointment.status}
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-1">{appointment.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm text-muted-foreground">{appointment.type}</span>
                      {appointment.status === 'upcoming' && (
                        <Button size="sm">
                          <Video className="w-4 h-4 mr-2" />
                          Start Consultation
                        </Button>
                      )}
                      {appointment.status === 'completed' && (
                        <Button variant="outline" size="sm">
                          View Notes
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Patients */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Recent Patients
              </CardTitle>
              <CardDescription>Patients requiring follow-up</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentPatients.map((patient) => (
                  <div key={patient.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{patient.name}</h4>
                        <p className="text-sm text-muted-foreground">{patient.condition}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Last visit: {patient.lastVisit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <span className="text-sm">
                        Next: {patient.nextAppointment}
                      </span>
                      <div className="space-x-2">
                        <Button variant="outline" size="sm">
                          View Records
                        </Button>
                        <Button variant="outline" size="sm">
                          Schedule
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('patients')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-1">Manage Patients</h3>
              <p className="text-sm text-muted-foreground">View and manage patient records</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('schedule')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1">Schedule Management</h3>
              <p className="text-sm text-muted-foreground">Set availability and time slots</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('prescriptions')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-1">Digital Prescriptions</h3>
              <p className="text-sm text-muted-foreground">Create and manage prescriptions</p>
            </CardContent>
          </Card>
        </div>

        {/* Today's Summary */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Performance Summary</CardTitle>
            <CardDescription>Your activity overview</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-medium text-blue-600">12</div>
                <p className="text-sm text-muted-foreground">Consultations This Week</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-green-600">4.8★</div>
                <p className="text-sm text-muted-foreground">Average Rating</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-purple-600">45min</div>
                <p className="text-sm text-muted-foreground">Avg. Consultation Time</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-orange-600">98%</div>
                <p className="text-sm text-muted-foreground">Patient Satisfaction</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}