import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Switch } from "./ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "./ui/avatar";
import { 
  User, Mail, Phone, MapPin, Calendar, GraduationCap, 
  Shield, Settings, Bell, Key, Download, Edit, Save, 
  CheckCircle, AlertTriangle, Camera, Eye 
} from "lucide-react";

interface StudentProfileProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function StudentProfile({ user, onNavigate }: StudentProfileProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  
  const [profileData, setProfileData] = useState({
    name: user?.name || "John Smith",
    email: user?.email || "john.smith@university.edu",
    studentId: user?.studentId || "20210001",
    phone: "+1 (555) 123-4567",
    address: "123 University Ave, College Town, ST 12345",
    dateOfBirth: "1999-03-15",
    major: "Computer Science",
    graduationYear: "2025",
    gpa: "3.8",
    bio: "Computer Science student with a passion for AI and machine learning.",
    emergencyContact: {
      name: "Jane Smith",
      relationship: "Mother",
      phone: "+1 (555) 987-6543"
    }
  });

  const [examHistory] = useState([
    {
      id: "exam_001",
      title: "Computer Science Final",
      course: "CS 301",
      date: "2024-12-28",
      score: 92,
      grade: "A",
      status: "completed",
      proctored: true,
      alerts: 0
    },
    {
      id: "exam_002",
      title: "Database Systems Quiz",
      course: "CS 401",
      date: "2024-12-20",
      score: 88,
      grade: "B+",
      status: "completed",
      proctored: true,
      alerts: 1
    },
    {
      id: "exam_003",
      title: "Software Engineering",
      course: "CS 350",
      date: "2024-12-15",
      score: 95,
      grade: "A",
      status: "completed",
      proctored: false,
      alerts: 0
    }
  ]);

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    examReminders: true,
    gradeNotifications: true,
    securityAlerts: true,
    twoFactorAuth: false,
    dataSharing: false
  });

  const [systemChecks] = useState([
    {
      component: "Camera Access",
      status: "verified",
      lastChecked: "2024-12-28 09:45 AM",
      description: "Webcam permissions and functionality"
    },
    {
      component: "Microphone Access",
      status: "verified", 
      lastChecked: "2024-12-28 09:45 AM",
      description: "Audio recording permissions"
    },
    {
      component: "Screen Recording",
      status: "pending",
      lastChecked: "Never",
      description: "Screen sharing capabilities"
    },
    {
      component: "Internet Speed",
      status: "verified",
      lastChecked: "2024-12-28 09:44 AM",
      description: "Minimum 5 Mbps required"
    }
  ]);

  const updateProfile = (field: string, value: any) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const updatePreference = (field: string, value: boolean) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
    setHasChanges(true);
  };

  const saveChanges = () => {
    // Mock save
    console.log("Saving profile changes:", profileData, preferences);
    setHasChanges(false);
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const downloadData = () => {
    alert("Personal data download initiated. You will receive an email with your data within 24 hours.");
  };

  const runSystemCheck = () => {
    alert("System check initiated. Please allow camera and microphone access when prompted.");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <AlertTriangle className="w-4 h-4" />;
      case 'failed': return <AlertTriangle className="w-4 h-4" />;
      default: return null;
    }
  };

  const calculateGPA = () => {
    const totalPoints = examHistory.reduce((sum, exam) => sum + exam.score, 0);
    return (totalPoints / examHistory.length / 100 * 4).toFixed(2);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">Student Profile</h1>
              <p className="text-muted-foreground">Manage your account information and preferences</p>
            </div>
            <div className="flex space-x-3">
              {isEditing ? (
                <>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Cancel
                  </Button>
                  <Button onClick={saveChanges} disabled={!hasChanges}>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  <Edit className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>
        </div>

        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="exams">Exam History</TabsTrigger>
            <TabsTrigger value="system">System Check</TabsTrigger>
            <TabsTrigger value="preferences">Preferences</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Profile Summary */}
              <Card>
                <CardContent className="p-6 text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarFallback>{profileData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-medium mb-2">{profileData.name}</h3>
                  <p className="text-muted-foreground mb-1">{profileData.major}</p>
                  <p className="text-sm text-muted-foreground mb-4">Class of {profileData.graduationYear}</p>
                  <Badge variant="outline" className="mb-4">
                    <GraduationCap className="w-3 h-3 mr-1" />
                    GPA: {calculateGPA()}
                  </Badge>
                  <p className="text-sm text-muted-foreground">{profileData.bio}</p>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Personal Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) => updateProfile('name', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="studentId">Student ID</Label>
                      <Input
                        id="studentId"
                        value={profileData.studentId}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) => updateProfile('email', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) => updateProfile('phone', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="address">Address</Label>
                    <Input
                      id="address"
                      value={profileData.address}
                      onChange={(e) => updateProfile('address', e.target.value)}
                      disabled={!isEditing}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={profileData.dateOfBirth}
                        onChange={(e) => updateProfile('dateOfBirth', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="major">Major</Label>
                      <Input
                        id="major"
                        value={profileData.major}
                        onChange={(e) => updateProfile('major', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                    <div>
                      <Label htmlFor="graduationYear">Graduation Year</Label>
                      <Input
                        id="graduationYear"
                        value={profileData.graduationYear}
                        onChange={(e) => updateProfile('graduationYear', e.target.value)}
                        disabled={!isEditing}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => updateProfile('bio', e.target.value)}
                      disabled={!isEditing}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Emergency Contact */}
            <Card>
              <CardHeader>
                <CardTitle>Emergency Contact</CardTitle>
                <CardDescription>Contact information for emergencies</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="emergencyName">Name</Label>
                    <Input
                      id="emergencyName"
                      value={profileData.emergencyContact.name}
                      onChange={(e) => updateProfile('emergencyContact', { ...profileData.emergencyContact, name: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="emergencyRelationship">Relationship</Label>
                    <Input
                      id="emergencyRelationship"
                      value={profileData.emergencyContact.relationship}
                      onChange={(e) => updateProfile('emergencyContact', { ...profileData.emergencyContact, relationship: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label htmlFor="emergencyPhone">Phone Number</Label>
                    <Input
                      id="emergencyPhone"
                      value={profileData.emergencyContact.phone}
                      onChange={(e) => updateProfile('emergencyContact', { ...profileData.emergencyContact, phone: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Exam History Tab */}
          <TabsContent value="exams" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Exam History</CardTitle>
                <CardDescription>Your completed examinations and performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {examHistory.map((exam) => (
                    <div key={exam.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium">{exam.title}</h4>
                          <p className="text-sm text-muted-foreground">{exam.course}</p>
                          <p className="text-xs text-muted-foreground">{exam.date}</p>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="default" className="bg-green-100 text-green-800">
                            {exam.grade}
                          </Badge>
                          {exam.proctored && (
                            <Badge variant="destructive">
                              <Eye className="w-3 h-3 mr-1" />
                              Proctored
                            </Badge>
                          )}
                          {exam.alerts > 0 && (
                            <Badge variant="outline" className="border-orange-300 text-orange-600">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              {exam.alerts} alert
                            </Badge>
                          )}
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-muted-foreground">Score:</span>
                          <div className="font-medium text-lg">{exam.score}%</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Grade:</span>
                          <div className="font-medium text-lg">{exam.grade}</div>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Status:</span>
                          <div className="font-medium capitalize">{exam.status}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Performance Summary */}
            <Card>
              <CardHeader>
                <CardTitle>Performance Summary</CardTitle>
                <CardDescription>Your academic performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-medium text-green-600">
                      {Math.round(examHistory.reduce((sum, exam) => sum + exam.score, 0) / examHistory.length)}%
                    </div>
                    <p className="text-sm text-muted-foreground">Average Score</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-medium text-blue-600">{examHistory.length}</div>
                    <p className="text-sm text-muted-foreground">Exams Completed</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-medium text-purple-600">
                      {examHistory.filter(e => e.proctored).length}
                    </div>
                    <p className="text-sm text-muted-foreground">Proctored Exams</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-medium text-red-600">
                      {examHistory.reduce((sum, exam) => sum + exam.alerts, 0)}
                    </div>
                    <p className="text-sm text-muted-foreground">Total Alerts</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Check Tab */}
          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  System Verification
                </CardTitle>
                <CardDescription>
                  Ensure your system meets the requirements for proctored exams
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {systemChecks.map((check, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">{check.component}</h4>
                          <p className="text-sm text-muted-foreground">{check.description}</p>
                          <p className="text-xs text-muted-foreground">Last checked: {check.lastChecked}</p>
                        </div>
                        <Badge className={getStatusColor(check.status)}>
                          {getStatusIcon(check.status)}
                          <span className="ml-1 capitalize">{check.status}</span>
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="mt-6 pt-6 border-t">
                  <Button onClick={runSystemCheck}>
                    <Camera className="w-4 h-4 mr-2" />
                    Run System Check
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences Tab */}
          <TabsContent value="preferences" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Control how and when you receive notifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Email Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive general notifications via email</p>
                  </div>
                  <Switch
                    checked={preferences.emailNotifications}
                    onCheckedChange={(checked) => updatePreference('emailNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>SMS Notifications</Label>
                    <p className="text-sm text-muted-foreground">Receive urgent alerts via text message</p>
                  </div>
                  <Switch
                    checked={preferences.smsNotifications}
                    onCheckedChange={(checked) => updatePreference('smsNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Exam Reminders</Label>
                    <p className="text-sm text-muted-foreground">Get reminded about upcoming exams</p>
                  </div>
                  <Switch
                    checked={preferences.examReminders}
                    onCheckedChange={(checked) => updatePreference('examReminders', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Grade Notifications</Label>
                    <p className="text-sm text-muted-foreground">Be notified when grades are available</p>
                  </div>
                  <Switch
                    checked={preferences.gradeNotifications}
                    onCheckedChange={(checked) => updatePreference('gradeNotifications', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Security Alerts</Label>
                    <p className="text-sm text-muted-foreground">Important account security notifications</p>
                  </div>
                  <Switch
                    checked={preferences.securityAlerts}
                    onCheckedChange={(checked) => updatePreference('securityAlerts', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Key className="w-5 h-5 mr-2" />
                  Security Settings
                </CardTitle>
                <CardDescription>Manage your account security and privacy</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Two-Factor Authentication</Label>
                    <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                  </div>
                  <Switch
                    checked={preferences.twoFactorAuth}
                    onCheckedChange={(checked) => updatePreference('twoFactorAuth', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Data Sharing</Label>
                    <p className="text-sm text-muted-foreground">Allow anonymous usage data for system improvement</p>
                  </div>
                  <Switch
                    checked={preferences.dataSharing}
                    onCheckedChange={(checked) => updatePreference('dataSharing', checked)}
                  />
                </div>

                <div className="pt-4 border-t space-y-3">
                  <Button variant="outline" className="w-full">
                    <Key className="w-4 h-4 mr-2" />
                    Change Password
                  </Button>
                  
                  <Button variant="outline" className="w-full" onClick={downloadData}>
                    <Download className="w-4 h-4 mr-2" />
                    Download My Data
                  </Button>
                  
                  <Button variant="destructive" className="w-full">
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Delete Account
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}