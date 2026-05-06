import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Shield, User, LogOut, Eye, AlertTriangle } from "lucide-react";

interface ExamHeaderProps {
  userType?: 'student' | 'admin' | 'proctor' | null;
  userName?: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  isInExam?: boolean;
  examTitle?: string;
  timeRemaining?: string;
  suspiciousActivity?: number;
}

export function ExamHeader({ 
  userType, 
  userName, 
  onNavigate, 
  onLogout,
  isInExam = false,
  examTitle,
  timeRemaining,
  suspiciousActivity = 0
}: ExamHeaderProps) {
  if (isInExam) {
    return (
      <header className="border-b bg-red-50 border-red-200">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-medium text-red-800">EXAM MODE</span>
            </div>
            {examTitle && (
              <div className="hidden md:block">
                <h2 className="font-medium">{examTitle}</h2>
              </div>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {timeRemaining && (
              <Badge variant="destructive" className="px-3 py-1">
                Time: {timeRemaining}
              </Badge>
            )}
            
            {suspiciousActivity > 0 && (
              <Badge variant="destructive" className="px-3 py-1">
                <AlertTriangle className="w-4 h-4 mr-1" />
                Warnings: {suspiciousActivity}
              </Badge>
            )}
            
            <div className="flex items-center space-x-2">
              <Eye className="w-4 h-4 text-red-600" />
              <span className="text-sm text-red-600">Being Monitored</span>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-primary-foreground" />
          </div>
          <h1 className="text-xl tracking-tight cursor-pointer" onClick={() => onNavigate('dashboard')}>
            ExamGuard Pro
          </h1>
        </div>

        {userType ? (
          <div className="flex items-center space-x-4">
            <nav className="hidden md:flex space-x-6">
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('dashboard')}
                className="flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Dashboard</span>
              </Button>
              
              {userType === 'student' && (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('dashboard')}
                    className="flex items-center space-x-2"
                  >
                    <Shield className="w-4 h-4" />
                    <span>My Exams</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('profile')}
                    className="flex items-center space-x-2"
                  >
                    <User className="w-4 h-4" />
                    <span>Profile</span>
                  </Button>
                </>
              )}
              
              {(userType === 'admin' || userType === 'proctor') && (
                <>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('exam-management')}
                    className="flex items-center space-x-2"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Manage Exams</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('monitoring')}
                    className="flex items-center space-x-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Monitor</span>
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={() => onNavigate('reports')}
                    className="flex items-center space-x-2"
                  >
                    <Shield className="w-4 h-4" />
                    <span>Reports</span>
                  </Button>
                </>
              )}
              
              <Button 
                variant="ghost" 
                onClick={() => onNavigate('help')}
                className="flex items-center space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Help</span>
              </Button>
            </nav>
            
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">Welcome, {userName}</span>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex space-x-2">
            <Button variant="outline" onClick={() => onNavigate('login')}>
              Login
            </Button>
            <Button onClick={() => onNavigate('signup')}>
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}