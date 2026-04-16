import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Camera, Upload, Sparkles, AlertCircle, ChevronLeft, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { analyzeSkinAI } from '../services/aiService';
import ReactMarkdown from 'react-markdown';

interface AnalysisResult {
  concerns: string[];
  recommendations: string[];
  scores: { acne: number; dryness: number; pigmentation: number };
  disclaimer: string;
}

const SkinAnalysis: React.FC = () => {
  const { profile } = useAuth();
  const [image, setImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeSkin = async () => {
    if (!image) return;
    setIsAnalyzing(true);
    try {
      const data = await analyzeSkinAI(image, profile);
      setResult(data);
      toast.success('Analysis complete!');
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error('Failed to analyze skin. Please try again.');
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
        <h1 className="text-2xl font-serif text-brand-700">Skin Analyzer</h1>
      </header>

      {!result ? (
        <div className="space-y-6">
          <div className="bg-white rounded-3xl p-8 border-2 border-dashed border-brand-200 flex flex-col items-center justify-center text-center space-y-4">
            {image ? (
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                <img src={image} alt="Selfie" className="w-full h-full object-cover" />
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 bg-black/50 text-white p-2 rounded-full"
                >
                  Change
                </button>
              </div>
            ) : (
              <>
                <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-500">
                  <Camera size={32} />
                </div>
                <div>
                  <h3 className="font-serif text-slate-800">Upload a Selfie</h3>
                  <p className="text-xs text-slate-400 mt-1">Make sure you're in good lighting without makeup</p>
                </div>
                <label className="bg-brand-500 text-white px-6 py-3 rounded-2xl font-medium cursor-pointer shadow-lg">
                  Select Photo
                  <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                </label>
              </>
            )}
          </div>

          <button
            onClick={analyzeSkin}
            disabled={!image || isAnalyzing}
            className="w-full bg-brand-600 text-white py-4 rounded-2xl font-medium shadow-xl disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full" />
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Start AI Analysis
              </>
            )}
          </button>

          <div className="bg-brand-50 rounded-2xl p-4 flex gap-3">
            <AlertCircle size={18} className="text-brand-600 shrink-0" />
            <p className="text-[10px] text-brand-700 leading-tight">
              Your photo is processed securely and is only used for analysis. We do not store your face data for other purposes.
            </p>
          </div>
        </div>
      ) : (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Results Summary */}
          <div className="grid grid-cols-3 gap-3">
            {Object.entries(result.scores).map(([key, value]) => (
              <div key={key} className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100 text-center">
                <div className="text-xs text-slate-400 capitalize mb-1">{key}</div>
                <div className="text-xl font-serif text-brand-600">{value}%</div>
                <div className="w-full bg-slate-100 h-1 rounded-full mt-2 overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${value}%` }}
                    className="h-full bg-brand-500"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Concerns */}
          <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-serif text-slate-800 mb-4 flex items-center gap-2">
              <Sparkles size={18} className="text-brand-500" />
              Detected Concerns
            </h3>
            <div className="flex flex-wrap gap-2">
              {result.concerns.map((c, i) => (
                <span key={i} className="bg-brand-50 text-brand-600 px-3 py-1 rounded-full text-xs font-medium">
                  {c}
                </span>
              ))}
            </div>
          </section>

          {/* Recommendations */}
          <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
            <h3 className="font-serif text-slate-800 mb-4">Recommended Routine</h3>
            <div className="space-y-3">
              {result.recommendations.map((r, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle2 size={18} className="text-green-500 shrink-0 mt-0.5" />
                  <p className="text-sm text-slate-600">{r}</p>
                </div>
              ))}
            </div>
          </section>

          <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
            <div className="markdown-body text-[10px] text-amber-700 leading-relaxed italic">
              <ReactMarkdown>{result.disclaimer}</ReactMarkdown>
            </div>
          </div>

          <button 
            onClick={() => setResult(null)}
            className="w-full py-4 text-brand-600 font-medium"
          >
            New Analysis
          </button>
        </motion.div>
      )}
    </div>
  );
};

export default SkinAnalysis;
