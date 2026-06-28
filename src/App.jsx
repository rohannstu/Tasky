import { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';
import AuthPage from './components/Auth/AuthPage';
import TaskBoard from './components/TaskBoard';
import './index.css';

function AppContent() {
  const { user, token, login, register, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isValidating = Boolean(token && !user);

  if (isValidating) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f3f4f6'
      }}>
        <p>Validating session...</p>
      </div>
    );
  }

  const handleAuthSubmit = async (formData) => {
    setAuthError('');
    setIsSubmitting(true);
    try {
      if (authMode === 'login') {
        await login(formData.email, formData.password);
      } else {
        await register(formData.name, formData.email, formData.password);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAuthToggle = () => {
    setAuthMode(prev => prev === 'login' ? 'register' : 'login');
    setAuthError('');
  };

  if (!user) {
    return (
      <AuthPage
        mode={authMode}
        onToggle={handleAuthToggle}
        onSubmit={handleAuthSubmit}
        error={authError}
        isLoading={isSubmitting}
      />
    );
  }

  return <TaskBoard user={user} onLogout={logout} />;
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;