
import React from 'react';

interface SOSButtonProps {
  onClick: () => void;
  floating?: boolean;
}

const SOSButton: React.FC<SOSButtonProps> = ({ onClick, floating = true }) => {
  if (!floating) {
    return (
      <button 
        onClick={onClick}
        className="w-full py-8 bg-[#d32f2f] text-white rounded-[2rem] shadow-xl flex items-center justify-center gap-4 active:scale-[0.98] transition-all"
      >
        <span className="material-symbols-outlined text-5xl">warning</span>
        <span className="text-4xl font-black uppercase tracking-widest">SOS KHẨN CẤP</span>
      </button>
    );
  }

  return (
    <button 
      onClick={onClick}
      className="fixed bottom-8 right-8 w-24 h-24 bg-[#d32f2f] text-white rounded-full shadow-2xl flex flex-col items-center justify-center border-4 border-white active:scale-90 transition-transform z-50 animate-pulse"
    >
      <span className="font-black text-2xl leading-none">SOS</span>
      <span className="text-[10px] uppercase font-bold mt-1 text-center px-2">Khẩn cấp</span>
    </button>
  );
};

export default SOSButton;
