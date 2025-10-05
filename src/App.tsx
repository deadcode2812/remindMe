import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/shared/Navbar';
import { HomePage } from './components/HomePage';
import { LoginForm } from './components/auth/LoginForm';
import { RegisterForm } from './components/auth/RegisterForm';
import { ForgotPasswordForm } from './components/auth/ForgotPasswordForm';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { UserEvents } from './components/user/UserEvents';
import { UserDashboard } from './components/user/UserDashboard';
import { Profile } from './components/Profile';

type Page =
  | 'home'
  | 'admin-login'
  | 'user-login'
  | 'register'
  | 'admin-forgot-password'
  | 'user-forgot-password'
  | 'dashboard'
  | 'events'
  | 'profile';

function AppContent() {
  const { profile, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('home');

  useEffect(() => {
    if (profile) {
      setCurrentPage('dashboard');
    }
  }, [profile]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    if (currentPage === 'admin-login') {
      return <LoginForm type="admin" onNavigate={handleNavigate} />;
    }

    if (currentPage === 'user-login') {
      return <LoginForm type="user" onNavigate={handleNavigate} />;
    }

    if (currentPage === 'register') {
      return <RegisterForm onNavigate={handleNavigate} />;
    }

    if (currentPage === 'admin-forgot-password') {
      return <ForgotPasswordForm type="admin" onNavigate={handleNavigate} />;
    }

    if (currentPage === 'user-forgot-password') {
      return <ForgotPasswordForm type="user" onNavigate={handleNavigate} />;
    }

    return (
      <>
        <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
        <HomePage onNavigate={handleNavigate} />
      </>
    );
  }

  return (
    <>
      <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
      {currentPage === 'dashboard' && profile.role === 'admin' && <AdminDashboard />}
      {currentPage === 'dashboard' && profile.role === 'user' && <UserDashboard />}
      {currentPage === 'events' && profile.role === 'user' && <UserEvents />}
      {currentPage === 'profile' && <Profile />}
      {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
