import React, { useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { LoginModal } from './components/LoginModal';
import { AbsensiHalaqoh } from './components/AbsensiHalaqoh';
import { RekapKehadiran } from './components/RekapKehadiran';
import { LaporanCapaian } from './components/LaporanCapaian';
import { BendaharaDashboard } from './components/BendaharaDashboard';
import { KoordinatorDashboard } from './components/KoordinatorDashboard';
import { KelolaHalaqoh } from './components/KelolaHalaqoh';
import { GuruBermutuDashboard } from './components/GuruBermutuDashboard';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { ProyekKolaboratif } from './components/ProyekKolaboratif';
import { CloudSyncBackup } from './components/CloudSyncBackup';

function AppContent() {
  const [activeTab, setActiveTab] = useState<string>('absensi');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'absensi':
        return <AbsensiHalaqoh />;
      case 'rekap':
        return <RekapKehadiran />;
      case 'laporan':
        return <LaporanCapaian />;
      case 'bendahara':
        return <BendaharaDashboard />;
      case 'koordinator':
        return <KoordinatorDashboard />;
      case 'guru-bermutu':
        return <GuruBermutuDashboard />;
      case 'kelola':
        return <KelolaHalaqoh />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'kolaborasi':
        return <ProyekKolaboratif />;
      case 'cloud':
        return <CloudSyncBackup />;
      default:
        return <AbsensiHalaqoh />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F1F5F9] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors font-sans antialiased flex flex-col">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openLoginModal={() => setIsLoginModalOpen(true)}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {renderTabContent()}
      </main>

      <footer className="h-10 bg-slate-100 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 sm:px-8 text-[11px] text-slate-500 dark:text-slate-400 flex-shrink-0">
        <div className="font-medium">
          MTQ Darul Abidin &copy; 2026 | Versi 4.2.0 Cloud Active
        </div>
        <div className="hidden sm:flex items-center gap-4 text-[10px]">
          <span>Sinkronisasi Terakhir: Real-time</span>
          <span className="border-l border-slate-300 dark:border-slate-700 pl-3">Sistem Presensi & Capaian Santri</span>
        </div>
      </footer>

      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
