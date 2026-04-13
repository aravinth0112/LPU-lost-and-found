import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Search, Menu, X, LogOut, Shield, Moon, Sun } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isAdminPage = location.pathname === '/admin';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-surface shadow-sm sticky top-0 z-50 py-4">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-primary font-bold text-xl transition-colors">
          <Search className="w-6 h-6" />
          <span>LPU Lost & Found</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-6">
          {!isAdminPage && (
            <>
              <Link to="/" className="text-secondary font-medium hover:text-primary transition-colors">Home</Link>
              <Link to="/browse" className="text-secondary font-medium hover:text-primary transition-colors">Browse</Link>
              <Link to="/report-lost" className="text-secondary font-medium hover:text-primary transition-colors">Report Lost</Link>
              <Link to="/report-found" className="text-secondary font-medium hover:text-primary transition-colors">Report Found</Link>
              {isAdmin && (
                <Link to="/admin" className="text-secondary font-medium hover:text-primary flex items-center gap-1">
                  <Shield className="w-4 h-4" /> Admin
                </Link>
              )}
            </>
          )}

          <button onClick={toggleTheme} className="text-secondary hover:text-primary transition-colors p-2 rounded-full hover:bg-surface border border-transparent shadow-sm">
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          {user ? (
            <button onClick={handleLogout} className="text-danger font-bold flex items-center gap-1 hover:opacity-80 transition-opacity">
              <LogOut className="w-4 h-4" /> Sign Out
            </button>
          ) : (
            <Link to="/login" className="btn btn-primary py-2 px-4 text-sm">Sign In</Link>
          )}
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-secondary">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-surface border-t border-border p-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          {!isAdminPage && (
            <>
              <Link to="/" className="text-secondary font-medium" onClick={() => setIsOpen(false)}>Home</Link>
              <Link to="/browse" className="text-secondary font-medium" onClick={() => setIsOpen(false)}>Browse</Link>
              <Link to="/report-lost" className="text-secondary font-medium" onClick={() => setIsOpen(false)}>Report Lost</Link>
              <Link to="/report-found" className="text-secondary font-medium" onClick={() => setIsOpen(false)}>Report Found</Link>
              {isAdmin && <Link to="/admin" className="text-secondary font-medium" onClick={() => setIsOpen(false)}>Admin</Link>}
            </>
          )}
          
          <button onClick={() => { toggleTheme(); setIsOpen(false); }} className="flex items-center gap-2 text-secondary font-medium">
            {theme === 'dark' ? <><Sun className="w-5 h-5" /> Light Mode</> : <><Moon className="w-5 h-5" /> Dark Mode</>}
          </button>
          {user ? (
            <button onClick={handleLogout} className="text-danger font-bold text-left">Sign Out</button>
          ) : (
            <Link to="/login" className="btn btn-primary block text-center" onClick={() => setIsOpen(false)}>Sign In</Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
