
import React, { useState } from 'react';
import { View } from './types';
import Layout from './components/Layout';
import HomeView from './views/HomeView';
import AACBoardView from './views/AACBoardView';
import TTSView from './views/TTSView';
import EmergencyView from './views/EmergencyView';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);

  const handleSOS = () => {
    setCurrentView(View.EMERGENCY);
  };

  const handleCancelSOS = () => {
    setCurrentView(View.HOME);
  };

  const renderContent = () => {
    switch (currentView) {
      case View.HOME:
        return (
          <Layout title="Trang Chủ">
            <HomeView onNavigate={setCurrentView} onSOS={handleSOS} />
          </Layout>
        );
      case View.AAC_BOARD:
        return (
          <Layout title="Bảng Giao Tiếp" onBack={() => setCurrentView(View.HOME)} showSearch>
            <AACBoardView onSOS={handleSOS} />
          </Layout>
        );
      case View.TTS:
        return (
          <Layout title="Giao Tiếp Văn Bản" onBack={() => setCurrentView(View.AAC_BOARD)}>
            <TTSView onSOS={handleSOS} />
          </Layout>
        );
      case View.EMERGENCY:
        return <EmergencyView onCancel={handleCancelSOS} />;
      case View.PRACTICE:
      case View.MEDICINE:
      case View.FAMILY:
        return (
          <Layout title="Đang phát triển" onBack={() => setCurrentView(View.HOME)}>
            <div className="h-full flex flex-col items-center justify-center gap-6 p-12 text-center">
              <span className="material-symbols-outlined text-[120px] text-slate-300">construction</span>
              <h2 className="text-4xl font-bold text-slate-400">Tính năng đang được hoàn thiện</h2>
              <button 
                onClick={() => setCurrentView(View.HOME)}
                className="px-12 py-5 bg-primary text-white rounded-full text-2xl font-bold shadow-lg"
              >
                Quay lại Trang Chủ
              </button>
            </div>
          </Layout>
        );
      default:
        return <HomeView onNavigate={setCurrentView} onSOS={handleSOS} />;
    }
  };

  // Special routing for 'Giao Tiếp' button on home - usually goes to selection or AAC Board
  const handleNav = (view: View) => {
    if (view === View.AAC_BOARD) {
        // Option to go to Board or TTS. For now, Board.
        setCurrentView(View.AAC_BOARD);
    } else {
        setCurrentView(view);
    }
  };

  return (
    <div className="antialiased">
      {currentView === View.HOME ? (
        <Layout title="Stroke Rehabilitation Assistant">
            <HomeView onNavigate={handleNav} onSOS={handleSOS} />
        </Layout>
      ) : renderContent()}
    </div>
  );
};

export default App;
