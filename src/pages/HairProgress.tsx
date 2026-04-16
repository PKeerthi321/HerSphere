import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { ChevronLeft, Camera, Plus, Calendar, Ruler, TrendingUp, CheckCircle2, History } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

const HairProgress: React.FC = () => {
  const { user } = useAuth();
  const [logs, setLogs] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    thickness: '',
    improvements: [] as string[],
    notes: '',
    photoUrl: 'https://picsum.photos/seed/hair-progress/400/400' // Placeholder
  });

  const improvementOptions = ['Less Hair Fall', 'More Shine', 'Increased Volume', 'Healthier Scalp', 'Faster Growth'];

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'users', user.uid, 'hair_progress'),
      orderBy('date', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setLogs(data);
      setLoading(false);
    });

    return unsubscribe;
  }, [user]);

  const handleAddLog = async () => {
    if (!user) return;

    try {
      await addDoc(collection(db, 'users', user.uid, 'hair_progress'), {
        ...formData,
        thickness: Number(formData.thickness),
        date: new Date().toISOString().split('T')[0],
        createdAt: serverTimestamp()
      });
      setIsAdding(false);
      setFormData({ thickness: '', improvements: [], notes: '', photoUrl: 'https://picsum.photos/seed/hair-progress/400/400' });
      toast.success('Progress logged successfully!');
    } catch (error) {
      console.error('Error logging progress:', error);
      toast.error('Failed to log progress.');
    }
  };

  const toggleImprovement = (imp: string) => {
    setFormData(prev => ({
      ...prev,
      improvements: prev.improvements.includes(imp)
        ? prev.improvements.filter(i => i !== imp)
        : [...prev.improvements, imp]
    }));
  };

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/hair" className="text-slate-400">
            <ChevronLeft />
          </Link>
          <h1 className="text-2xl font-serif text-brand-700">Hair Progress</h1>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="w-10 h-10 bg-brand-500 text-white rounded-xl flex items-center justify-center shadow-lg"
        >
          <Plus size={20} />
        </button>
      </header>

      {/* Stats Summary */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-brand-600 mb-2">
            <History size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Entries</span>
          </div>
          <div className="text-2xl font-serif text-slate-800">{logs.length}</div>
          <div className="text-[10px] text-slate-400">Total logs</div>
        </div>
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center gap-2 text-teal-600 mb-2">
            <TrendingUp size={16} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Growth</span>
          </div>
          <div className="text-2xl font-serif text-slate-800">Stable</div>
          <div className="text-[10px] text-slate-400">Last 30 days</div>
        </div>
      </section>

      {/* Progress Timeline */}
      <div className="space-y-6">
        <h3 className="font-serif text-lg text-slate-800">Your Journey</h3>
        
        {loading ? (
          <div className="text-center py-10 text-slate-400">Loading your journey...</div>
        ) : logs.length === 0 ? (
          <div className="bg-slate-50 rounded-3xl p-10 text-center space-y-4 border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto text-slate-300">
              <Camera size={32} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-slate-600">No logs yet</p>
              <p className="text-xs text-slate-400">Start tracking your hair health journey today!</p>
            </div>
            <button 
              onClick={() => setIsAdding(true)}
              className="bg-brand-500 text-white px-6 py-2 rounded-xl text-xs font-medium"
            >
              Log First Entry
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {logs.map((log, i) => (
              <motion.div 
                key={log.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative pl-8 border-l-2 border-brand-100 pb-8 last:pb-0"
              >
                <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-brand-500 border-4 border-white shadow-sm" />
                <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-50 space-y-4">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar size={14} />
                      <span className="text-xs font-medium">{log.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-brand-600">
                      <Ruler size={14} />
                      <span className="text-xs font-bold">{log.thickness} mm</span>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-2xl overflow-hidden shrink-0 border border-slate-100">
                      <img src={log.photoUrl} alt="Progress" className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-wrap gap-1">
                        {log.improvements?.map((imp: string) => (
                          <span key={imp} className="text-[9px] font-bold bg-teal-50 text-teal-600 px-2 py-0.5 rounded-md">
                            {imp}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-slate-500 italic leading-relaxed">
                        "{log.notes || 'No notes added.'}"
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Add Log Modal */}
      <AnimatePresence>
        {isAdding && (
          <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 backdrop-blur-sm p-4">
            <motion.div 
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-md rounded-t-[2.5rem] p-8 space-y-6 shadow-2xl"
            >
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-serif text-slate-800">Log Progress</h3>
                <button onClick={() => setIsAdding(false)} className="text-slate-400">
                  <Plus size={24} className="rotate-45" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Photo Upload Placeholder */}
                <div className="w-full aspect-video bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400 gap-2">
                  <Camera size={32} />
                  <span className="text-xs font-medium">Add Photo</span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Thickness (mm)</label>
                    <input 
                      type="number" 
                      step="0.1"
                      placeholder="e.g. 0.5"
                      value={formData.thickness}
                      onChange={(e) => setFormData({ ...formData, thickness: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Improvements</label>
                    <div className="flex flex-wrap gap-2">
                      {improvementOptions.map((imp) => (
                        <button
                          key={imp}
                          onClick={() => toggleImprovement(imp)}
                          className={`px-3 py-2 rounded-xl text-[10px] font-medium transition-all ${
                            formData.improvements.includes(imp)
                              ? 'bg-teal-500 text-white shadow-md'
                              : 'bg-slate-50 text-slate-500'
                          }`}
                        >
                          {imp}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Notes</label>
                    <textarea 
                      placeholder="How does your hair feel today?"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-slate-50 border-none rounded-2xl p-4 text-sm h-24 resize-none focus:ring-2 focus:ring-brand-500/20"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleAddLog}
                  className="w-full bg-brand-600 text-white py-4 rounded-2xl font-bold shadow-xl"
                >
                  Save Entry
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HairProgress;
