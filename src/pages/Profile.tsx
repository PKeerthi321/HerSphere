import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { auth, db } from '../firebase';
import { signOut } from 'firebase/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, LogOut, User, Heart, Save, Edit2, X, Activity, Droplets, Wind } from 'lucide-react';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    age: '',
    height: '',
    weight: '',
    skinType: '',
    hairType: '',
    lifestyle: '',
    diet: '',
  });

  React.useEffect(() => {
    if (profile && !isEditing) {
      setFormData({
        age: profile.age || '',
        height: profile.height || '',
        weight: profile.weight || '',
        skinType: profile.skinType || '',
        hairType: profile.hairType || '',
        lifestyle: profile.lifestyle || '',
        diet: profile.diet || '',
      });
    }
  }, [profile, isEditing]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate('/login');
  };

  const handleSave = async () => {
    if (!user) return;
    try {
      const profileRef = doc(db, 'users', user.uid, 'profile', 'health');
      // Convert numeric strings to numbers before saving
      const dataToSave = {
        ...formData,
        age: formData.age ? Number(formData.age) : '',
        height: formData.height ? Number(formData.height) : '',
        weight: formData.weight ? Number(formData.weight) : '',
      };
      await updateDoc(profileRef, dataToSave);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error('Error updating profile:', error);
      toast.error('Failed to update profile.');
    }
  };

  const profileFields = [
    { id: 'age', label: 'Age', icon: User, type: 'number' },
    { id: 'height', label: 'Height (cm)', icon: Activity, type: 'number' },
    { id: 'weight', label: 'Weight (kg)', icon: Activity, type: 'number' },
    { id: 'skinType', label: 'Skin Type', icon: Heart, type: 'select', options: ['Oily', 'Dry', 'Combination', 'Normal', 'Sensitive'] },
    { id: 'hairType', label: 'Hair Type', icon: Wind, type: 'select', options: ['Straight', 'Wavy', 'Curly', 'Coily'] },
    { id: 'lifestyle', label: 'Lifestyle', icon: Activity, type: 'select', options: ['Sedentary', 'Moderately Active', 'Very Active'] },
    { id: 'diet', label: 'Diet', icon: Heart, type: 'select', options: ['Vegetarian', 'Vegan', 'Non-Vegetarian', 'Pescatarian'] },
  ];

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="text-slate-400">
            <ChevronLeft />
          </Link>
          <h1 className="text-2xl font-serif text-brand-700">My Profile</h1>
        </div>
        <button 
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
          className={`p-2 rounded-xl transition-colors ${isEditing ? 'bg-green-50 text-green-600' : 'bg-brand-50 text-brand-600'}`}
        >
          {isEditing ? <Save size={20} /> : <Edit2 size={20} />}
        </button>
      </header>

      <div className="flex flex-col items-center py-4">
        <div className="w-24 h-24 rounded-3xl overflow-hidden border-4 border-white shadow-lg mb-4">
          <img src={user?.photoURL || 'https://picsum.photos/seed/user/200/200'} alt="Profile" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-xl font-serif text-slate-800">{user?.displayName}</h2>
        <p className="text-sm text-slate-400">{user?.email}</p>
      </div>

      <div className="space-y-6">
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-50 divide-y divide-slate-50">
          {profileFields.map((field) => (
            <div key={field.id} className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center text-brand-600">
                  <field.icon size={18} />
                </div>
                <span className="text-sm font-medium text-slate-700">{field.label}</span>
              </div>
              
              {isEditing ? (
                field.type === 'select' ? (
                  <select 
                    value={formData[field.id as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                    className="text-sm bg-slate-50 border-none rounded-lg px-2 py-1 focus:ring-2 focus:ring-brand-500/20"
                  >
                    {field.options?.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                ) : (
                  <input 
                    type={field.type}
                    value={formData[field.id as keyof typeof formData]}
                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                    className="text-sm bg-slate-50 border-none rounded-lg px-2 py-1 w-20 text-right focus:ring-2 focus:ring-brand-500/20"
                  />
                )
              ) : (
                <span className="text-sm text-slate-400">{profile?.[field.id] || 'Not set'}</span>
              )}
            </div>
          ))}
        </div>

        {isEditing && (
          <button 
            onClick={() => {
              setIsEditing(false);
              if (profile) {
                setFormData({
                  age: profile.age || '',
                  height: profile.height || '',
                  weight: profile.weight || '',
                  skinType: profile.skinType || '',
                  hairType: profile.hairType || '',
                  lifestyle: profile.lifestyle || '',
                  diet: profile.diet || '',
                });
              }
            }}
            className="w-full p-4 flex items-center justify-center gap-2 text-slate-500 font-medium bg-slate-100 rounded-2xl hover:bg-slate-200 transition-colors"
          >
            <X size={20} />
            Cancel Editing
          </button>
        )}

        <button 
          onClick={handleLogout}
          className="w-full p-4 flex items-center justify-center gap-3 text-rose-500 font-medium bg-rose-50 rounded-2xl hover:bg-rose-100 transition-colors"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>

      <div className="text-center pt-4">
        <p className="text-[10px] text-slate-300 uppercase tracking-widest">HerSphere AI v1.0.0</p>
      </div>
    </div>
  );
};

export default Profile;
