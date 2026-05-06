import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "./ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { 
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, 
  Tooltip, Legend, ResponsiveContainer 
} from "recharts";
import { 
  Download, Filter, Calendar as CalendarIcon, TrendingUp, Users, AlertTriangle, 
  FileText, Eye, CheckCircle, XCircle 
} from "lucide-react";
import { format } from "date-fns";

interface ExamReportsProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function ExamReports({ user, onNavigate }: ExamReportsProps) {
  const [selectedExam, setSelectedExam] = useState("all");
  const [dateRange, setDateRange] = useState({ from: undefined as Date | undefined, to: undefined as Date | undefined });
  const [currentTab, setCurrentTab] = useState("overview");

  // Mock data for charts and reports
  const examStats = {
    totalExams: 24,
    activeExams: 3,
    completedExams: 21,
    totalStudents: 1250,
    passRate: 84.2,
    averageScore: 78.5,
    suspiciousActivities: 156,
    interventions: 23
  };

  const examList = [
    {
      id: "cs301-final",
      title: "CS 301 Final Exam",
      date: "2024-12-28",
      students: 45,
      completed: 42,
      averageScore: 82.3,
      passRate: 88.1,
      alerts: 12,
      status: "completed"
    },
    {
      id: "math205-midterm", 
      title: "MATH 205 Midterm",
      date: "2024-12-30",
      students: 38,
      completed: 0,
      averageScore: 0,
      passRate: 0,
      alerts: 0,
      status: "scheduled"
    },
    {
      id: "eng101-final",
      title: "ENG 101 Final Exam",
      date: "2024-12-25",
      students: 52,
      completed: 52,
      averageScore: 76.8,
      passRate: 82.7,
      alerts: 8,
      status: "completed"
    }
  ];

  const scoreDistribution = [
    { range: "0-20", count: 12 },
    { range: "21-40", count: 28 },
    { range: "41-60", count: 45 },
    { range: "61-80", count: 89 },
    { range: "81-100", count: 76 }
  ];

  const weeklyTrends = [
    { week: "Week 1", exams: 8, students: 320, alerts: 45 },
    { week: "Week 2", exams: 12, students: 480, alerts: 67 },
    { week: "Week 3", exams: 6, students: 240, alerts: 23 },
    { week: "Week 4", exams: 10, students: 400, alerts: 56 }
  ];

  const alertTypes = [
    { name: "Multiple Faces", value: 45, color: "#ef4444" },
    { name: "Looking Away", value: 38, color: "#f97316" },
    { name: "Tab Switching", value: 32, color: "#eab308" },
    { name: "Audio Anomaly", value: 28, color: "#06b6d4" },
    { name: "Screen Exit", value: 13, color: "#8b5cf6" }
  ];

  const recentAlerts = [
    {
      id: 1,
      student: "John Smith",
      exam: "CS 301 Final",
      type: "Multiple Faces Detected",
      time: "2024-12-28 10:23 AM",
      severity: "high",
      resolved: false
    },
    {
      id: 2,
      student: "Sarah Johnson",
      exam: "CS 301 Final",
      type: "Extended Look Away",
      time: "2024-12-28 10:18 AM", 
      severity: "medium",
      resolved: true
    },
    {
      id: 3,
      student: "Mike Wilson",
      exam: "ENG 101 Final",
      type: "Tab Switch Attempt",
      time: "2024-12-25 14:32 PM",
      severity: "high",
      resolved: true
    }
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const exportReport = () => {
    alert("Report exported successfully! (Mock functionality)");
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Exam Reports & Analytics</h1>
              <p className="text-muted-foreground">Comprehensive insights into exam performance and security</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={exportReport}>
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
              <Button variant="outline">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Filters */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4">
              <Label>Exam</Label>
              <Select value={selectedExam} onValueChange={setSelectedExam}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Exams</SelectItem>
                  {examList.map((exam) => (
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
              <Label>Date Range</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {dateRange.from ? format(dateRange.from, "PPP") : "Select dates"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="range"
                    selected={dateRange}
                    onSelect={setDateRange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-blue-600">{examStats.totalExams}</div>
              <div className="text-sm text-muted-foreground">Total Exams</div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-green-600">{examStats.passRate}%</div>
              <div className="text-sm text-muted-foreground">Pass Rate</div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={currentTab} onValueChange={setCurrentTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="exams">Exam Details</TabsTrigger>
            <TabsTrigger value="students">Student Analytics</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-2xl font-medium">{examStats.totalStudents}</div>
                  </div>
                  <div className="text-sm font-medium mb-1">Total Students</div>
                  <div className="text-xs text-green-600">+12% from last month</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-green-600" />
                    </div>
                    <div className="text-2xl font-medium">{examStats.averageScore}</div>
                  </div>
                  <div className="text-sm font-medium mb-1">Average Score</div>
                  <div className="text-xs text-green-600">+3.2% from last month</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-600" />
                    </div>
                    <div className="text-2xl font-medium">{examStats.suspiciousActivities}</div>
                  </div>
                  <div className="text-sm font-medium mb-1">Security Alerts</div>
                  <div className="text-xs text-red-600">+8 from last week</div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Eye className="w-6 h-6 text-purple-600" />
                    </div>
                    <div className="text-2xl font-medium">{examStats.interventions}</div>
                  </div>
                  <div className="text-sm font-medium mb-1">Interventions</div>
                  <div className="text-xs text-orange-600">15% of alerts</div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Exam Trends</CardTitle>
                  <CardDescription>Exams conducted and students monitored over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={weeklyTrends}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="week" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="exams" stroke="#3b82f6" strokeWidth={2} />
                      <Line type="monotone" dataKey="students" stroke="#10b981" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Security Alert Distribution</CardTitle>
                  <CardDescription>Types of suspicious activities detected</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={alertTypes}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {alertTypes.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Performance Tab */}
          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Score Distribution</CardTitle>
                <CardDescription>Distribution of student scores across all exams</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={scoreDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="count" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Performance Metrics</CardTitle>
                  <CardDescription>Key performance indicators</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Average Completion Time</span>
                    <span className="font-medium">1h 23m</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Question Skip Rate</span>
                    <span className="font-medium">12.3%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Time Extension Requests</span>
                    <span className="font-medium">8</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Technical Issues</span>
                    <span className="font-medium">3</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Grade Breakdown</CardTitle>
                  <CardDescription>Distribution by grade levels</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>A (90-100%)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-600 h-2 rounded-full" style={{ width: '35%' }}></div>
                      </div>
                      <span className="text-sm">35%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>B (80-89%)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-blue-600 h-2 rounded-full" style={{ width: '28%' }}></div>
                      </div>
                      <span className="text-sm">28%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>C (70-79%)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '22%' }}></div>
                      </div>
                      <span className="text-sm">22%</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>D/F (Below 70%)</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-red-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                      </div>
                      <span className="text-sm">15%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Security Alerts</CardTitle>
                <CardDescription>Latest suspicious activities and interventions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-medium">{alert.student}</h4>
                          <p className="text-sm text-muted-foreground">{alert.exam}</p>
                          <p className="text-sm font-medium mt-1">{alert.type}</p>
                          <p className="text-xs text-muted-foreground">{alert.time}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge className={getSeverityColor(alert.severity)}>
                            {alert.severity}
                          </Badge>
                          <Badge variant={alert.resolved ? "default" : "destructive"}>
                            {alert.resolved ? <CheckCircle className="w-3 h-3 mr-1" /> : <XCircle className="w-3 h-3 mr-1" />}
                            {alert.resolved ? "Resolved" : "Active"}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Alert Response Times</CardTitle>
                  <CardDescription>Average time to respond to security alerts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>High Priority</span>
                    <span className="font-medium text-red-600">1.2 minutes</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Medium Priority</span>
                    <span className="font-medium text-yellow-600">3.8 minutes</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Low Priority</span>
                    <span className="font-medium text-blue-600">8.5 minutes</span>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Detection Accuracy</CardTitle>
                  <CardDescription>AI system performance metrics</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span>Face Recognition</span>
                    <span className="font-medium text-green-600">99.2%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Behavior Analysis</span>
                    <span className="font-medium text-green-600">96.8%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>False Positive Rate</span>
                    <span className="font-medium text-blue-600">0.03%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>System Uptime</span>
                    <span className="font-medium text-green-600">99.9%</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Exam Details Tab */}
          <TabsContent value="exams" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam Performance Summary</CardTitle>
                <CardDescription>Detailed breakdown of individual exam results</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {examList.map((exam) => (
                    <div key={exam.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{exam.title}</h4>
                          <p className="text-sm text-muted-foreground">{exam.date}</p>
                        </div>
                        <Badge variant={exam.status === 'completed' ? 'default' : 'outline'}>
                          {exam.status}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Students:</span>
                          <div className="font-medium">{exam.completed}/{exam.students}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Avg Score:</span>
                          <div className="font-medium">{exam.averageScore || 'N/A'}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Pass Rate:</span>
                          <div className="font-medium">{exam.passRate || 'N/A'}%</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Alerts:</span>
                          <div className="font-medium">{exam.alerts}</div>
                        </div>
                        <div>
                          <Button variant="outline" size="sm">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Student Performance Analytics</CardTitle>
                <CardDescription>Individual student insights and patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Users className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Student analytics will be available with expanded reporting features</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}