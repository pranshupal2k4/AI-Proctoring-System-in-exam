import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Clock, Play, Shield, AlertTriangle, CheckCircle, FileText, Camera } from "lucide-react";

interface StudentDashboardProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function StudentDashboard({ user, onNavigate }: StudentDashboardProps) {
  const [upcomingExams] = useState([
    {
      id: 1,
      title: "Computer Science Final Exam",
      course: "CS 301 - Data Structures",
      date: "2024-12-28",
      time: "10:00 AM",
      duration: "2 hours",
      status: "upcoming",
      proctored: true,
      systemCheck: false
    },
    {
      id: 2,
      title: "Mathematics Midterm",
      course: "MATH 205 - Calculus II",
      date: "2024-12-30",
      time: "2:00 PM",
      duration: "90 minutes",
      status: "upcoming",
      proctored: true,
      systemCheck: true
    }
  ]);

  const [completedExams] = useState([
    {
      id: 1,
      title: "Database Systems Quiz",
      course: "CS 401",
      date: "2024-12-20",
      score: "92%",
      grade: "A",
      status: "completed"
    },
    {
      id: 2,
      title: "Software Engineering Exam",
      course: "CS 350",
      date: "2024-12-18",
      score: "88%",
      grade: "B+",
      status: "completed"
    }
  ]);

  const systemRequirements = [
    {
      requirement: "Camera Access",
      status: true,
      description: "Webcam is required for identity verification and monitoring"
    },
    {
      requirement: "Microphone Access", 
      status: true,
      description: "Audio monitoring for suspicious sounds"
    },
    {
      requirement: "Screen Recording",
      status: false,
      description: "Screen sharing permission needed for monitoring"
    },
    {
      requirement: "Browser Lockdown",
      status: true,
      description: "Exam browser will prevent tab switching"
    }
  ];

  const handleStartExam = (exam: any) => {
    if (!exam.systemCheck) {
      alert('Please complete the system check before starting the exam.');
      return;
    }
    onNavigate('system-check');
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome, {user.name}</h1>
          <p className="text-muted-foreground">Student ID: {user.studentId} | {user.institution}</p>
        </div>

        {/* System Status */}
        <Card className="mb-8 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center text-blue-800">
              <Shield className="w-5 h-5 mr-2" />
              Proctoring System Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {systemRequirements.map((req, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`w-2 h-2 rounded-full mt-2 ${req.status ? 'bg-green-500' : 'bg-red-500'}`} />
                  <div>
                    <p className="font-medium text-sm">{req.requirement}</p>
                    <p className="text-xs text-muted-foreground">{req.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <Button onClick={() => onNavigate('system-check')} className="bg-blue-600 hover:bg-blue-700">
                <Camera className="w-4 h-4 mr-2" />
                Run System Check
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Exams */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="w-5 h-5 mr-2" />
                Upcoming Exams
              </CardTitle>
              <CardDescription>Your scheduled proctored examinations</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingExams.map((exam) => (
                  <div key={exam.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{exam.title}</h4>
                        <p className="text-sm text-muted-foreground">{exam.course}</p>
                      </div>
                      <div className="flex space-x-2">
                        <Badge variant={exam.proctored ? "destructive" : "outline"}>
                          {exam.proctored ? "AI Proctored" : "Standard"}
                        </Badge>
                        {exam.systemCheck ? (
                          <Badge variant="default" className="bg-green-600">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Ready
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-orange-300 text-orange-600">
                            <AlertTriangle className="w-3 h-3 mr-1" />
                            Check Needed
                          </Badge>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center text-sm text-muted-foreground space-x-4 mb-3">
                      <span className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {exam.date}
                      </span>
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {exam.time}
                      </span>
                      <span>Duration: {exam.duration}</span>
                    </div>

                    {exam.proctored && (
                      <div className="bg-red-50 border border-red-200 rounded p-3 mb-3">
                        <div className="flex items-start space-x-2">
                          <AlertTriangle className="w-4 h-4 text-red-500 mt-0.5" />
                          <div className="text-sm">
                            <p className="font-medium text-red-800">AI Proctoring Active</p>
                            <p className="text-red-600">This exam will be monitored using facial recognition and behavior analysis.</p>
                          </div>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex space-x-2">
                      <Button 
                        onClick={() => handleStartExam(exam)}
                        className="flex-1"
                        disabled={!exam.systemCheck}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Exam
                      </Button>
                      <Button variant="outline" onClick={() => onNavigate('exam-info')}>
                        Details
                      </Button>
                    </div>
                  </div>
                ))}
                
                {upcomingExams.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Calendar className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No upcoming exams</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Recent Results
              </CardTitle>
              <CardDescription>Your completed exam results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {completedExams.map((exam) => (
                  <div key={exam.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{exam.title}</h4>
                        <p className="text-sm text-muted-foreground">{exam.course}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="bg-green-50 border-green-200 text-green-800">
                          Grade: {exam.grade}
                        </Badge>
                        <p className="text-sm text-muted-foreground mt-1">{exam.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-medium text-green-600">Score: {exam.score}</span>
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
                
                {completedExams.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No completed exams</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Exam Guidelines */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Proctored Exam Guidelines</CardTitle>
            <CardDescription>Important information for AI-proctored examinations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-3 text-green-700">✓ Requirements</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Well-lit room with clear view of your face</li>
                  <li>• Stable internet connection (minimum 5 Mbps)</li>
                  <li>• Government-issued photo ID for verification</li>
                  <li>• Chrome or Firefox browser (latest version)</li>
                  <li>• Webcam and microphone enabled</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-medium mb-3 text-red-700">✗ Prohibited Actions</h4>
                <ul className="space-y-2 text-sm">
                  <li>• Looking away from screen for extended periods</li>
                  <li>• Having other people in the room</li>
                  <li>• Using mobile devices or secondary screens</li>
                  <li>• Talking or making excessive noise</li>
                  <li>• Leaving the camera view during exam</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}