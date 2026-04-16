import React from 'react';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (error: any) {
      console.error('Login error:', error);
      if (error.code === 'auth/unauthorized-domain') {
        toast.error('This domain is not authorized in Firebase. Please add it to "Authorized domains" in your Firebase Console.');
      } else {
        toast.error(error.message || 'Failed to sign in. Please try again.');
      }
    }
  };

  return (
    <div className="mobile-container flex flex-col items-center justify-center p-8 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8"
      >
        <div className="w-24 h-24 bg-brand-500 rounded-3xl flex items-center justify-center shadow-lg mb-4 mx-auto">
          <Sparkles size={48} className="text-white" />
        </div>
        <h1 className="text-4xl font-serif text-brand-700 mb-2">HerSphere AI</h1>
        <p className="text-slate-500">Your personalized wellness companion</p>
      </motion.div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleLogin}
        className="w-full bg-white text-slate-700 font-medium py-4 px-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center gap-3 mb-4"
      >
        <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
        Continue with Google
      </motion.button>
      
      <p className="text-xs text-slate-400 mt-8 px-4">
        By continuing, you agree to our Terms of Service and Privacy Policy.
      </p>
    </div>
  );
};

export default Login;
