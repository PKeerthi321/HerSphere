import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, Play, Clock, ChevronLeft, Flame, Heart, Sparkles, CheckCircle2, History, Plus, X, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { analyzeFitnessAI } from '../services/aiService';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';

const Fitness: React.FC = () => {
  const { user, profile } = useAuth();
  const [answers, setAnswers] = useState<any>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [completedWorkouts, setCompletedWorkouts] = useState<any[]>([]);
  const [isLogging, setIsLogging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<'plan' | 'history'>('plan');

  const [logData, setLogData] = useState({
    title: '',
    type: 'Strength',
    duration: '',
    intensity: 'Medium',
    notes: ''
  });

  const questions = [
    { id: 'goal', text: 'What is your primary fitness goal?', options: ['Weight Loss', 'Muscle Gain', 'Flexibility', 'General Health'] },
    { id: 'level', text: 'What is your current fitness level?', options: ['Beginner', 'Intermediate', 'Advanced'] },
    { id: 'time', text: 'How much time can you dedicate daily?', options: ['15-20 min', '30-45 min', '1 hour+'] },
    { id: 'preference', text: 'What type of exercise do you enjoy?', options: ['Yoga/Pilates', 'HIIT/Cardio', 'Strength Training', 'Walking'] },
  ];

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'users', user.uid, 'workouts'),
      orderBy('date', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCompletedWorkouts(data);
    });
    return unsubscribe;
  }, [user]);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const data = await analyzeFitnessAI(answers, profile);
      setResult(data);
      toast.success('Fitness plan generated!');
    } catch (error) {
      console.error('Fitness Analysis error:', error);
      toast.error('Failed to generate fitness plan. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLogWorkout = async () => {
    if (!user || !logData.title || !logData.duration) {
      toast.error('Please fill in the workout title and duration.');
      return;
    }

    setIsSubmitting(true);
    try {
      await addDoc(collection(db, 'users', user.uid, 'workouts'), {
        ...logData,
        duration: Number(logData.duration),
        date: new Date().toISOString().split('T')[0],
        completed: true,
        createdAt: serverTimestamp()
      });
      setIsLogging(false);
      setLogData({ title: '', type: 'Strength', duration: '', intensity: 'Medium', notes: '' });
      toast.success('Workout logged successfully!');
    } catch (error) {
      console.error('Error logging workout:', error);
      toast.error('Failed to log workout.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const startLoggingFromRecommendation = (workout: any) => {
    setLogData({
      title: workout.title,
      type: workout.type,
      duration: workout.duration.replace(/[^0-9]/g, ''),
      intensity: workout.intensity,
      notes: ''
    });
    setIsLogging(true);
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-slate-400">
            <ChevronLeft />
          </Link>
          <h1 className="text-2xl font-serif text-brand-700">Fitness Planner</h1>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('plan')}
            className={`p-2 rounded-xl transition-all ${activeTab === 'plan' ? 'bg-brand-100 text-brand-600' : 'text-slate-400'}`}
          >
            <Sparkles size={20} />
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`p-2 rounded-xl transition-all ${activeTab === 'history' ? 'bg-brand-100 text-brand-600' : 'text-slate-400'}`}
          >
            <History size={20} />
          </button>
        </div>
      </header>

      {activeTab === 'plan' ? (
        <>
          {!result ? (
            <div className="space-y-8">
              <div className="bg-brand-50 rounded-3xl p-6 border border-brand-100">
                <h3 className="font-serif text-brand-800 mb-2">Personalized Assessment</h3>
                <p className="text-xs text-brand-600">Answer these questions to help HerSphere AI build your custom plan.</p>
              </div>

              <div className="space-y-6">
                {questions.map((q, i) => (
                  <div key={q.id} className="space-y-3">
                    <p className="text-sm font-medium text-slate-700">{i + 1}. {q.text}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {q.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAnswers({ ...answers, [q.id]: opt })}
                          className={`p-3 rounded-xl text-xs font-medium border transition-all ${answers[q.id] === opt ? 'bg-brand-500 border-brand-500 text-white shadow-md' : 'bg-white border-slate-100 text-slate-600'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleAnalyze}
                disabled={Object.keys(answers).length < questions.length || isAnalyzing}
                className="w-full bg-brand-600 text-white py-4 rounded-2xl font-medium shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" size={20} /> : 'Create My Plan'}
              </button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              {/* Summary */}
              <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
                <h3 className="font-serif text-slate-800 mb-3 flex items-center gap-2">
                  <Sparkles size={18} className="text-brand-500" />
                  Your Strategy
                </h3>
                <div className="markdown-body text-sm text-slate-600 leading-relaxed">
                  <ReactMarkdown>{result.summary}</ReactMarkdown>
                </div>
              </section>

              {/* Cycle-Based Tip */}
              <div className="bg-brand-600 rounded-3xl p-6 text-white shadow-xl">
                <div className="flex items-center gap-3 mb-4">
                  <Heart size={20} />
                  <h3 className="font-serif text-lg">Cycle-Sync Training</h3>
                </div>
                <div className="markdown-body text-sm text-brand-100 leading-relaxed">
                  <ReactMarkdown>{result.cycleTip}</ReactMarkdown>
                </div>
              </div>

              {/* Workouts List */}
              <section className="space-y-4">
                <h3 className="font-serif text-lg text-slate-800">Recommended Workouts</h3>
                <div className="space-y-4">
                  {result.workouts.map((workout: any, i: number) => (
                    <motion.div 
                      key={i}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100"
                    >
                      <div className="h-24 relative bg-brand-50 flex items-center justify-center">
                        <Activity size={40} className="text-brand-200" />
                        <button 
                          onClick={() => startLoggingFromRecommendation(workout)}
                          className="absolute bottom-3 right-3 w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-lg"
                        >
                          <CheckCircle2 size={20} />
                        </button>
                      </div>
                      <div className="p-4">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-serif text-slate-800">{workout.title}</h4>
                          <span className="text-[10px] font-bold bg-brand-50 text-brand-600 px-2 py-1 rounded-md uppercase">{workout.type}</span>
                        </div>
                        <div className="flex items-center gap-4 text-xs text-slate-400">
                          <span className="flex items-center gap-1"><Clock size={12} /> {workout.duration}</span>
                          <span className="flex items-center gap-1"><Activity size={12} /> {workout.intensity}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </section>

              <button onClick={() => setResult(null)} className="w-full py-4 text-brand-600 font-medium">
                Retake Assessment
              </button>
            </motion.div>
          )}
        </>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-lg text-slate-800">Workout History</h3>
            <button 
              onClick={() => setIsLogging(true)}
              className="flex items-center gap-2 bg-brand-50 text-brand-600 px-4 py-2 rounded-xl text-xs font-bold"
            >
              <Plus size={16} /> Log Manual
            </button>
          </div>

          {completedWorkouts.length === 0 ? (
            <div className="text-center py-20 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
              <Activity size={40} className="mx-auto text-slate-300 mb-4" />
              <p className="text-sm text-slate-500">No workouts logged yet.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {completedWorkouts.map((workout) => (
                <div key={workout.id} className="bg-white p-5 rounded-3xl shadow-sm border border-slate-50 flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600">
                    <Activity size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start">
                      <h4 className="font-serif text-slate-800">{workout.title}</h4>
                      <span className="text-[10px] text-slate-400 font-medium">{workout.date}</span>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] font-bold text-brand-500 uppercase">{workout.type}</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={10} /> {workout.duration} min</span>
                      <span className="text-[10px] text-slate-400 flex items-center gap-1"><Flame size={10} /> {workout.intensity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Log Workout Modal */}
      <AnimatePresence>
        {isLogging && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[2.5rem] p-8 space-y-6 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-serif text-slate-800">Log Workout</h3>
                <button onClick={() => setIsLogging(false)} className="text-slate-400">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Workout Title</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Morning Yoga"
                    value={logData.title}
                    onChange={(e) => setLogData({ ...logData, title: e.target.value })}
                    className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-brand-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Type</label>
                    <select 
                      value={logData.type}
                      onChange={(e) => setLogData({ ...logData, type: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-brand-500/20"
                    >
                      {['Strength', 'Cardio', 'Yoga', 'Pilates', 'Walking', 'HIIT'].map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Duration (min)</label>
                    <input 
                      type="number" 
                      placeholder="30"
                      value={logData.duration}
                      onChange={(e) => setLogData({ ...logData, duration: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Intensity</label>
                  <div className="flex gap-2">
                    {['Low', 'Medium', 'High'].map((level) => (
                      <button
                        key={level}
                        onClick={() => setLogData({ ...logData, intensity: level })}
                        className={`flex-1 py-3 rounded-xl text-xs font-medium transition-all ${
                          logData.intensity === level 
                            ? 'bg-brand-500 text-white shadow-md' 
                            : 'bg-slate-50 text-slate-500'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={handleLogWorkout}
                  disabled={isSubmitting}
                  className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2"
                >
                  {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Save Workout'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Fitness;
