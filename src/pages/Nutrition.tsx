import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Utensils, Droplets, Apple, ChevronLeft, Plus, PieChart as PieChartIcon, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const Nutrition: React.FC = () => {
  const { profile } = useAuth();

  const data = [
    { name: 'Protein', value: 30, color: '#e67e5f' },
    { name: 'Carbs', value: 50, color: '#f7d9cd' },
    { name: 'Fats', value: 20, color: '#d16345' },
  ];

  const meals = [
    { time: 'Breakfast', name: 'Oatmeal with Berries', cal: 320, icon: '🥣' },
    { time: 'Lunch', name: 'Quinoa Salad with Chickpeas', cal: 450, icon: '🥗' },
    { time: 'Snack', name: 'Greek Yogurt', cal: 150, icon: '🍦' },
    { time: 'Dinner', name: 'Grilled Salmon & Asparagus', cal: 520, icon: '🐟' },
  ];

  const [waterGlasses, setWaterGlasses] = React.useState(4);

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <Link to="/" className="text-slate-400">
          <ChevronLeft />
        </Link>
        <h1 className="text-2xl font-serif text-brand-700">Nutrition Coach</h1>
      </header>

      {/* Macro Summary */}
      <section className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 flex items-center gap-6">
        <div className="w-32 h-32">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={35}
                outerRadius={50}
                paddingAngle={5}
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          <div className="text-2xl font-serif text-slate-800">1,440 <span className="text-xs font-sans text-slate-400">kcal</span></div>
          <p className="text-xs text-slate-500">Daily Goal: 1,800 kcal</p>
          <div className="flex gap-4 pt-2">
            {data.map((d) => (
              <div key={d.name} className="flex flex-col">
                <span className="text-[10px] font-bold text-slate-300 uppercase">{d.name}</span>
                <span className="text-xs font-medium text-slate-700">{d.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Water Tracker */}
      <section className="bg-blue-50 rounded-3xl p-6 border border-blue-100 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-center mb-4">
            <div className="flex items-center gap-2 text-blue-600">
              <Droplets size={20} />
              <h3 className="font-serif text-lg">Hydration</h3>
              <button 
                onClick={() => setWaterGlasses(0)}
                className="p-1 text-blue-300 hover:text-blue-500 transition-colors ml-1"
                title="Reset water intake"
              >
                <RotateCcw size={14} />
              </button>
            </div>
            <span className="text-sm font-bold text-blue-700">{waterGlasses} / 8 Glasses</span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <button 
                key={i} 
                onClick={() => setWaterGlasses(i)}
                className={`w-8 h-10 rounded-lg flex items-center justify-center transition-all ${i <= waterGlasses ? 'bg-blue-500 text-white shadow-md' : 'bg-white text-blue-200'}`}
              >
                <Droplets size={14} />
              </button>
            ))}
          </div>
          <p className="text-[10px] text-blue-400 mt-4 text-center font-medium uppercase tracking-widest">Tap a glass to log your water intake</p>
        </div>
      </section>

      {/* Meals */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-serif text-lg text-slate-800">Today's Meals</h3>
          <button className="text-brand-600 text-sm font-medium flex items-center gap-1">
            <Plus size={16} /> Log Meal
          </button>
        </div>
        <div className="space-y-3">
          {meals.map((meal, i) => (
            <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-50 flex items-center gap-4">
              <div className="text-2xl">{meal.icon}</div>
              <div className="flex-1">
                <div className="text-[10px] font-bold text-slate-300 uppercase">{meal.time}</div>
                <div className="text-sm font-medium text-slate-800">{meal.name}</div>
              </div>
              <div className="text-xs font-bold text-brand-600">{meal.cal} kcal</div>
            </div>
          ))}
        </div>
      </section>

      {/* AI Suggestion */}
      <div className="bg-brand-50 rounded-3xl p-6 border border-brand-100">
        <div className="flex items-center gap-3 mb-3">
          <Apple size={20} className="text-brand-600" />
          <h4 className="font-serif text-brand-800">Nutrition Tip</h4>
        </div>
        <p className="text-sm text-brand-700 leading-relaxed">
          Based on your profile, you might need more <strong>Iron</strong> this week. Try adding spinach or lentils to your dinner!
        </p>
      </div>
    </div>
  );
};

export default Nutrition;
