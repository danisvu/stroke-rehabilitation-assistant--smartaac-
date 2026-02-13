
import React from 'react';
import { View } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  title: string;
  onBack?: () => void;
  showSearch?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, title, onBack, showSearch }) => {
  return (
    <div className="h-screen flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <header className="h-20 bg-white border-b border-slate-200 flex items-center px-6 sticky top-0 z-50 shrink-0">
        <div className="flex items-center gap-4 min-w-max">
          {onBack ? (
            <button 
              onClick={onBack}
              className="flex items-center justify-center w-12 h-12 rounded-full hover:bg-slate-100 transition-colors"
            >
              <span className="material-symbols-outlined text-[#1565c1] text-3xl font-bold">arrow_back_ios_new</span>
            </button>
          ) : (
            <div className="w-12 h-12 flex items-center justify-center bg-blue-50 rounded-xl">
              <span className="material-symbols-outlined text-[#1565c1] text-3xl">record_voice_over</span>
            </div>
          )}
          <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">
            Stroke <span className="text-[#1565c1]">Rehabilitation</span>
          </h1>
        </div>

        <div className="flex-1 flex justify-center px-8">
          {showSearch ? (
            <div className="w-full max-w-xl relative">
              <input 
                className="w-full h-12 pl-12 pr-4 bg-slate-100 border-none rounded-full text-lg focus:ring-2 focus:ring-[#1565c1] focus:bg-white transition-all shadow-sm"
                placeholder="Tìm kiếm nội dung..."
                type="text"
              />
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            </div>
          ) : (
             <div className="text-xl font-bold text-slate-400 uppercase tracking-widest opacity-50">{title}</div>
          )}
        </div>

        <div className="flex items-center gap-6 min-w-max">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full text-slate-500 font-bold">
                <span className="material-symbols-outlined text-xl">wifi</span>
                <span className="text-sm">85%</span>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full text-slate-700 hover:bg-slate-200 transition-colors font-bold">
                <span className="material-symbols-outlined">settings</span>
                <span className="text-sm">Cài đặt</span>
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default Layout;
