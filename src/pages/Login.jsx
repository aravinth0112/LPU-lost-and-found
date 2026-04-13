import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useNavigate } from 'react-router-dom';
import { LogIn, Shield, AlertCircle } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('student');
  const { user, login, isAdmin } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  // Force Light Mode on Login Component exclusively
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    return () => {
      // Restore currently selected theme on un-mount
      if (theme === 'dark') document.documentElement.classList.add('dark');
    };
  }, [theme]);

  // Auto-redirect if already logged in
  useEffect(() => {
    if (user) {
      if (isAdmin) navigate('/admin', { replace: true });
      else navigate('/', { replace: true });
    }
  }, [user, isAdmin, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (selectedRole === 'admin') {
      if (email === 'admin@lpu.in' && password === 'admin123') {
        login({ email, name: 'LPU Admin', role: 'admin' });
      } else {
        setError('Invalid admin credentials. Please try again.');
      }
    } else {
      if (email && password) {
        login({ email, name: email.split('@')[0], role: 'student' });
      } else {
        setError('Please provide your student email and password');
      }
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 bg-background">
      <div className="w-full max-w-md bg-surface p-8 rounded-2xl shadow-lg border border-border">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <LogIn className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-secondary">Welcome Back</h1>
          <p className="text-secondary opacity-60 mt-2">Sign in to report or reclaim items.</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-lg flex items-center gap-3 mb-6 text-sm font-bold">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Select Role</label>
            <select
              className="form-control cursor-pointer"
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
            >
              <option value="student">Student</option>
              <option value="admin">Administrator</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="form-control"
              placeholder={selectedRole === 'admin' ? "admin@lpu.in" : "student@lpu.in"}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-secondary mb-2">Password</label>
            <input 
              type="password" 
              required
              className="form-control"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-primary w-full py-4 text-lg">
            Sign In
          </button>
        </form>

        <div className="mt-8 pt-8 border-t border-border text-center">
            <div className="flex items-center justify-center gap-2 text-xs font-bold text-secondary opacity-40 uppercase tracking-widest">
                <Shield className="w-3 h-3" /> Secure Access
            </div>
            <p className="mt-4 text-[10px] text-secondary opacity-60">
                LPU Admin? Use <code>admin@lpu.in</code> / <code>admin123</code>
            </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
