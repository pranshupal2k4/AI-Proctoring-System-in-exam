import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Calendar, Users, Eye, AlertTriangle, TrendingUp, Plus, Settings, FileText, Shield } from "lucide-react";

interface AdminDashboardProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function AdminDashboard({ user, onNavigate }: AdminDashboardProps) {
  const [activeExams] = useState([
    {
      id: 1,
      title: "Computer Science Final",
      course: "CS 301",
      studentsEnrolled: 45,
      studentsActive: 32,
      startTime: "10:00 AM",
      endTime: "12:00 PM",
      suspiciousActivities: 3,
      status: "active"
    },
    {
      id: 2,
      title: "Mathematics Midterm",
      course: "MATH 205",
      studentsEnrolled: 38,
      studentsActive: 0,
      startTime: "2:00 PM",
      endTime: "3:30 PM",
      suspiciousActivities: 0,
      status: "scheduled"
    }
  ]);

  const [recentAlerts] = useState([
    {
      id: 1,
      studentName: "John Smith",
      exam: "CS 301 Final",
      type: "Multiple Faces Detected",
      time: "10:23 AM",
      severity: "high",
      status: "active"
    },
    {
      id: 2,
      studentName: "Sarah Johnson",
      exam: "CS 301 Final", 
      type: "Looking Away",
      time: "10:18 AM",
      severity: "medium",
      status: "reviewed"
    },
    {
      id: 3,
      studentName: "Mike Wilson",
      exam: "CS 301 Final",
      type: "Audio Anomaly",
      time: "10:15 AM",
      severity: "low",
      status: "dismissed"
    }
  ]);

  const stats = [
    {
      title: "Active Exams",
      value: activeExams.filter(exam => exam.status === 'active').length,
      icon: Shield,
      color: "bg-blue-100 text-blue-600",
      change: "+2 from yesterday"
    },
    {
      title: "Students Monitored",
      value: activeExams.reduce((sum, exam) => sum + exam.studentsActive, 0),
      icon: Users,
      color: "bg-green-100 text-green-600",
      change: "32 currently active"
    },
    {
      title: "Alerts Today",
      value: recentAlerts.length,
      icon: AlertTriangle,
      color: "bg-red-100 text-red-600",
      change: "3 requiring attention"
    },
    {
      title: "Detection Rate",
      value: "99.2%",
      icon: TrendingUp,
      color: "bg-purple-100 text-purple-600",
      change: "+0.3% this week"
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'reviewed': return 'bg-blue-100 text-blue-800';
      case 'dismissed': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Exam Monitoring Center</h1>
          <p className="text-muted-foreground">Welcome, {user.name} | {user.role} at {user.institution}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div className="text-2xl font-medium">{stat.value}</div>
                </div>
                <div className="text-sm font-medium mb-1">{stat.title}</div>
                <div className="text-xs text-muted-foreground">{stat.change}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('create-exam')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Plus className="w-6 h-6 text-primary" />
              </div>
              <h3 className="mb-1">Create Exam</h3>
              <p className="text-sm text-muted-foreground">Set up new proctored exam</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('live-monitoring')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Eye className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="mb-1">Live Monitor</h3>
              <p className="text-sm text-muted-foreground">View active exam sessions</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('reports')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-1">Reports</h3>
              <p className="text-sm text-muted-foreground">Analytics and insights</p>
            </CardContent>
          </Card>

          <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => onNavigate('settings')}>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Settings className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-1">Settings</h3>
              <p className="text-sm text-muted-foreground">Configure system</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Exams */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                Active & Upcoming Exams
              </CardTitle>
              <CardDescription>Current exam monitoring status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeExams.map((exam) => (
                  <div key={exam.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium">{exam.title}</h4>
                        <p className="text-sm text-muted-foreground">{exam.course}</p>
                      </div>
                      <Badge variant={exam.status === 'active' ? 'destructive' : 'outline'}>
                        {exam.status === 'active' ? 'LIVE' : 'Scheduled'}
                      </Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                      <div>
                        <span className="text-muted-foreground">Students: </span>
                        <span className="font-medium">{exam.studentsActive}/{exam.studentsEnrolled}</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Time: </span>
                        <span className="font-medium">{exam.startTime} - {exam.endTime}</span>
                      </div>
                    </div>

                    {exam.suspiciousActivities > 0 && (
                      <div className="bg-red-50 border border-red-200 rounded p-2 mb-3">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-red-500" />
                          <span className="text-sm font-medium text-red-800">
                            {exam.suspiciousActivities} suspicious activities detected
                          </span>
                        </div>
                      </div>
                    )}
                    
                    <div className="flex space-x-2">
                      {exam.status === 'active' && (
                        <Button size="sm" className="bg-red-600 hover:bg-red-700" onClick={() => onNavigate('live-monitoring')}>
                          <Eye className="w-4 h-4 mr-2" />
                          Monitor Live
                        </Button>
                      )}
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2" />
                Recent Security Alerts
              </CardTitle>
              <CardDescription>Latest suspicious activity detections</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentAlerts.map((alert) => (
                  <div key={alert.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="font-medium">{alert.studentName}</h4>
                        <p className="text-sm text-muted-foreground">{alert.exam}</p>
                      </div>
                      <div className="text-right">
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity.toUpperCase()}
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{alert.type}</p>
                        <Badge variant="outline" className={getStatusColor(alert.status)}>
                          {alert.status}
                        </Badge>
                      </div>
                      <div className="space-x-2">
                        {alert.status === 'active' && (
                          <>
                            <Button variant="outline" size="sm">Review</Button>
                            <Button size="sm" className="bg-red-600 hover:bg-red-700">
                              Intervene
                            </Button>
                          </>
                        )}
                        {alert.status !== 'active' && (
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
                
                {recentAlerts.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">
                    <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p>No recent security alerts</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Overview */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>System Performance Overview</CardTitle>
            <CardDescription>Real-time monitoring system metrics</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="text-center">
                <div className="text-2xl font-medium text-blue-600">99.2%</div>
                <p className="text-sm text-muted-foreground">Detection Accuracy</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-green-600">0.03%</div>
                <p className="text-sm text-muted-foreground">False Positive Rate</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-purple-600">250ms</div>
                <p className="text-sm text-muted-foreground">Response Time</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-orange-600">99.9%</div>
                <p className="text-sm text-muted-foreground">System Uptime</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-medium text-red-600">32</div>
                <p className="text-sm text-muted-foreground">Active Sessions</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}