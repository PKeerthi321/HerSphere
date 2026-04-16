import React, { useState } from 'react';
import { ChevronLeft, Search, BookOpen, Sparkles, Wind, Droplets, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const HairEducation: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Straight', 'Wavy', 'Curly', 'Coily', 'Hair Fall', 'Scalp Health'];

  const articles = [
    {
      id: 1,
      title: 'The Ultimate Guide to Curly Hair Care',
      category: 'Curly',
      excerpt: 'Learn how to keep your curls defined, hydrated, and frizz-free with these expert tips.',
      image: 'https://picsum.photos/seed/curly/400/200',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Understanding Hair Fall: Causes and Solutions',
      category: 'Hair Fall',
      excerpt: 'Hair loss can be stressful. We break down the common causes and how to address them.',
      image: 'https://picsum.photos/seed/hairfall/400/200',
      readTime: '8 min read'
    },
    {
      id: 3,
      title: 'Scalp Detox: Why You Need It',
      category: 'Scalp Health',
      excerpt: 'A healthy scalp is the foundation for healthy hair. Here is how to detox effectively.',
      image: 'https://picsum.photos/seed/scalp/400/200',
      readTime: '4 min read'
    },
    {
      id: 4,
      title: 'Straight Hair: Maintaining Volume and Shine',
      category: 'Straight',
      excerpt: 'Tips for keeping straight hair from looking flat and dull.',
      image: 'https://picsum.photos/seed/straight/400/200',
      readTime: '6 min read'
    }
  ];

  const filteredArticles = activeCategory === 'All' 
    ? articles 
    : articles.filter(a => a.category === activeCategory);

  return (
    <div className="p-6 space-y-8">
      <header className="flex items-center gap-4">
        <Link to="/hair" className="text-slate-400">
          <ChevronLeft />
        </Link>
        <h1 className="text-2xl font-serif text-brand-700">Hair Education</h1>
      </header>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text" 
          placeholder="Search articles, tips..." 
          className="w-full bg-white border border-slate-100 rounded-2xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === cat 
                ? 'bg-brand-500 text-white shadow-md' 
                : 'bg-white text-slate-500 border border-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Articles List */}
      <div className="space-y-6">
        {filteredArticles.map((article) => (
          <motion.div 
            key={article.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-50"
          >
            <img src={article.image} alt={article.title} className="w-full h-40 object-cover" />
            <div className="p-5 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-brand-600 uppercase tracking-widest">{article.category}</span>
                <span className="text-[10px] text-slate-400">{article.readTime}</span>
              </div>
              <h3 className="font-serif text-lg text-slate-800 leading-tight">{article.title}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{article.excerpt}</p>
              <button className="text-brand-600 text-xs font-bold flex items-center gap-1 pt-2">
                Read Full Article <ChevronLeft size={14} className="rotate-180" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick Tips Section */}
      <section className="bg-brand-50 rounded-3xl p-6 border border-brand-100">
        <div className="flex items-center gap-3 mb-4">
          <Sparkles size={20} className="text-brand-600" />
          <h3 className="font-serif text-brand-800">Quick Tips</h3>
        </div>
        <div className="space-y-4">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-brand-500 shrink-0 shadow-sm">
              <Droplets size={16} />
            </div>
            <p className="text-xs text-brand-700 leading-relaxed">
              <strong>Hydration is key:</strong> Drink at least 2L of water daily to keep your hair follicles healthy from the inside out.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-brand-500 shrink-0 shadow-sm">
              <Wind size={16} />
            </div>
            <p className="text-xs text-brand-700 leading-relaxed">
              <strong>Cool Rinse:</strong> Finish your hair wash with a cool water rinse to seal the cuticles and add shine.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HairEducation;
