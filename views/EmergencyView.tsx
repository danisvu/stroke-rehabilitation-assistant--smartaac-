
import React, { useEffect, useState } from 'react';

const EmergencyView: React.FC<{ onCancel: () => void }> = ({ onCancel }) => {
  const [count, setCount] = useState(3);

  useEffect(() => {
    if (count <= 0) {
      // Logic for sending emergency signal
      console.log("Emergency signal SENT!");
      return;
    }
    const timer = setTimeout(() => setCount(count - 1), 1000);
    return () => clearTimeout(timer);
  }, [count]);

  return (
    <div className="fixed inset-0 bg-red-50 z-[100] flex flex-col items-center justify-between p-12 overflow-hidden">
        {/* Status */}
        <div className="absolute top-8 right-8 flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-2 rounded-full border border-slate-200 shadow-sm">
            <span className="material-symbols-outlined text-blue-500 text-xl">location_on</span>
            <span className="text-sm font-bold text-slate-600 uppercase tracking-wider">GPS: Đã khóa vị trí</span>
        </div>

      <header className="text-center pt-10">
        <div className="bg-red-100 p-8 rounded-full inline-block mb-6">
          <span className="material-symbols-outlined text-red-600 text-[80px]">warning</span>
        </div>
        <h1 className="text-red-600 text-6xl font-black uppercase tracking-tight leading-tight">
          ĐANG GỬI TÍN HIỆU <br/> CẤP CỨU...
        </h1>
      </header>

      <main className="flex flex-col items-center">
        <div className="relative w-80 h-80 flex items-center justify-center">
          {/* Animated Circle */}
          <div className="absolute inset-0 rounded-full border-[12px] border-red-200" />
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              className="text-red-600 transition-all duration-1000 ease-linear"
              cx="160" cy="160" r="148"
              fill="transparent"
              stroke="currentColor"
              strokeWidth="12"
              strokeDasharray="930"
              strokeDashoffset={930 - (930 * (3 - count) / 3)}
              strokeLinecap="round"
            />
          </svg>
          <span className="text-red-600 text-[180px] font-black leading-none z-10">{count > 0 ? count : '!'}</span>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-800 text-3xl font-bold mb-4">Hệ thống đang chuẩn bị kết nối...</p>
          <p className="text-slate-500 text-xl max-w-lg">Sẽ gọi cho Người thân và gửi vị trí GPS sau {count} giây</p>
        </div>

        <div className="w-96 mt-10 bg-slate-200 h-4 rounded-full overflow-hidden">
            <div className="bg-red-600 h-full transition-all duration-1000 ease-linear" style={{ width: `${(3-count)/3 * 100}%` }}></div>
        </div>
      </main>

      <footer className="w-full max-w-2xl">
        <button 
          onClick={onCancel}
          className="w-full py-10 bg-white border-8 border-red-600 text-red-600 rounded-full text-5xl font-black shadow-2xl active:scale-95 transition-transform flex items-center justify-center gap-6"
        >
          <span className="material-symbols-outlined text-6xl">close</span>
          HỦY BỎ
        </button>
        <div className="flex items-center justify-center gap-3 mt-8 text-slate-400 font-bold uppercase tracking-widest text-lg">
            <span className="material-symbols-outlined">touch_app</span>
            Nhấn để dừng khẩn cấp
        </div>
      </footer>
    </div>
  );
};

export default EmergencyView;
