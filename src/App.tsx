import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Chat from './pages/Chat';
import SkinAnalysis from './pages/SkinAnalysis';
import PeriodTracker from './pages/PeriodTracker';
import Onboarding from './pages/Onboarding';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Nutrition from './pages/Nutrition';
import Fitness from './pages/Fitness';
import MentalWellness from './pages/MentalWellness';
import HairHealth from './pages/HairHealth';
import HairEducation from './pages/HairEducation';
import HairProgress from './pages/HairProgress';
import WellnessLibrary from './pages/WellnessLibrary';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={<Onboarding />} />
          
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/skin" element={<SkinAnalysis />} />
            <Route path="/hair" element={<HairHealth />} />
            <Route path="/hair/education" element={<HairEducation />} />
            <Route path="/hair/progress" element={<HairProgress />} />
            <Route path="/period" element={<PeriodTracker />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/fitness" element={<Fitness />} />
            <Route path="/mental" element={<MentalWellness />} />
            <Route path="/wellness" element={<WellnessLibrary />} />
            <Route path="/profile" element={<Profile />} />
          </Route>
          
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
      <Toaster position="top-center" richColors />
    </AuthProvider>
  );
}
