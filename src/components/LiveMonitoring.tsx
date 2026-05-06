import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Eye, AlertTriangle, User, Camera, Mic, Monitor, Flag, MessageSquare, Phone } from "lucide-react";

interface LiveMonitoringProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function LiveMonitoring({ user, onNavigate }: LiveMonitoringProps) {
  const [selectedExam, setSelectedExam] = useState("cs301-final");
  const [selectedStudent, setSelectedStudent] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");

  // Mock active exams
  const activeExams = [
    {
      id: "cs301-final",
      title: "CS 301 Final Exam",
      course: "Computer Science",
      activeStudents: 32,
      totalStudents: 45,
      startTime: "10:00 AM",
      endTime: "12:00 PM"
    },
    {
      id: "math205-midterm",
      title: "MATH 205 Midterm",
      course: "Mathematics", 
      activeStudents: 0,
      totalStudents: 38,
      startTime: "2:00 PM",
      endTime: "3:30 PM"
    }
  ];

  // Mock student monitoring data
  const [students] = useState([
    {
      id: "s001",
      name: "John Smith",
      studentId: "20210001",
      status: "active",
      startTime: "10:02 AM",
      timeRemaining: "1h 23m",
      questionsAnswered: 15,
      totalQuestions: 30,
      alertLevel: "high",
      alerts: [
        { type: "Multiple Faces", time: "10:23 AM", severity: "high" },
        { type: "Looking Away", time: "10:18 AM", severity: "medium" }
      ],
      faceDetected: true,
      audioLevel: "normal",
      screenSharing: true
    },
    {
      id: "s002", 
      name: "Sarah Johnson",
      studentId: "20210002",
      status: "active",
      startTime: "10:01 AM", 
      timeRemaining: "1h 24m",
      questionsAnswered: 18,
      totalQuestions: 30,
      alertLevel: "medium",
      alerts: [
        { type: "Tab Switch", time: "10:15 AM", severity: "medium" }
      ],
      faceDetected: true,
      audioLevel: "normal",
      screenSharing: true
    },
    {
      id: "s003",
      name: "Mike Wilson", 
      studentId: "20210003",
      status: "active",
      startTime: "10:05 AM",
      timeRemaining: "1h 20m",
      questionsAnswered: 12,
      totalQuestions: 30,
      alertLevel: "low",
      alerts: [],
      faceDetected: false,
      audioLevel: "high",
      screenSharing: true
    },
    {
      id: "s004",
      name: "Emily Davis",
      studentId: "20210004", 
      status: "completed",
      startTime: "10:00 AM",
      timeRemaining: "Completed",
      questionsAnswered: 30,
      totalQuestions: 30,
      alertLevel: "none",
      alerts: [],
      faceDetected: true,
      audioLevel: "normal",
      screenSharing: true
    }
  ]);

  const getAlertColor = (level: string) => {
    switch (level) {
      case "high": return "bg-red-100 text-red-800 border-red-200";
      case "medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "low": return "bg-blue-100 text-blue-800 border-blue-200";
      default: return "bg-green-100 text-green-800 border-green-200";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "completed": return "bg-blue-100 text-blue-800";
      case "flagged": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredStudents = students.filter(student => {
    if (filterStatus === "all") return true;
    if (filterStatus === "alerts") return student.alertLevel !== "none";
    if (filterStatus === "active") return student.status === "active";
    if (filterStatus === "completed") return student.status === "completed";
    return true;
  });

  const handleIntervene = (studentId: string) => {
    // Mock intervention
    alert(`Intervention initiated for student ${studentId}. Student will be notified.`);
  };

  const handleViewStream = (studentId: string) => {
    setSelectedStudent(studentId);
  };

  const selectedStudentData = students.find(s => s.id === selectedStudent);

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Live Exam Monitoring</h1>
          <p className="text-muted-foreground">Real-time AI-powered proctoring surveillance</p>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <label className="text-sm font-medium mb-2 block">Active Exam</label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {activeExams.map((exam) => (
                    <SelectItem key={exam.id} value={exam.id}>
                      {exam.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <label className="text-sm font-medium mb-2 block">Filter Students</label>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Students</SelectItem>
                  <SelectItem value="active">Active Only</SelectItem>
                  <SelectItem value="alerts">With Alerts</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-green-600">
                {students.filter(s => s.status === 'active').length}
              </div>
              <div className="text-sm text-muted-foreground">Active Students</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-red-600">
                {students.filter(s => s.alertLevel === 'high').length}
              </div>
              <div className="text-sm text-muted-foreground">High Alerts</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Student List */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Student Monitoring ({filteredStudents.length})
                </CardTitle>
                <CardDescription>Real-time student activity and alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredStudents.map((student) => (
                    <div key={student.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{student.name}</h4>
                          <p className="text-sm text-muted-foreground">ID: {student.studentId}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Badge className={getStatusColor(student.status)}>
                            {student.status}
                          </Badge>
                          {student.alertLevel !== "none" && (
                            <Badge className={getAlertColor(student.alertLevel)}>
                              {student.alertLevel} risk
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Status Indicators */}
                      <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <Camera className={`w-4 h-4 ${student.faceDetected ? 'text-green-600' : 'text-red-600'}`} />
                          <span>{student.faceDetected ? 'Face OK' : 'No Face'}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mic className={`w-4 h-4 ${student.audioLevel === 'normal' ? 'text-green-600' : 'text-yellow-600'}`} />
                          <span>Audio {student.audioLevel}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Monitor className={`w-4 h-4 ${student.screenSharing ? 'text-green-600' : 'text-red-600'}`} />
                          <span>{student.screenSharing ? 'Screen OK' : 'No Screen'}</span>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress: {student.questionsAnswered}/{student.totalQuestions}</span>
                          <span>Started: {student.startTime} | Remaining: {student.timeRemaining}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full"
                            style={{ width: `${(student.questionsAnswered / student.totalQuestions) * 100}%` }}
                          />
                        </div>
                      </div>

                      {/* Recent Alerts */}
                      {student.alerts.length > 0 && (
                        <div className="bg-red-50 border border-red-200 rounded p-3 mb-3">
                          <h5 className="font-medium text-red-800 mb-2">Recent Alerts</h5>
                          {student.alerts.slice(0, 2).map((alert, index) => (
                            <div key={index} className="flex justify-between text-sm text-red-600">
                              <span>{alert.type}</span>
                              <span>{alert.time}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Actions */}
                      <div className="flex space-x-2">
                        <Button size="sm" onClick={() => handleViewStream(student.id)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View Stream
                        </Button>
                        {student.alertLevel === "high" && (
                          <Button 
                            size="sm" 
                            variant="destructive"
                            onClick={() => handleIntervene(student.id)}
                          >
                            <AlertTriangle className="w-4 h-4 mr-2" />
                            Intervene
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Student Detail View */}
          <div className="lg:col-span-1">
            {selectedStudentData ? (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    {selectedStudentData.name}
                  </CardTitle>
                  <CardDescription>Live monitoring feed</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Mock Video Feed */}
                  <div className="bg-black rounded-lg h-48 mb-4 flex items-center justify-center relative">
                    <div className="text-white text-center">
                      <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Live Camera Feed</p>
                    </div>
                    
                    {selectedStudentData.faceDetected && (
                      <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-xs">
                        Face Detected
                      </div>
                    )}
                    
                    <div className="absolute bottom-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                      LIVE
                    </div>
                  </div>

                  {/* Student Info */}
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span>Student ID:</span>
                      <span>{selectedStudentData.studentId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <Badge className={getStatusColor(selectedStudentData.status)}>
                        {selectedStudentData.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between">
                      <span>Start Time:</span>
                      <span>{selectedStudentData.startTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time Remaining:</span>
                      <span>{selectedStudentData.timeRemaining}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Questions:</span>
                      <span>{selectedStudentData.questionsAnswered}/{selectedStudentData.totalQuestions}</span>
                    </div>
                  </div>

                  {/* Alert History */}
                  <div className="mt-6">
                    <h4 className="font-medium mb-3">Alert History</h4>
                    {selectedStudentData.alerts.length > 0 ? (
                      <div className="space-y-2">
                        {selectedStudentData.alerts.map((alert, index) => (
                          <div key={index} className="bg-red-50 border border-red-200 rounded p-2">
                            <div className="flex justify-between">
                              <span className="text-sm font-medium">{alert.type}</span>
                              <span className="text-xs text-muted-foreground">{alert.time}</span>
                            </div>
                            <Badge className={getAlertColor(alert.severity)} size="sm">
                              {alert.severity}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">No alerts recorded</p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="mt-6 space-y-2">
                    <Button className="w-full" variant="outline">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Send Message
                    </Button>
                    <Button className="w-full" variant="outline">
                      <Phone className="w-4 h-4 mr-2" />
                      Voice Call
                    </Button>
                    {selectedStudentData.alertLevel === "high" && (
                      <Button 
                        className="w-full" 
                        variant="destructive"
                        onClick={() => handleIntervene(selectedStudentData.id)}
                      >
                        <Flag className="w-4 h-4 mr-2" />
                        Flag for Review
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ) : (
              <Card>
                <CardContent className="p-8 text-center">
                  <Eye className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                  <h3 className="font-medium mb-2">Select a Student</h3>
                  <p className="text-sm text-muted-foreground">
                    Click "View Stream" on any student to monitor their live feed
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}