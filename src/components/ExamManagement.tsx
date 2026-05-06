import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Search, Filter, Plus, Eye, Edit, Trash2, Copy, Play, Pause, 
  Calendar, Users, AlertTriangle, BarChart3, Download, Settings 
} from "lucide-react";

interface ExamManagementProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function ExamManagement({ user, onNavigate }: ExamManagementProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentTab, setCurrentTab] = useState("all");

  const [exams] = useState([
    {
      id: "exam_001",
      title: "Computer Science Final Exam",
      course: "CS 301 - Data Structures",
      instructor: "Dr. Sarah Johnson",
      status: "active",
      startDate: "2024-12-28",
      endDate: "2024-12-28",
      duration: 120,
      totalQuestions: 30,
      totalPoints: 100,
      enrolledStudents: 45,
      completedStudents: 32,
      proctoring: true,
      alerts: 8,
      createdDate: "2024-12-20",
      avgScore: 82.3
    },
    {
      id: "exam_002",
      title: "Mathematics Midterm",
      course: "MATH 205 - Calculus II",
      instructor: "Prof. Michael Chen",
      status: "scheduled",
      startDate: "2024-12-30",
      endDate: "2024-12-30",
      duration: 90,
      totalQuestions: 25,
      totalPoints: 80,
      enrolledStudents: 38,
      completedStudents: 0,
      proctoring: true,
      alerts: 0,
      createdDate: "2024-12-22",
      avgScore: 0
    },
    {
      id: "exam_003",
      title: "English Literature Essay",
      course: "ENG 101 - Literature",
      instructor: "Dr. Emily Rodriguez",
      status: "completed",
      startDate: "2024-12-25",
      endDate: "2024-12-25",
      duration: 180,
      totalQuestions: 5,
      totalPoints: 150,
      enrolledStudents: 52,
      completedStudents: 52,
      proctoring: false,
      alerts: 0,
      createdDate: "2024-12-18",
      avgScore: 76.8
    },
    {
      id: "exam_004",
      title: "Physics Lab Assessment",
      course: "PHYS 301 - Advanced Physics",
      instructor: "Dr. Robert Kim",
      status: "draft",
      startDate: "2025-01-05",
      endDate: "2025-01-05",
      duration: 60,
      totalQuestions: 15,
      totalPoints: 60,
      enrolledStudents: 0,
      completedStudents: 0,
      proctoring: true,
      alerts: 0,
      createdDate: "2024-12-27",
      avgScore: 0
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-gray-100 text-gray-800';
      case 'draft': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Play className="w-3 h-3" />;
      case 'scheduled': return <Calendar className="w-3 h-3" />;
      case 'completed': return <Eye className="w-3 h-3" />;
      case 'draft': return <Edit className="w-3 h-3" />;
      default: return null;
    }
  };

  const filteredExams = exams.filter(exam => {
    const matchesSearch = exam.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.course.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         exam.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === "all" || exam.status === statusFilter;
    const matchesTab = currentTab === "all" || 
                      (currentTab === "proctored" && exam.proctoring) ||
                      (currentTab === "non-proctored" && !exam.proctoring);
    
    return matchesSearch && matchesStatus && matchesTab;
  });

  const examStats = {
    total: exams.length,
    active: exams.filter(e => e.status === 'active').length,
    scheduled: exams.filter(e => e.status === 'scheduled').length,
    completed: exams.filter(e => e.status === 'completed').length,
    draft: exams.filter(e => e.status === 'draft').length
  };

  const duplicateExam = (examId: string) => {
    alert(`Exam ${examId} duplicated successfully! (Mock functionality)`);
  };

  const deleteExam = (examId: string) => {
    if (confirm('Are you sure you want to delete this exam? This action cannot be undone.')) {
      alert(`Exam ${examId} deleted successfully! (Mock functionality)`);
    }
  };

  const exportResults = (examId: string) => {
    alert(`Exporting results for exam ${examId}... (Mock functionality)`);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Exam Management</h1>
              <p className="text-muted-foreground">Manage and monitor all your examinations</p>
            </div>
            <Button onClick={() => onNavigate('create-exam')} size="lg">
              <Plus className="w-4 h-4 mr-2" />
              Create New Exam
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium">{examStats.total}</div>
              <div className="text-sm text-muted-foreground">Total Exams</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-green-600">{examStats.active}</div>
              <div className="text-sm text-muted-foreground">Active</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-blue-600">{examStats.scheduled}</div>
              <div className="text-sm text-muted-foreground">Scheduled</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-gray-600">{examStats.completed}</div>
              <div className="text-sm text-muted-foreground">Completed</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-medium text-yellow-600">{examStats.draft}</div>
              <div className="text-sm text-muted-foreground">Drafts</div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search exams, courses, or instructors..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-48">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="scheduled">Scheduled</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={currentTab} onValueChange={setCurrentTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All Exams ({exams.length})</TabsTrigger>
            <TabsTrigger value="proctored">Proctored ({exams.filter(e => e.proctoring).length})</TabsTrigger>
            <TabsTrigger value="non-proctored">Standard ({exams.filter(e => !e.proctoring).length})</TabsTrigger>
          </TabsList>

          <TabsContent value={currentTab} className="mt-6">
            <div className="space-y-4">
              {filteredExams.map((exam) => (
                <Card key={exam.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-medium">{exam.title}</h3>
                          <Badge className={getStatusColor(exam.status)}>
                            {getStatusIcon(exam.status)}
                            <span className="ml-1 capitalize">{exam.status}</span>
                          </Badge>
                          {exam.proctoring && (
                            <Badge variant="destructive">
                              <Eye className="w-3 h-3 mr-1" />
                              AI Proctored
                            </Badge>
                          )}
                          {exam.alerts > 0 && (
                            <Badge variant="outline" className="border-orange-300 text-orange-600">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {exam.alerts} alerts
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground">{exam.course}</p>
                        <p className="text-sm text-muted-foreground">Instructor: {exam.instructor}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" onClick={() => onNavigate('live-monitoring')}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => onNavigate('create-exam')}>
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => duplicateExam(exam.id)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => exportResults(exam.id)}>
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="outline" size="sm" onClick={() => deleteExam(exam.id)}>
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-6 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Date:</span>
                        <div className="font-medium">{exam.startDate}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Duration:</span>
                        <div className="font-medium">{exam.duration} min</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Questions:</span>
                        <div className="font-medium">{exam.totalQuestions}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Students:</span>
                        <div className="font-medium">{exam.completedStudents}/{exam.enrolledStudents}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Avg Score:</span>
                        <div className="font-medium">{exam.avgScore > 0 ? `${exam.avgScore}%` : 'N/A'}</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Points:</span>
                        <div className="font-medium">{exam.totalPoints}</div>
                      </div>
                    </div>

                    {exam.status === 'completed' && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-4 text-sm">
                            <span>Completion Rate: <span className="font-medium">{Math.round((exam.completedStudents / exam.enrolledStudents) * 100)}%</span></span>
                            <span>Pass Rate: <span className="font-medium">85%</span></span>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => onNavigate('reports')}>
                            <BarChart3 className="w-4 h-4 mr-2" />
                            View Analytics
                          </Button>
                        </div>
                      </div>
                    )}

                    {exam.status === 'active' && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <div className="flex space-x-4 text-sm">
                            <span>Progress: <span className="font-medium">{exam.completedStudents}/{exam.enrolledStudents} students</span></span>
                            {exam.alerts > 0 && (
                              <span className="text-orange-600">
                                <AlertTriangle className="w-4 h-4 inline mr-1" />
                                {exam.alerts} security alerts
                              </span>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={() => onNavigate('live-monitoring')}>
                              <Eye className="w-4 h-4 mr-2" />
                              Monitor Live
                            </Button>
                            <Button variant="outline" size="sm">
                              <Pause className="w-4 h-4 mr-2" />
                              Pause Exam
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}

                    {exam.status === 'draft' && (
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">
                            Created on {exam.createdDate} • Ready to publish
                          </span>
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm" onClick={() => onNavigate('create-exam')}>
                              <Edit className="w-4 h-4 mr-2" />
                              Continue Editing
                            </Button>
                            <Button size="sm">
                              <Play className="w-4 h-4 mr-2" />
                              Publish Exam
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}

              {filteredExams.length === 0 && (
                <Card>
                  <CardContent className="p-12 text-center">
                    <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center mx-auto mb-4">
                      <Search className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-medium mb-2">No exams found</h3>
                    <p className="text-muted-foreground mb-6">
                      {searchTerm || statusFilter !== "all" 
                        ? "Try adjusting your search or filter criteria" 
                        : "Create your first exam to get started"}
                    </p>
                    <Button onClick={() => onNavigate('create-exam')}>
                      <Plus className="w-4 h-4 mr-2" />
                      Create New Exam
                    </Button>
                  </CardContent>
                </Card>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}