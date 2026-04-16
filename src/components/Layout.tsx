import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Home, MessageCircle, Sparkles, Calendar, User, Settings, Heart, Activity, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const Layout: React.FC = () => {
  const { user, loading, profile } = useAuth();
  const location = useLocation();

  if (loading) return <div className="flex items-center justify-center h-screen">Loading...</div>;
  if (!user) return <Navigate to="/login" />;
  if (!profile && location.pathname !== '/onboarding') return <Navigate to="/onboarding" />;

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: MessageCircle, label: 'Chat', path: '/chat' },
    { icon: Sparkles, label: 'Skin', path: '/skin' },
    { icon: Wind, label: 'Hair', path: '/hair' },
    { icon: Calendar, label: 'Cycle', path: '/period' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <div className="mobile-container shadow-2xl">
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>
      
      <nav className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-lg border-t border-brand-100 px-6 py-3 flex justify-between items-center">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1">
              <item.icon size={24} className={isActive ? 'text-brand-600' : 'text-slate-400'} />
              <span className={`text-[10px] font-medium ${isActive ? 'text-brand-600' : 'text-slate-400'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div 
                  layoutId="nav-indicator"
                  className="w-1 h-1 rounded-full bg-brand-600 mt-0.5"
                />
              )}
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Layout;
