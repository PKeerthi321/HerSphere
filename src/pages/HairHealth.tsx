import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { ChevronLeft, Sparkles, AlertCircle, CheckCircle2, Info, BookOpen, Camera } from 'lucide-react';
import { Link } from 'react-router-dom';
import { analyzeHairAI } from '../services/aiService';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';

const HairHealth: React.FC = () => {
  const { profile } = useAuth();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);

  const questions = [
    { id: 'fall', text: 'How much hair fall are you noticing?', options: ['Normal', 'Slightly more', 'Significant', 'Severe'] },
    { id: 'texture', text: 'How would you describe your hair texture?', options: ['Fine', 'Medium', 'Coarse', 'Dry/Brittle'] },
    { id: 'scalp', text: 'Do you have any scalp concerns?', options: ['None', 'Dandruff', 'Itchiness', 'Oily Scalp'] },
    { id: 'diet', text: 'Is your diet rich in protein and iron?', options: ['Yes', 'Mostly', 'Rarely', 'No'] },
  ];

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    try {
      const data = await analyzeHairAI(answers, profile);
      setResult(data);
      toast.success('Analysis complete!');
    } catch (error) {
      console.error('Hair Analysis error:', error);
      toast.error('Failed to analyze hair health. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <header className="flex items-center gap-4">
        <Link to="/" className="text-slate-400">
          <ChevronLeft />
        </Link>
        <h1 className="text-2xl font-serif text-brand-700">Hair Advisor</h1>
      </header>

      {/* Quick Links */}
      <div className="grid grid-cols-2 gap-3">
        <Link to="/hair/education" className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600">
            <BookOpen size={20} />
          </div>
          <span className="text-xs font-bold text-slate-700">Education</span>
        </Link>
        <Link to="/hair/progress" className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 bg-teal-50 rounded-xl flex items-center justify-center text-teal-600">
            <Camera size={20} />
          </div>
          <span className="text-xs font-bold text-slate-700">Progress</span>
        </Link>
      </div>

      {!result ? (
        <div className="space-y-8">
          <div className="bg-brand-50 rounded-3xl p-6 border border-brand-100">
            <h3 className="font-serif text-brand-800 mb-2">Hair Assessment</h3>
            <p className="text-xs text-brand-600">Answer a few questions to get a personalized hair care plan.</p>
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
            {isAnalyzing ? 'Analyzing...' : 'Get Recommendations'}
          </button>
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-serif text-slate-800 mb-4">AI Analysis</h3>
            <div className="markdown-body text-sm text-slate-600 leading-relaxed mb-4">
              <ReactMarkdown>{result.diagnosis}</ReactMarkdown>
            </div>
            
            <div className="space-y-3">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recommendations</p>
              {result.recommendations.map((r: string, i: number) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600">{r}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-teal-50 rounded-3xl p-6 border border-teal-100">
            <div className="flex items-center gap-3 mb-3">
              <Sparkles size={20} className="text-teal-600" />
              <h4 className="font-serif text-teal-800">Daily Hair Tip</h4>
            </div>
            <p className="text-sm text-teal-700 leading-relaxed">
              Always use a wide-tooth comb on wet hair to prevent breakage. Apply a leave-in conditioner to the ends for extra protection.
            </p>
          </div>

          {result.riskLevel === 'High' && (
            <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex gap-3">
              <AlertCircle size={18} className="text-rose-600 shrink-0" />
              <p className="text-xs text-rose-700 leading-tight">
                Based on your report of severe hair loss, we strongly recommend consulting a trichologist or dermatologist for a professional evaluation.
              </p>
            </div>
          )}

          <button onClick={() => setResult(null)} className="w-full py-4 text-brand-600 font-medium">
            Retake Assessment
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default HairHealth;
