import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Droplets, Utensils, Activity, Heart, ChevronRight, Wind, BookOpen, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format, addDays, differenceInDays } from 'date-fns';

const Dashboard: React.FC = () => {
  const { user, profile } = useAuth();

  const nextPeriodDate = profile?.lastPeriodDate 
    ? addDays(new Date(profile.lastPeriodDate), profile.periodCycleLength || 28)
    : null;
  
  const daysUntilPeriod = nextPeriodDate 
    ? differenceInDays(nextPeriodDate, new Date())
    : null;

  const quickActions = [
    { icon: Sparkles, label: 'Skin Scan', path: '/skin', color: 'bg-rose-100 text-rose-600' },
    { icon: Wind, label: 'Hair Care', path: '/hair', color: 'bg-teal-100 text-teal-600' },
    { icon: Activity, label: 'Fitness', path: '/fitness', color: 'bg-blue-100 text-blue-600' },
    { icon: Utensils, label: 'Nutrition', path: '/nutrition', color: 'bg-orange-100 text-orange-600' },
    { icon: Heart, label: 'Mental', path: '/mental', color: 'bg-purple-100 text-purple-600' },
  ];

  const [waterGlasses, setWaterGlasses] = React.useState(4);

  return (
    <div className="p-6 space-y-8">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-serif text-brand-700">Hello, {user?.displayName?.split(' ')[0]}</h1>
          <p className="text-slate-500 text-sm">How are you feeling today?</p>
        </div>
        <Link to="/profile" className="w-12 h-12 rounded-2xl overflow-hidden border-2 border-white shadow-sm">
          <img src={user?.photoURL || 'https://picsum.photos/seed/user/100/100'} alt="Profile" />
        </Link>
      </header>

      {/* Period Tracker Card */}
      <motion.div 
        whileHover={{ y: -4 }}
        className="bg-brand-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Droplets size={20} />
            <span className="text-sm font-medium opacity-90">Cycle Tracker</span>
          </div>
          <h2 className="text-3xl font-serif mb-1">
            {daysUntilPeriod !== null && daysUntilPeriod > 0 
              ? `In ${daysUntilPeriod} days` 
              : 'Period starting soon'}
          </h2>
          <p className="text-brand-100 text-sm mb-6">Next cycle: {nextPeriodDate ? format(nextPeriodDate, 'MMM d') : 'Not set'}</p>
          <Link to="/period" className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium">
            Log Symptoms <ChevronRight size={16} />
          </Link>
        </div>
        <Droplets size={120} className="absolute -right-8 -bottom-8 text-white/10" />
      </motion.div>

      {/* Quick Actions */}
      <section>
        <h3 className="text-lg font-serif text-slate-800 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-5 gap-2">
          {quickActions.map((action) => (
            <Link key={action.path} to={action.path} className="flex flex-col items-center gap-2">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm ${action.color}`}>
                <action.icon size={20} />
              </div>
              <span className="text-[9px] font-medium text-slate-600 text-center">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* AI Suggestion & Wellness Library */}
      <section className="space-y-4">
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600">
              <Sparkles size={20} />
            </div>
            <div>
              <h4 className="font-serif text-slate-800">AI Daily Tip</h4>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">Personalized for you</p>
            </div>
          </div>
          <p className="text-slate-600 text-sm leading-relaxed italic mb-4">
            "Based on your {profile?.skinType} skin type and current cycle phase, we recommend adding a hydrating serum tonight and focusing on light yoga."
          </p>
          <Link to="/wellness" className="flex items-center justify-between bg-brand-50 p-4 rounded-2xl text-brand-700">
            <div className="flex items-center gap-3">
              <BookOpen size={18} />
              <span className="text-xs font-bold">Explore Wellness Library</span>
            </div>
            <ChevronRight size={16} />
          </Link>
        </div>
      </section>

      {/* Health Stats - Water Only */}
      <section className="relative">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          onClick={() => setWaterGlasses(prev => prev + 1)}
          className="w-full bg-blue-50 p-6 rounded-[2.5rem] border border-blue-100 flex items-center justify-between group transition-all hover:bg-blue-100/50"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-blue-500 shadow-sm group-hover:scale-110 transition-transform">
              <Droplets size={28} />
            </div>
            <div className="text-left">
              <div className="flex items-center gap-2 text-blue-600 mb-1">
                <span className="text-[10px] font-bold uppercase tracking-widest">Hydration</span>
              </div>
              <div className="text-3xl font-serif text-blue-900">{waterGlasses} <span className="text-sm font-sans text-blue-400">glasses</span></div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="text-[10px] text-blue-600/60 font-bold uppercase tracking-widest">Goal: 8</div>
            <div className="flex gap-1">
              {[...Array(8)].map((_, i) => (
                <div key={i} className={`w-1.5 h-4 rounded-full ${i < waterGlasses ? 'bg-blue-500' : 'bg-blue-200'}`} />
              ))}
            </div>
          </div>
        </motion.button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            setWaterGlasses(0);
          }}
          className="absolute top-4 right-4 p-2 text-blue-300 hover:text-blue-500 transition-colors"
          title="Reset water intake"
        >
          <RotateCcw size={16} />
        </button>
      </section>
    </div>
  );
};

export default Dashboard;
