import React, { useState } from 'react';
import { ChevronLeft, Search, Heart, Shield, Activity, Sparkles, Apple, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const WellnessLibrary: React.FC = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'General Health', 'Mental Wellness', 'Nutrition', 'Sleep', 'Hormonal Health'];

  const tips = [
    {
      id: 1,
      title: 'Daily Hydration: The 8x8 Rule',
      category: 'Nutrition',
      content: 'Drinking eight 8-ounce glasses of water a day is a simple goal that can significantly improve energy levels and skin health.',
      icon: Apple,
      color: 'text-blue-500',
      bg: 'bg-blue-50'
    },
    {
      id: 2,
      title: 'Mindful Breathing for Stress',
      category: 'Mental Wellness',
      content: 'Just 5 minutes of deep belly breathing can lower cortisol levels and reset your nervous system during a busy day.',
      icon: Heart,
      color: 'text-rose-500',
      bg: 'bg-rose-50'
    },
    {
      id: 3,
      title: 'The Power of Magnesium',
      category: 'General Health',
      content: 'Magnesium supports over 300 biochemical reactions in the body, including muscle function and sleep quality.',
      icon: Shield,
      color: 'text-brand-600',
      bg: 'bg-brand-50'
    },
    {
      id: 4,
      title: 'Optimizing Your Sleep Sanctuary',
      category: 'Sleep',
      content: 'Keep your bedroom cool (around 65°F/18°C) and dark to trigger your body’s natural melatonin production.',
      icon: Moon,
      color: 'text-indigo-500',
      bg: 'bg-indigo-50'
    }
  ];

  const filteredTips = activeTab === 'All' 
    ? tips 
    : tips.filter(t => t.category === activeTab);

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <Link to="/" className="text-slate-400">
          <ChevronLeft />
        </Link>
        <h1 className="text-2xl font-serif text-brand-700">Wellness Library</h1>
      </header>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search health tips..." 
          className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === cat 
                ? 'bg-brand-500 text-white shadow-md' 
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Tip */}
      <section className="bg-brand-600 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-brand-200">
            <Sparkles size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Tip of the Day</span>
          </div>
          <h2 className="text-2xl font-serif leading-tight">Prioritize your protein intake for hormonal balance.</h2>
          <p className="text-sm text-brand-100 leading-relaxed">
            Consuming enough protein at breakfast helps stabilize blood sugar levels throughout the day, which is crucial for insulin sensitivity and hormonal health.
          </p>
        </div>
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
      </section>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 gap-4">
        {filteredTips.map((tip) => (
          <motion.div 
            key={tip.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-3xl shadow-sm border border-slate-50 flex gap-4"
          >
            <div className={`w-12 h-12 rounded-2xl ${tip.bg} ${tip.color} flex items-center justify-center shrink-0`}>
              <tip.icon size={24} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{tip.category}</span>
              </div>
              <h4 className="font-serif text-slate-800 leading-tight">{tip.title}</h4>
              <p className="text-xs text-slate-500 leading-relaxed">{tip.content}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Educational Articles Placeholder */}
      <section className="space-y-4">
        <h3 className="font-serif text-lg text-slate-800">Educational Articles</h3>
        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-100 flex items-center justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-700">Understanding PCOS</p>
            <p className="text-xs text-slate-400">A comprehensive guide for women.</p>
          </div>
          <button className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-600 shadow-sm">
            <ChevronLeft size={20} className="rotate-180" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default WellnessLibrary;
