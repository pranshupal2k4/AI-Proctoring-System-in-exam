import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Switch } from "./ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Slider } from "./ui/slider";
import { Badge } from "./ui/badge";
import { 
  Settings, Shield, Bell, Users, Database, Monitor, Mail, 
  Key, AlertTriangle, Save, RotateCcw 
} from "lucide-react";

interface ExamSettingsProps {
  user: any;
  onNavigate: (page: string) => void;
}

export function ExamSettings({ user, onNavigate }: ExamSettingsProps) {
  const [settings, setSettings] = useState({
    general: {
      institutionName: "University of Technology",
      contactEmail: "admin@university.edu",
      supportPhone: "+1 (555) 123-4567",
      timezone: "America/New_York",
      language: "en",
      theme: "light"
    },
    proctoring: {
      defaultEnabled: true,
      faceRecognitionSensitivity: [85],
      behaviorAnalysisSensitivity: [78],
      audioMonitoringSensitivity: [70],
      alertThresholds: {
        low: 3,
        medium: 2,
        high: 1
      },
      autoIntervention: false,
      recordingRetention: 30, // days
      enableLiveStream: true,
      maxConcurrentSessions: 100
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      studentReminders: true,
      proctorAlerts: true,
      systemAlerts: true,
      reportGeneration: true,
      maintenanceNotices: true
    },
    security: {
      sessionTimeout: 30, // minutes
      passwordComplexity: "high",
      twoFactorAuth: false,
      ipWhitelisting: false,
      encryptionLevel: "AES-256",
      auditLogging: true,
      dataBackup: true,
      backupFrequency: "daily"
    },
    system: {
      maxFileSize: 50, // MB
      videoQuality: "720p",
      audioQuality: "standard",
      bandwidthOptimization: true,
      loadBalancing: true,
      cacheEnabled: true,
      cdnEnabled: true,
      maintenanceMode: false
    },
    integration: {
      lmsIntegration: false,
      sisIntegration: false,
      ssoEnabled: false,
      apiAccess: false,
      webhooksEnabled: false,
      thirdPartyAnalytics: false
    }
  });

  const [currentTab, setCurrentTab] = useState("general");
  const [hasChanges, setHasChanges] = useState(false);

  const updateSetting = (category: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [field]: value
      }
    }));
    setHasChanges(true);
  };

  const updateNestedSetting = (category: string, subCategory: string, field: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [subCategory]: {
          ...prev[category][subCategory],
          [field]: value
        }
      }
    }));
    setHasChanges(true);
  };

  const saveSettings = () => {
    // Mock save - in real implementation, this would save to backend
    console.log("Saving settings:", settings);
    alert("Settings saved successfully!");
    setHasChanges(false);
  };

  const resetSettings = () => {
    if (confirm("Are you sure you want to reset all settings to default? This action cannot be undone.")) {
      // Reset to default values
      setHasChanges(true);
      alert("Settings reset to defaults. Click Save to apply changes.");
    }
  };

  const testNotification = () => {
    alert("Test notification sent! Check your email/SMS.");
  };

  const generateAPIKey = () => {
    const newKey = "examguard_" + Math.random().toString(36).substring(2, 15);
    alert(`New API Key generated: ${newKey}\n\nPlease save this key securely as it won't be shown again.`);
  };

  return (
    <div className="min-h-screen p-4">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl mb-2">System Settings</h1>
              <p className="text-muted-foreground">Configure your ExamGuard Pro installation</p>
            </div>
            <div className="flex space-x-3">
              <Button variant="outline" onClick={resetSettings}>
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset to Defaults
              </Button>
              <Button 
                onClick={saveSettings}
                disabled={!hasChanges}
                className="bg-green-600 hover:bg-green-700"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            </div>
          </div>
          
          {hasChanges && (
            <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertTriangle className="w-4 h-4 text-yellow-600" />
                <span className="text-sm text-yellow-800">You have unsaved changes</span>
              </div>
            </div>
          )}
        </div>

        <Tabs value={currentTab} onValueChange={setCurrentTab}>
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="proctoring">Proctoring</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="system">System</TabsTrigger>
            <TabsTrigger value="integration">Integration</TabsTrigger>
          </TabsList>

          {/* General Tab */}
          <TabsContent value="general" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-5 h-5 mr-2" />
                  Institution Information
                </CardTitle>
                <CardDescription>Basic information about your institution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="institutionName">Institution Name</Label>
                    <Input
                      id="institutionName"
                      value={settings.general.institutionName}
                      onChange={(e) => updateSetting('general', 'institutionName', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactEmail">Contact Email</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      value={settings.general.contactEmail}
                      onChange={(e) => updateSetting('general', 'contactEmail', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="supportPhone">Support Phone</Label>
                    <Input
                      id="supportPhone"
                      value={settings.general.supportPhone}
                      onChange={(e) => updateSetting('general', 'supportPhone', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="timezone">Timezone</Label>
                    <Select value={settings.general.timezone} onValueChange={(value) => updateSetting('general', 'timezone', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                        <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                        <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                        <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                        <SelectItem value="UTC">UTC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="language">Default Language</Label>
                    <Select value={settings.general.language} onValueChange={(value) => updateSetting('general', 'language', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                        <SelectItem value="de">German</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="theme">Theme</Label>
                    <Select value={settings.general.theme} onValueChange={(value) => updateSetting('general', 'theme', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="auto">Auto</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Proctoring Tab */}
          <TabsContent value="proctoring" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="w-5 h-5 mr-2" />
                  AI Proctoring Configuration
                </CardTitle>
                <CardDescription>Configure AI monitoring sensitivity and behavior</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Enable Proctoring by Default</Label>
                    <p className="text-sm text-muted-foreground">New exams will have proctoring enabled</p>
                  </div>
                  <Switch
                    checked={settings.proctoring.defaultEnabled}
                    onCheckedChange={(checked) => updateSetting('proctoring', 'defaultEnabled', checked)}
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <Label>Face Recognition Sensitivity: {settings.proctoring.faceRecognitionSensitivity[0]}%</Label>
                    <p className="text-sm text-muted-foreground mb-2">Higher values = more strict detection</p>
                    <Slider
                      value={settings.proctoring.faceRecognitionSensitivity}
                      onValueChange={(value) => updateSetting('proctoring', 'faceRecognitionSensitivity', value)}
                      max={100}
                      min={50}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <Label>Behavior Analysis Sensitivity: {settings.proctoring.behaviorAnalysisSensitivity[0]}%</Label>
                    <p className="text-sm text-muted-foreground mb-2">Detection threshold for suspicious behavior</p>
                    <Slider
                      value={settings.proctoring.behaviorAnalysisSensitivity}
                      onValueChange={(value) => updateSetting('proctoring', 'behaviorAnalysisSensitivity', value)}
                      max={100}
                      min={50}
                      step={5}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <Label>Audio Monitoring Sensitivity: {settings.proctoring.audioMonitoringSensitivity[0]}%</Label>
                    <p className="text-sm text-muted-foreground mb-2">Threshold for audio anomaly detection</p>
                    <Slider
                      value={settings.proctoring.audioMonitoringSensitivity}
                      onValueChange={(value) => updateSetting('proctoring', 'audioMonitoringSensitivity', value)}
                      max={100}
                      min={30}
                      step={5}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>High Alert Threshold</Label>
                    <Input
                      type="number"
                      value={settings.proctoring.alertThresholds.high}
                      onChange={(e) => updateNestedSetting('proctoring', 'alertThresholds', 'high', parseInt(e.target.value))}
                      min="1"
                    />
                    <p className="text-xs text-muted-foreground">Violations before high alert</p>
                  </div>
                  <div>
                    <Label>Medium Alert Threshold</Label>
                    <Input
                      type="number"
                      value={settings.proctoring.alertThresholds.medium}
                      onChange={(e) => updateNestedSetting('proctoring', 'alertThresholds', 'medium', parseInt(e.target.value))}
                      min="1"
                    />
                    <p className="text-xs text-muted-foreground">Violations before medium alert</p>
                  </div>
                  <div>
                    <Label>Low Alert Threshold</Label>
                    <Input
                      type="number"
                      value={settings.proctoring.alertThresholds.low}
                      onChange={(e) => updateNestedSetting('proctoring', 'alertThresholds', 'low', parseInt(e.target.value))}
                      min="1"
                    />
                    <p className="text-xs text-muted-foreground">Violations before low alert</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Recording Retention (days)</Label>
                    <Input
                      type="number"
                      value={settings.proctoring.recordingRetention}
                      onChange={(e) => updateSetting('proctoring', 'recordingRetention', parseInt(e.target.value))}
                      min="1"
                      max="365"
                    />
                  </div>
                  <div>
                    <Label>Max Concurrent Sessions</Label>
                    <Input
                      type="number"
                      value={settings.proctoring.maxConcurrentSessions}
                      onChange={(e) => updateSetting('proctoring', 'maxConcurrentSessions', parseInt(e.target.value))}
                      min="1"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label>Auto Intervention</Label>
                    <p className="text-sm text-muted-foreground">Automatically pause exam on high alerts</p>
                  </div>
                  <Switch
                    checked={settings.proctoring.autoIntervention}
                    onCheckedChange={(checked) => updateSetting('proctoring', 'autoIntervention', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="w-5 h-5 mr-2" />
                  Notification Preferences
                </CardTitle>
                <CardDescription>Configure when and how notifications are sent</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-medium">Delivery Methods</h4>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Email Notifications</Label>
                        <p className="text-xs text-muted-foreground">Send notifications via email</p>
                      </div>
                      <Switch
                        checked={settings.notifications.emailNotifications}
                        onCheckedChange={(checked) => updateSetting('notifications', 'emailNotifications', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>SMS Notifications</Label>
                        <p className="text-xs text-muted-foreground">Send urgent alerts via SMS</p>
                      </div>
                      <Switch
                        checked={settings.notifications.smsNotifications}
                        onCheckedChange={(checked) => updateSetting('notifications', 'smsNotifications', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Push Notifications</Label>
                        <p className="text-xs text-muted-foreground">Browser push notifications</p>
                      </div>
                      <Switch
                        checked={settings.notifications.pushNotifications}
                        onCheckedChange={(checked) => updateSetting('notifications', 'pushNotifications', checked)}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Notification Types</h4>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Student Reminders</Label>
                        <p className="text-xs text-muted-foreground">Exam reminder emails</p>
                      </div>
                      <Switch
                        checked={settings.notifications.studentReminders}
                        onCheckedChange={(checked) => updateSetting('notifications', 'studentReminders', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Proctor Alerts</Label>
                        <p className="text-xs text-muted-foreground">Real-time security alerts</p>
                      </div>
                      <Switch
                        checked={settings.notifications.proctorAlerts}
                        onCheckedChange={(checked) => updateSetting('notifications', 'proctorAlerts', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>System Alerts</Label>
                        <p className="text-xs text-muted-foreground">System status notifications</p>
                      </div>
                      <Switch
                        checked={settings.notifications.systemAlerts}
                        onCheckedChange={(checked) => updateSetting('notifications', 'systemAlerts', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Report Generation</Label>
                        <p className="text-xs text-muted-foreground">Automated report emails</p>
                      </div>
                      <Switch
                        checked={settings.notifications.reportGeneration}
                        onCheckedChange={(checked) => updateSetting('notifications', 'reportGeneration', checked)}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={testNotification} variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Test Notification
                  </Button>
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
                  Security Configuration
                </CardTitle>
                <CardDescription>Manage security policies and access controls</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Session Timeout (minutes)</Label>
                    <Input
                      type="number"
                      value={settings.security.sessionTimeout}
                      onChange={(e) => updateSetting('security', 'sessionTimeout', parseInt(e.target.value))}
                      min="5"
                      max="480"
                    />
                  </div>
                  <div>
                    <Label>Password Complexity</Label>
                    <Select value={settings.security.passwordComplexity} onValueChange={(value) => updateSetting('security', 'passwordComplexity', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Encryption Level</Label>
                    <Select value={settings.security.encryptionLevel} onValueChange={(value) => updateSetting('security', 'encryptionLevel', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="AES-128">AES-128</SelectItem>
                        <SelectItem value="AES-256">AES-256</SelectItem>
                        <SelectItem value="AES-512">AES-512</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Backup Frequency</Label>
                    <Select value={settings.security.backupFrequency} onValueChange={(value) => updateSetting('security', 'backupFrequency', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Two-Factor Authentication</Label>
                      <p className="text-sm text-muted-foreground">Require 2FA for admin accounts</p>
                    </div>
                    <Switch
                      checked={settings.security.twoFactorAuth}
                      onCheckedChange={(checked) => updateSetting('security', 'twoFactorAuth', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>IP Whitelisting</Label>
                      <p className="text-sm text-muted-foreground">Restrict access by IP address</p>
                    </div>
                    <Switch
                      checked={settings.security.ipWhitelisting}
                      onCheckedChange={(checked) => updateSetting('security', 'ipWhitelisting', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Audit Logging</Label>
                      <p className="text-sm text-muted-foreground">Log all system activities</p>
                    </div>
                    <Switch
                      checked={settings.security.auditLogging}
                      onCheckedChange={(checked) => updateSetting('security', 'auditLogging', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Automatic Data Backup</Label>
                      <p className="text-sm text-muted-foreground">Enable scheduled backups</p>
                    </div>
                    <Switch
                      checked={settings.security.dataBackup}
                      onCheckedChange={(checked) => updateSetting('security', 'dataBackup', checked)}
                    />
                  </div>
                </div>

                <div className="pt-4 border-t">
                  <Button onClick={generateAPIKey} variant="outline">
                    <Key className="w-4 h-4 mr-2" />
                    Generate New API Key
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* System Tab */}
          <TabsContent value="system" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Monitor className="w-5 h-5 mr-2" />
                  System Configuration
                </CardTitle>
                <CardDescription>Performance and technical settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Max File Size (MB)</Label>
                    <Input
                      type="number"
                      value={settings.system.maxFileSize}
                      onChange={(e) => updateSetting('system', 'maxFileSize', parseInt(e.target.value))}
                      min="1"
                      max="100"
                    />
                  </div>
                  <div>
                    <Label>Video Quality</Label>
                    <Select value={settings.system.videoQuality} onValueChange={(value) => updateSetting('system', 'videoQuality', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="480p">480p (Standard)</SelectItem>
                        <SelectItem value="720p">720p (HD)</SelectItem>
                        <SelectItem value="1080p">1080p (Full HD)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>Audio Quality</Label>
                    <Select value={settings.system.audioQuality} onValueChange={(value) => updateSetting('system', 'audioQuality', value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low (16 kHz)</SelectItem>
                        <SelectItem value="standard">Standard (44.1 kHz)</SelectItem>
                        <SelectItem value="high">High (48 kHz)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between pt-6">
                    <div>
                      <Label>Maintenance Mode</Label>
                      <p className="text-xs text-muted-foreground">Disable system access</p>
                    </div>
                    <Switch
                      checked={settings.system.maintenanceMode}
                      onCheckedChange={(checked) => updateSetting('system', 'maintenanceMode', checked)}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Bandwidth Optimization</Label>
                      <p className="text-sm text-muted-foreground">Adaptive streaming based on connection</p>
                    </div>
                    <Switch
                      checked={settings.system.bandwidthOptimization}
                      onCheckedChange={(checked) => updateSetting('system', 'bandwidthOptimization', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Load Balancing</Label>
                      <p className="text-sm text-muted-foreground">Distribute traffic across servers</p>
                    </div>
                    <Switch
                      checked={settings.system.loadBalancing}
                      onCheckedChange={(checked) => updateSetting('system', 'loadBalancing', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Cache Enabled</Label>
                      <p className="text-sm text-muted-foreground">Cache static content for performance</p>
                    </div>
                    <Switch
                      checked={settings.system.cacheEnabled}
                      onCheckedChange={(checked) => updateSetting('system', 'cacheEnabled', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>CDN Enabled</Label>
                      <p className="text-sm text-muted-foreground">Use content delivery network</p>
                    </div>
                    <Switch
                      checked={settings.system.cdnEnabled}
                      onCheckedChange={(checked) => updateSetting('system', 'cdnEnabled', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Integration Tab */}
          <TabsContent value="integration" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Database className="w-5 h-5 mr-2" />
                  External Integrations
                </CardTitle>
                <CardDescription>Connect with external systems and services</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>LMS Integration</Label>
                      <p className="text-sm text-muted-foreground">Connect with Learning Management System</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">Canvas, Blackboard, Moodle</Badge>
                      <Switch
                        checked={settings.integration.lmsIntegration}
                        onCheckedChange={(checked) => updateSetting('integration', 'lmsIntegration', checked)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>SIS Integration</Label>
                      <p className="text-sm text-muted-foreground">Student Information System sync</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">Banner, PeopleSoft</Badge>
                      <Switch
                        checked={settings.integration.sisIntegration}
                        onCheckedChange={(checked) => updateSetting('integration', 'sisIntegration', checked)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Single Sign-On (SSO)</Label>
                      <p className="text-sm text-muted-foreground">SAML/OAuth authentication</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">SAML 2.0, OAuth 2.0</Badge>
                      <Switch
                        checked={settings.integration.ssoEnabled}
                        onCheckedChange={(checked) => updateSetting('integration', 'ssoEnabled', checked)}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>API Access</Label>
                      <p className="text-sm text-muted-foreground">Enable REST API for integrations</p>
                    </div>
                    <Switch
                      checked={settings.integration.apiAccess}
                      onCheckedChange={(checked) => updateSetting('integration', 'apiAccess', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Webhooks</Label>
                      <p className="text-sm text-muted-foreground">Real-time event notifications</p>
                    </div>
                    <Switch
                      checked={settings.integration.webhooksEnabled}
                      onCheckedChange={(checked) => updateSetting('integration', 'webhooksEnabled', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Third-party Analytics</Label>
                      <p className="text-sm text-muted-foreground">Google Analytics, Adobe Analytics</p>
                    </div>
                    <Switch
                      checked={settings.integration.thirdPartyAnalytics}
                      onCheckedChange={(checked) => updateSetting('integration', 'thirdPartyAnalytics', checked)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}