import { useState } from "react";
import { ExamHeader } from "./components/ExamHeader";
import { ExamLandingPage } from "./components/ExamLandingPage";
import { ExamAuth } from "./components/ExamAuth";
import { StudentDashboard } from "./components/StudentDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { SystemCheck } from "./components/SystemCheck";
import { ExamSession } from "./components/ExamSession";
import { LiveMonitoring } from "./components/LiveMonitoring";
import { CreateExam } from "./components/CreateExam";
import { ExamReports } from "./components/ExamReports";
import { ExamSettings } from "./components/ExamSettings";
import { ExamDemo } from "./components/ExamDemo";
import { ExamManagement } from "./components/ExamManagement";
import { StudentProfile } from "./components/StudentProfile";
import { HelpSupport } from "./components/HelpSupport";
import { AboutPage } from "./components/AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return <ExamLandingPage onNavigate={handleNavigate} />;
      
      case 'login':
        return <ExamAuth type="login" onLogin={handleLogin} onNavigate={handleNavigate} />;
      
      case 'signup':
        return <ExamAuth type="signup" onLogin={handleLogin} onNavigate={handleNavigate} />;
      
      case 'admin-signup':
        return <ExamAuth type="admin-signup" onLogin={handleLogin} onNavigate={handleNavigate} />;
      
      case 'dashboard':
        if (!user) return <ExamLandingPage onNavigate={handleNavigate} />;
        return user.type === 'student' 
          ? <StudentDashboard user={user} onNavigate={handleNavigate} />
          : <AdminDashboard user={user} onNavigate={handleNavigate} />;
      
      case 'system-check':
        if (!user || user.type !== 'student') return <ExamLandingPage onNavigate={handleNavigate} />;
        return <SystemCheck user={user} onNavigate={handleNavigate} />;
      
      case 'exam-session':
        if (!user || user.type !== 'student') return <ExamLandingPage onNavigate={handleNavigate} />;
        return <ExamSession user={user} onNavigate={handleNavigate} />;
      
      case 'live-monitoring':
      case 'monitoring':
        if (!user || (user.type !== 'admin' && user.type !== 'proctor')) return <ExamLandingPage onNavigate={handleNavigate} />;
        return <LiveMonitoring user={user} onNavigate={handleNavigate} />;
      
      case 'exam-complete':
        return (
          <div className="min-h-screen flex items-center justify-center p-4">
            <div className="text-center">
              <h1 className="text-3xl mb-4">Exam Completed Successfully</h1>
              <p className="text-muted-foreground mb-6">Your responses have been submitted and recorded.</p>
              <button 
                onClick={() => handleNavigate('dashboard')}
                className="bg-primary text-primary-foreground px-6 py-3 rounded-lg"
              >
                Return to Dashboard
              </button>
            </div>
          </div>
        );
      
      case 'create-exam':
        if (!user || (user.type !== 'admin' && user.type !== 'proctor')) return <ExamLandingPage onNavigate={handleNavigate} />;
        return <CreateExam user={user} onNavigate={handleNavigate} />;
      
      case 'reports':
        if (!user || (user.type !== 'admin' && user.type !== 'proctor')) return <ExamLandingPage onNavigate={handleNavigate} />;
        return <ExamReports user={user} onNavigate={handleNavigate} />;
      
      case 'settings':
        if (!user || (user.type !== 'admin' && user.type !== 'proctor')) return <ExamLandingPage onNavigate={handleNavigate} />;
        return <ExamSettings user={user} onNavigate={handleNavigate} />;
      
      case 'demo':
        return <ExamDemo onNavigate={handleNavigate} />;
      
      case 'exam-management':
        if (!user || (user.type !== 'admin' && user.type !== 'proctor')) return <ExamLandingPage onNavigate={handleNavigate} />;
        return <ExamManagement user={user} onNavigate={handleNavigate} />;
      
      case 'profile':
        if (!user || user.type !== 'student') return <ExamLandingPage onNavigate={handleNavigate} />;
        return <StudentProfile user={user} onNavigate={handleNavigate} />;
      
      case 'help':
      case 'support':
        return <HelpSupport user={user} onNavigate={handleNavigate} />;
      
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      
      default:
        return <ExamLandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ExamHeader 
        userType={user?.type} 
        userName={user?.name} 
        onNavigate={handleNavigate} 
        onLogout={handleLogout}
        isInExam={currentPage === 'exam-session'}
        examTitle={currentPage === 'exam-session' ? 'Computer Science Final Exam' : undefined}
        timeRemaining={currentPage === 'exam-session' ? '1:23:45' : undefined}
        suspiciousActivity={currentPage === 'exam-session' ? 2 : undefined}
      />
      {renderPage()}
    </div>
  );
}