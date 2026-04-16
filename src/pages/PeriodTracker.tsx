import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Droplets, ChevronLeft, ChevronRight, Plus, Heart, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay, addMonths, subMonths, isToday } from 'date-fns';
import { db } from '../firebase';
import { collection, addDoc, query, where, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { predictCyclePhaseAI } from '../services/aiService';
import { toast } from 'sonner';

const PeriodTracker: React.FC = () => {
  const { user, profile } = useAuth();
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [isPredicting, setIsPredicting] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const [logs, setLogs] = useState<any[]>([]);

  const symptoms = ['Cramps', 'Bloating', 'Headache', 'Acne', 'Fatigue', 'Mood Swings', 'Breast Tenderness', 'Nausea'];
  const moods = ['Happy', 'Calm', 'Irritable', 'Sad', 'Anxious', 'Energetic', 'Tired', 'Focused'];

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'users', user.uid, 'period_logs'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLogs(data);
    });
    return unsubscribe;
  }, [user]);

  const toggleSymptom = (s: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]
    );
  };

  const handlePredict = async () => {
    if (selectedSymptoms.length === 0 && !selectedMood) {
      toast.error('Please select at least one symptom or mood.');
      return;
    }

    setIsPredicting(true);
    try {
      const result = await predictCyclePhaseAI(selectedSymptoms, selectedMood, profile);
      setPrediction(result);
      
      // Save log to Firestore
      if (user) {
        await addDoc(collection(db, 'users', user.uid, 'period_logs'), {
          date: format(selectedDate, 'yyyy-MM-dd'),
          symptoms: selectedSymptoms,
          mood: selectedMood,
          predictedPhase: result.phase,
          createdAt: serverTimestamp()
        });
      }
      toast.success('Phase predicted and logged!');
    } catch (error) {
      console.error('Prediction error:', error);
      toast.error('Failed to predict phase. Please try again.');
    } finally {
      setIsPredicting(false);
    }
  };

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const getLogForDate = (date: Date) => {
    return logs.find(log => log.date === format(date, 'yyyy-MM-dd'));
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-slate-400">
            <ChevronLeft />
          </Link>
          <h1 className="text-2xl font-serif text-brand-700">Cycle Tracker</h1>
        </div>
        <div className="w-10 h-10 bg-brand-100 rounded-xl flex items-center justify-center text-brand-600">
          <Droplets size={20} />
        </div>
      </header>

      {/* Calendar Section */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-serif text-lg text-slate-800">{format(currentMonth, 'MMMM yyyy')}</h3>
          <div className="flex gap-2">
            <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 text-slate-400 hover:text-brand-600">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 text-slate-400 hover:text-brand-600">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className="text-[10px] font-bold text-slate-300 uppercase">{d}</span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {days.map((day) => {
            const isSelected = isSameDay(day, selectedDate);
            const isCurrentDay = isToday(day);
            const log = getLogForDate(day);
            const isPeriod = log?.predictedPhase === 'Menstrual';

            return (
              <button
                key={day.toString()}
                onClick={() => {
                  setSelectedDate(day);
                  const existingLog = getLogForDate(day);
                  if (existingLog) {
                    setSelectedSymptoms(existingLog.symptoms || []);
                    setSelectedMood(existingLog.mood || '');
                    setPrediction({ phase: existingLog.predictedPhase });
                  } else {
                    setSelectedSymptoms([]);
                    setSelectedMood('');
                    setPrediction(null);
                  }
                }}
                className={`
                  aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all relative
                  ${isSelected ? 'bg-brand-500 text-white shadow-lg scale-110 z-10' : ''}
                  ${!isSelected && isPeriod ? 'bg-rose-100 text-rose-600' : ''}
                  ${!isSelected && !isPeriod && isCurrentDay ? 'border border-brand-200 text-brand-600' : ''}
                  ${!isSelected && !isPeriod && !isCurrentDay ? 'text-slate-600 hover:bg-slate-50' : ''}
                `}
              >
                {format(day, 'd')}
                {log && !isSelected && (
                  <div className="absolute bottom-1 w-1 h-1 rounded-full bg-brand-400" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Logging Section */}
      <section className="space-y-6">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg text-slate-800">Log for {format(selectedDate, 'MMM d')}</h3>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Symptoms</p>
            <div className="flex flex-wrap gap-2">
              {symptoms.map((s) => (
                <button 
                  key={s} 
                  onClick={() => toggleSymptom(s)}
                  className={`px-4 py-2 rounded-full border text-xs transition-all ${
                    selectedSymptoms.includes(s) 
                      ? 'bg-brand-500 border-brand-500 text-white shadow-md' 
                      : 'bg-white border-slate-100 text-slate-600 hover:border-brand-200'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Mood</p>
            <div className="flex flex-wrap gap-2">
              {moods.map((m) => (
                <button 
                  key={m} 
                  onClick={() => setSelectedMood(m)}
                  className={`px-4 py-2 rounded-full border text-xs transition-all ${
                    selectedMood === m 
                      ? 'bg-brand-500 border-brand-500 text-white shadow-md' 
                      : 'bg-white border-slate-100 text-slate-600 hover:border-brand-200'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={handlePredict}
            disabled={isPredicting}
            className="w-full bg-brand-600 text-white py-4 rounded-2xl font-medium shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isPredicting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Predicting Phase...
              </>
            ) : (
              <>
                <Sparkles size={18} />
                Predict My Phase
              </>
            )}
          </button>
        </div>
      </section>

      {/* Prediction Result */}
      <AnimatePresence>
        {prediction && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-brand-50 rounded-3xl p-6 border border-brand-100 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-brand-600 shadow-sm">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h4 className="font-serif text-brand-800">Predicted Phase</h4>
                  <p className="text-xl font-bold text-brand-600">{prediction.phase}</p>
                </div>
              </div>
              <CheckCircle2 className="text-green-500" size={24} />
            </div>
            
            {prediction.explanation && (
              <div className="space-y-2">
                <p className="text-xs font-bold text-brand-400 uppercase tracking-widest">Why this phase?</p>
                <p className="text-sm text-brand-700 leading-relaxed">
                  {prediction.explanation}
                </p>
              </div>
            )}

            {prediction.tip && (
              <div className="bg-white/50 rounded-2xl p-4 border border-brand-100">
                <div className="flex items-center gap-2 text-brand-600 mb-1">
                  <Heart size={14} />
                  <span className="text-xs font-bold uppercase tracking-widest">Self-Care Tip</span>
                </div>
                <p className="text-sm text-brand-700 italic">
                  "{prediction.tip}"
                </p>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PeriodTracker;
