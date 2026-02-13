
import React from 'react';
import { View } from '../types';
import SOSButton from '../components/SOSButton';

interface HomeViewProps {
  onNavigate: (view: View) => void;
  onSOS: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onSOS }) => {
  const cards = [
    { id: View.AAC_BOARD, title: 'Giao Tiếp', sub: 'Hỗ trợ tiếng nói', icon: 'campaign', color: 'bg-[#1565c1]', textColor: 'text-white' },
    { id: View.PRACTICE, title: 'Luyện Tập', sub: 'Hôm nay: 2/3 bài', icon: 'track_changes', color: 'bg-[#fb8c00]', textColor: 'text-white' },
    { id: View.MEDICINE, title: 'Thuốc', sub: '15:00 - 3 tiếng', icon: 'medication', color: 'bg-[#00a65a]', textColor: 'text-white' },
    { id: View.FAMILY, title: 'Gia Đình', sub: '3 tin nhắn mới', icon: 'groups', color: 'bg-[#9c27b0]', textColor: 'text-white' },
  ];

  return (
    <div className="h-full flex flex-col p-10 gap-10 max-w-[1400px] mx-auto w-full">
      <div className="flex flex-col gap-2">
        <h2 className="text-5xl font-black text-[#1565c1] tracking-tight">Chào Bác Hùng</h2>
        <div className="flex items-center gap-3 text-2xl text-slate-500 font-medium bg-white/50 self-start px-4 py-1 rounded-full border border-slate-200 shadow-sm">
          <span className="material-symbols-outlined">calendar_today</span>
          Thứ Ba, 13/02/2026 | 9:15 Sáng
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10 flex-1">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => onNavigate(card.id)}
            className={`${card.color} rounded-[4rem] p-10 ${card.textColor} shadow-2xl flex flex-col items-center justify-center gap-6 active:scale-95 transition-all hover:brightness-110 relative overflow-hidden group`}
          >
            {/* Decorative background icon */}
            <span className="material-symbols-outlined absolute -right-10 -bottom-10 text-[240px] opacity-10 rotate-12 group-hover:rotate-0 transition-transform">
              {card.icon}
            </span>

            {/* Main Icon Container */}
            <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner">
              <span className="material-symbols-outlined text-[80px] leading-none">{card.icon}</span>
            </div>

            <div className="text-center z-10">
              <h3 className="text-5xl font-black mb-4 tracking-tight">{card.title}</h3>
              <div className="px-8 py-3 bg-black/15 rounded-full text-xl font-bold backdrop-blur-md inline-block">
                {card.sub}
              </div>
            </div>
          </button>
        ))}
      </div>

      <div className="mt-4">
        <SOSButton onClick={onSOS} floating={false} />
      </div>
    </div>
  );
};

export default HomeView;
