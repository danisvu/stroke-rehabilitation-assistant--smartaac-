
import React, { useState } from 'react';
import { KEYBOARD_LAYOUT, QUICK_PHRASES } from '../constants';
import { speakText } from '../services/geminiService';
import SOSButton from '../components/SOSButton';

const TTSView: React.FC<{ onSOS: () => void }> = ({ onSOS }) => {
  const [inputText, setInputText] = useState('');

  const handleKeyPress = (key: string) => {
    if (key === 'BACKSPACE') {
      setInputText(prev => prev.slice(0, -1));
    } else if (key === 'ENTER') {
      speakText(inputText);
    } else if (key === 'SPACE') {
      setInputText(prev => prev + ' ');
    } else if (key === 'SHIFT' || key === '123' || key === 'LANG') {
      // Mock modifiers
    } else {
      setInputText(prev => prev + key);
    }
  };

  const handlePhraseClick = (phrase: string) => {
    setInputText(phrase);
    speakText(phrase);
  };

  return (
    <div className="h-full flex flex-col p-6 gap-6 max-w-[1280px] mx-auto w-full">
      {/* Input Section */}
      <section className="relative shrink-0">
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          className="w-full text-4xl p-10 rounded-[2.5rem] border-2 border-slate-200 bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all min-h-[200px] placeholder:text-slate-300 font-medium resize-none shadow-sm"
          placeholder="Nhấn vào bàn phím để nhập văn bản..."
        />
        <div className="absolute right-6 bottom-6 flex gap-4">
          <button 
            onClick={() => setInputText('')}
            className="flex items-center gap-2 px-8 py-5 bg-slate-100 rounded-[1.5rem] font-bold text-slate-600 hover:bg-slate-200 text-xl"
          >
            <span className="material-symbols-outlined">delete_sweep</span>
            Xóa hết
          </button>
          <button 
            onClick={() => speakText(inputText)}
            className="flex items-center gap-3 px-12 py-5 bg-primary text-white rounded-[1.5rem] font-bold text-3xl shadow-lg shadow-primary/30 hover:bg-primary/90 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-4xl">volume_up</span>
            Đọc to
          </button>
        </div>
      </section>

      {/* Phrases Section */}
      <section className="shrink-0">
        <div className="flex items-center justify-between mb-4 px-2">
          <h2 className="text-2xl font-bold text-slate-700">Câu gợi ý nhanh</h2>
          <button className="text-primary font-bold flex items-center gap-1 text-xl">
            Xem thêm <span className="material-symbols-outlined">chevron_right</span>
          </button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          {QUICK_PHRASES.map(phrase => (
            <button
              key={phrase.id}
              onClick={() => handlePhraseClick(phrase.text)}
              className={`flex items-center justify-center p-8 bg-white border-2 border-slate-100 border-l-8 ${phrase.color} rounded-[1.5rem] text-2xl font-semibold text-slate-800 text-center shadow-sm active:scale-95 transition-transform`}
            >
              {phrase.text}
            </button>
          ))}
        </div>
      </section>

      {/* Custom Keyboard */}
      <section className="mt-auto pb-4 shrink-0">
        <div className="bg-slate-200/50 p-6 rounded-[3rem] flex flex-col gap-2">
          {KEYBOARD_LAYOUT.map((row, rowIndex) => (
            <div key={rowIndex} className="flex justify-center gap-2">
              {row.map((key) => {
                let widthClass = "w-20";
                let textClass = "text-3xl font-black";
                let colorClass = "bg-white text-slate-900";

                if (key === 'SPACE') { widthClass = "w-[500px]"; textClass = "text-2xl font-bold"; }
                if (key === 'ENTER') { widthClass = "w-40"; colorClass = "bg-primary text-white"; textClass = "text-2xl font-bold"; }
                if (key === 'BACKSPACE' || key === 'SHIFT') { widthClass = "w-32"; colorClass = "bg-slate-100 text-slate-600"; }
                if (key === '123' || key === 'LANG') { widthClass = "w-24"; colorClass = "bg-slate-100 text-slate-600"; textClass = "text-xl font-bold"; }

                return (
                  <button
                    key={key}
                    onClick={() => handleKeyPress(key)}
                    className={`${widthClass} h-20 flex items-center justify-center rounded-[1.25rem] border-2 border-slate-200/50 shadow-sm active:bg-primary active:text-white transition-colors ${colorClass} ${textClass}`}
                  >
                    {key === 'BACKSPACE' && <span className="material-symbols-outlined text-4xl">backspace</span>}
                    {key === 'SHIFT' && <span className="material-symbols-outlined text-4xl">shift</span>}
                    {key === 'LANG' && <span className="material-symbols-outlined text-3xl">language</span>}
                    {key === 'SPACE' && 'Dấu cách'}
                    {key === 'ENTER' && 'Nhập'}
                    {key !== 'BACKSPACE' && key !== 'SHIFT' && key !== 'LANG' && key !== 'SPACE' && key !== 'ENTER' && key}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <footer className="py-2 flex justify-center items-center gap-12 text-slate-500 font-medium">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></span>
          Thiết bị đã kết nối Loa
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-2xl">speed</span>
          Tốc độ: Bình thường
        </div>
      </footer>

      <SOSButton onClick={onSOS} />
    </div>
  );
};

export default TTSView;
