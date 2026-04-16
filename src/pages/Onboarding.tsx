import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

const steps = [
  { id: 'basics', title: 'The Basics', fields: ['age', 'height', 'weight'] },
  { id: 'skin', title: 'Skin & Hair', fields: ['skinType', 'hairType'] },
  { id: 'lifestyle', title: 'Lifestyle', fields: ['lifestyle', 'dietType'] },
  { id: 'cycle', title: 'Hormonal Health', fields: ['periodCycleLength', 'lastPeriodDate'] },
];

const Onboarding: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const [formData, setFormData] = useState<any>({
    age: 25,
    height: 165,
    weight: 60,
    skinType: 'normal',
    hairType: 'straight',
    lifestyle: 'moderately_active',
    dietType: 'balanced',
    periodCycleLength: 28,
    lastPeriodDate: new Date().toISOString().split('T')[0],
  });

  React.useEffect(() => {
    if (!loading && !user) {
      toast.error('Please login to complete your profile.');
      navigate('/login');
    }
  }, [user, loading, navigate]);

  if (loading) return <div className="flex items-center justify-center h-screen bg-brand-50 text-brand-600">Loading profile...</div>;

  const handleNext = async () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      if (!auth.currentUser) {
        toast.error('You must be signed in to complete onboarding.');
        navigate('/login');
        return;
      }

      setIsSubmitting(true);
      try {
        await setDoc(doc(db, 'users', auth.currentUser.uid, 'profile', 'health'), formData);
        await setDoc(doc(db, 'users', auth.currentUser.uid), {
          uid: auth.currentUser.uid,
          email: auth.currentUser.email,
          displayName: auth.currentUser.displayName,
          createdAt: new Date().toISOString(),
        }, { merge: true });
        
        toast.success('Welcome to HerSphere AI!');
        navigate('/');
      } catch (error: any) {
        console.error('Onboarding error:', error);
        toast.error('Failed to save your profile: ' + (error.message || 'Please try again.'));
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const updateField = (field: string, value: any) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="mobile-container p-8">
      <div className="flex justify-between items-center mb-8">
        <div className="flex gap-1">
          {steps.map((_, i) => (
            <div key={i} className={`h-1 w-8 rounded-full ${i <= currentStep ? 'bg-brand-500' : 'bg-brand-100'}`} />
          ))}
        </div>
        <span className="text-xs font-medium text-slate-400">Step {currentStep + 1} of {steps.length}</span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -20, opacity: 0 }}
          className="flex-1"
        >
          <h2 className="text-3xl font-serif text-brand-700 mb-6">{steps[currentStep].title}</h2>
          
          <div className="space-y-6">
            {currentStep === 0 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Age</label>
                  <input type="number" value={formData.age} onChange={(e) => updateField('age', parseInt(e.target.value))} className="w-full p-4 bg-white rounded-2xl border border-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Height (cm)</label>
                  <input type="number" value={formData.height} onChange={(e) => updateField('height', parseInt(e.target.value))} className="w-full p-4 bg-white rounded-2xl border border-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Weight (kg)</label>
                  <input type="number" value={formData.weight} onChange={(e) => updateField('weight', parseInt(e.target.value))} className="w-full p-4 bg-white rounded-2xl border border-slate-100" />
                </div>
              </>
            )}

            {currentStep === 1 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Skin Type</label>
                  <select value={formData.skinType} onChange={(e) => updateField('skinType', e.target.value)} className="w-full p-4 bg-white rounded-2xl border border-slate-100">
                    <option value="normal">Normal</option>
                    <option value="dry">Dry</option>
                    <option value="oily">Oily</option>
                    <option value="combination">Combination</option>
                    <option value="sensitive">Sensitive</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Hair Type</label>
                  <select value={formData.hairType} onChange={(e) => updateField('hairType', e.target.value)} className="w-full p-4 bg-white rounded-2xl border border-slate-100">
                    <option value="straight">Straight</option>
                    <option value="wavy">Wavy</option>
                    <option value="curly">Curly</option>
                    <option value="coily">Coily</option>
                  </select>
                </div>
              </>
            )}

            {currentStep === 2 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Lifestyle</label>
                  <select value={formData.lifestyle} onChange={(e) => updateField('lifestyle', e.target.value)} className="w-full p-4 bg-white rounded-2xl border border-slate-100">
                    <option value="sedentary">Sedentary</option>
                    <option value="lightly_active">Lightly Active</option>
                    <option value="moderately_active">Moderately Active</option>
                    <option value="very_active">Very Active</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Diet Type</label>
                  <select value={formData.dietType} onChange={(e) => updateField('dietType', e.target.value)} className="w-full p-4 bg-white rounded-2xl border border-slate-100">
                    <option value="balanced">Balanced</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="keto">Keto</option>
                    <option value="paleo">Paleo</option>
                  </select>
                </div>
              </>
            )}

            {currentStep === 3 && (
              <>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Average Cycle Length (days)</label>
                  <input type="number" value={formData.periodCycleLength} onChange={(e) => updateField('periodCycleLength', parseInt(e.target.value))} className="w-full p-4 bg-white rounded-2xl border border-slate-100" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">Last Period Start Date</label>
                  <input type="date" value={formData.lastPeriodDate} onChange={(e) => updateField('lastPeriodDate', e.target.value)} className="w-full p-4 bg-white rounded-2xl border border-slate-100" />
                </div>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-auto pt-8 flex gap-4">
        {currentStep > 0 && (
          <button onClick={handleBack} className="p-4 rounded-2xl border border-slate-200 text-slate-600">
            <ChevronLeft />
          </button>
        )}
        <button 
          onClick={handleNext} 
          disabled={isSubmitting}
          className="flex-1 bg-brand-500 text-white font-medium py-4 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isSubmitting ? (
            <Loader2 className="animate-spin" size={20} />
          ) : (
            <>
              {currentStep === steps.length - 1 ? 'Get Started' : 'Next'}
              <ChevronRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
