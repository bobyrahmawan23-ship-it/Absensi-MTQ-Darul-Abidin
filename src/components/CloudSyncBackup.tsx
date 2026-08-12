import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Cloud, RefreshCw, Download, Upload, ShieldCheck, Fingerprint, Lock, Wifi, WifiOff } from 'lucide-react';

export const CloudSyncBackup: React.FC = () => {
  const {
    isOffline, toggleOffline, is2FAActive, toggle2FA, isBiometricActive, toggleBiometric,
    syncCloudNow, isSyncing, lastSyncedAt, exportBackupJSON, importBackupJSON
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (content) {
        importBackupJSON(content);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-emerald-800 to-teal-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-teal-700/60 text-teal-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <Cloud className="w-3.5 h-3.5 text-amber-300" />
            Sinkronisasi Awan & Cadangan Keamanan Dokumen
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Cloud Backup, Restorasi & Keamanan Data</h2>
          <p className="text-xs sm:text-sm text-teal-100/90 mt-1">
            Data tersimpan aman dengan sinkronisasi otomatis, enkripsi biometrik, dan dukungan mode luring.
          </p>
        </div>

        <button
          onClick={syncCloudNow}
          disabled={isSyncing || isOffline}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-2 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
          {isSyncing ? 'Menyingkronkan...' : 'Sinkronkan Sekarang'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Cloud Sync & Backup Controls */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-5">
          <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            <Cloud className="w-5 h-5 text-emerald-600" />
            Status Cadangan Awan Real-Time
          </h3>

          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Status Koneksi Cloud:</span>
              <span className={`font-bold px-2.5 py-0.5 rounded-full ${
                isOffline ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}>
                {isOffline ? 'Mode Luring (Offline Cache)' : 'Tersinkronisasi ke Cloud'}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Terakhir Ditingkatkan:</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{lastSyncedAt}</span>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Simulasi Mode Luring (Offline):</span>
              <button
                onClick={toggleOffline}
                className={`p-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1 ${
                  isOffline ? 'bg-amber-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'
                }`}
              >
                {isOffline ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
                {isOffline ? 'Luring Aktif' : 'Online'}
              </button>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">Ekspor & Impor File Cadangan</h4>
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={exportBackupJSON}
                className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-2xl shadow-sm transition flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                Unduh Cadangan Database (.json)
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex-1 py-3 px-4 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2"
              >
                <Upload className="w-4 h-4" />
                Pulihkan Data dari File
              </button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".json"
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* Right: Security, 2FA & Biometric Lock */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-5">
          <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-600" />
            Keamanan Data & Sistem Autentikasi
          </h3>

          {/* 2FA Toggle */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-indigo-500" />
                Autentikasi Dua Faktor (2FA)
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Meminta kode verifikasi tambahan saat login untuk keamanan maksimal.
              </p>
            </div>

            <button
              onClick={toggle2FA}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center ${
                is2FAActive ? 'bg-indigo-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>

          {/* Biometric Toggle */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 flex items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs text-slate-800 dark:text-slate-100 flex items-center gap-1.5">
                <Fingerprint className="w-4 h-4 text-teal-500" />
                Autentikasi Biometrik (Sidik Jari / FaceID)
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Data terenkripsi aman setelah tidak digunakan dengan sistem biometrik.
              </p>
            </div>

            <button
              onClick={toggleBiometric}
              className={`w-12 h-6 rounded-full transition-colors p-1 flex items-center ${
                isBiometricActive ? 'bg-teal-600 justify-end' : 'bg-slate-300 dark:bg-slate-700 justify-start'
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-white shadow-xs" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
