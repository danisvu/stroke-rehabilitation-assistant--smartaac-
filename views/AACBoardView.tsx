
import React, { useState } from 'react';
import { AAC_ITEMS, CATEGORIES } from '../constants';
import { speakText } from '../services/geminiService';
import SOSButton from '../components/SOSButton';

const AACBoardView: React.FC<{ onSOS: () => void }> = ({ onSOS }) => {
  const [activeCategory, setActiveCategory] = useState('needs');

  const filteredItems = AAC_ITEMS.filter(item => item.category === activeCategory);

  return (
    <div className="h-full flex">
      {/* Sidebar */}
      <aside className="w-[280px] bg-white border-r border-slate-200 p-6 flex flex-col gap-6 overflow-y-auto shrink-0">
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`
              w-full py-5 px-8 rounded-full font-bold text-2xl transition-all shadow-sm
              ${activeCategory === cat.id 
                ? (cat.borderColor ? `border-4 ${cat.borderColor} text-medical` : `${cat.activeColor} text-white`)
                : `bg-slate-100 text-slate-600 hover:bg-slate-200`}
              ${cat.borderColor && activeCategory !== cat.id ? `border-4 ${cat.borderColor} text-[#ef4444]` : ''}
            `}
          >
            {cat.label}
          </button>
        ))}
      </aside>

      {/* Grid */}
      <main className="flex-1 p-8 overflow-y-auto bg-slate-50">
        <div className="grid grid-cols-3 gap-8 content-start">
          {filteredItems.map(item => (
            <button
              key={item.id}
              onClick={() => speakText(item.voiceText)}
              className="bg-white border-2 border-slate-100 rounded-[2.5rem] p-10 shadow-lg flex flex-col items-center justify-center gap-4 active:scale-95 active:ring-4 active:ring-primary/30 transition-all hover:border-primary/50"
            >
              <span className="text-8xl mb-2">{item.icon}</span>
              <span className="text-3xl font-bold text-slate-800">{item.label}</span>
            </button>
          ))}
        </div>
      </main>

      <SOSButton onClick={onSOS} />
    </div>
  );
};

export default AACBoardView;
