import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Heart, Moon, Sun, ChevronLeft, MessageSquare, Music, Play, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const MentalWellness: React.FC = () => {
  const [mood, setMood] = useState<string | null>(null);

  const moods = [
    { emoji: '😊', label: 'Happy' },
    { emoji: '😌', label: 'Calm' },
    { emoji: '😔', label: 'Sad' },
    { emoji: '😤', label: 'Angry' },
    { emoji: '😰', label: 'Anxious' },
    { emoji: '😴', label: 'Tired' },
  ];

  const meditations = [
    { title: 'Morning Calm', duration: '5 min', icon: Sun, color: 'text-orange-500 bg-orange-50' },
    { title: 'Deep Sleep', duration: '15 min', icon: Moon, color: 'text-blue-500 bg-blue-50' },
    { title: 'Stress Relief', duration: '10 min', icon: Heart, color: 'text-rose-500 bg-rose-50' },
  ];

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <Link to="/" className="text-slate-400">
          <ChevronLeft />
        </Link>
        <h1 className="text-2xl font-serif text-brand-700">Mental Wellness</h1>
      </header>

      {/* Mood Journal */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <h3 className="font-serif text-lg text-slate-800 mb-4">How are you feeling?</h3>
        <div className="grid grid-cols-3 gap-4">
          {moods.map((m) => (
            <button
              key={m.label}
              onClick={() => setMood(m.label)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all ${mood === m.label ? 'bg-brand-500 text-white shadow-lg scale-105' : 'bg-slate-50 text-slate-600'}`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-[10px] font-medium">{m.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Daily Journal Prompt */}
      <section className="bg-brand-50 rounded-3xl p-6 border border-brand-100">
        <div className="flex items-center gap-3 mb-3">
          <MessageSquare size={20} className="text-brand-600" />
          <h4 className="font-serif text-brand-800">Daily Reflection</h4>
        </div>
        <p className="text-sm text-brand-700 mb-4 italic">"What are three things you're grateful for today?"</p>
        <button className="w-full bg-white text-brand-600 py-3 rounded-2xl font-bold text-sm shadow-sm">
          Write Entry
        </button>
      </section>

      {/* Meditations */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg text-slate-800">Guided Meditation</h3>
          <button className="text-brand-600 text-sm font-medium flex items-center gap-1">
            View All
          </button>
        </div>
        <div className="space-y-3">
          {meditations.map((med, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-50 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${med.color}`}>
                <med.icon size={24} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-slate-800">{med.title}</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-wider">{med.duration}</div>
              </div>
              <button className="w-10 h-10 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                <Play size={16} fill="currentColor" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Breathing Exercise */}
      <section className="bg-slate-900 rounded-3xl p-8 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="font-serif text-xl mb-2">Quick Breath</h3>
          <p className="text-xs text-slate-400 mb-6">Calm your mind in 1 minute</p>
          <motion.div
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-24 h-24 bg-brand-500/20 rounded-full mx-auto flex items-center justify-center border border-brand-500/30"
          >
            <div className="w-12 h-12 bg-brand-500 rounded-full shadow-[0_0_30px_rgba(230,126,95,0.5)]" />
          </motion.div>
          <p className="mt-6 text-sm font-medium">Inhale... Exhale...</p>
        </div>
      </section>
    </div>
  );
};

export default MentalWellness;
