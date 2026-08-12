import React from 'react';
import { useApp } from '../context/AppContext';
import { Users, Send, CheckCircle2, Clock, AlertCircle, Bell, Award, BookOpen } from 'lucide-react';

export const KoordinatorDashboard: React.FC = () => {
  const { halaqohs, laporanList, notifications, absensiHistory } = useApp();

  const totalReports = laporanList.length;
  const dispatchedReports = laporanList.filter(l => l.status === 'terkirim_ke_wali');
  const queueReports = laporanList.filter(l => l.status === 'menunggu_bendahara');
  const readyReports = laporanList.filter(l => l.status === 'siap_dikirim');

  const dispatchPercentage = totalReports > 0 ? (dispatchedReports.length / totalReports) * 100 : 0;

  // Dispatch activity notifications for Koordinator
  const koordinatorNotifs = notifications.filter(n => n.tipe === 'laporan' || n.tipe === 'absen');

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-800 via-indigo-700 to-indigo-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-indigo-700/60 text-indigo-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <Users className="w-3.5 h-3.5 text-amber-300" />
            Dasbor Koordinator Musyrif MTQ
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Monitoring Laporan & Aktivitas Musyrif</h2>
          <p className="text-xs sm:text-sm text-indigo-100/90 mt-1">
            Pantau status pengiriman laporan ke orang tua dan tingkat ketertiban presensi halaqoh secara real-time.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-indigo-950/40 p-3 rounded-2xl border border-indigo-500/30">
          <div className="text-right">
            <p className="text-[11px] text-indigo-200">Progres Pengiriman Laporan:</p>
            <p className="text-xl font-black text-amber-300">{dispatchedReports.length} / {totalReports} Terkirim</p>
          </div>
        </div>
      </div>

      {/* Progress Bar & Key Stats */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
          <span>Progres Pengiriman Laporan ke Orang Tua Seluruh Halaqoh</span>
          <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">{dispatchPercentage.toFixed(0)}% Selesai</span>
        </div>

        <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${dispatchPercentage}%` }}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl border border-emerald-200/60 dark:border-emerald-800/60">
            <div className="text-xs text-emerald-800 dark:text-emerald-300 font-bold">✓ Terkirim ke Wali</div>
            <div className="text-xl font-black text-emerald-700 dark:text-emerald-200 mt-1">{dispatchedReports.length} Santri</div>
          </div>

          <div className="p-3 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200/60 dark:border-blue-800/60">
            <div className="text-xs text-blue-800 dark:text-blue-300 font-bold">⚡ Siap Dikirim Musyrif</div>
            <div className="text-xl font-black text-blue-700 dark:text-blue-200 mt-1">{readyReports.length} Santri</div>
          </div>

          <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200/60 dark:border-amber-800/60">
            <div className="text-xs text-amber-800 dark:text-amber-300 font-bold">⏳ Antrean Bendahara</div>
            <div className="text-xl font-black text-amber-700 dark:text-amber-200 mt-1">{queueReports.length} Santri</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Halaqoh Dispatch Progress Grid */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" />
            Monitoring Status Laporan per Halaqoh ({halaqohs.length} Musyrif)
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {halaqohs.map(h => {
              const hLaporan = laporanList.filter(l => l.halaqohId === h.id);
              const hSent = hLaporan.filter(l => l.status === 'terkirim_ke_wali').length;
              const hTotal = hLaporan.length;

              return (
                <div key={h.id} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{h.namaHalaqoh}</span>
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-100 dark:bg-indigo-900/60 px-2 py-0.5 rounded-full">
                      {h.namaMusyrif}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Laporan Terkirim:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-100">{hSent} / {hTotal}</span>
                  </div>

                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-indigo-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${hTotal > 0 ? (hSent / hTotal) * 100 : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Live Activity Notification Feed */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            Pemberitahuan Pengiriman Real-time
          </h3>

          <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
            {koordinatorNotifs.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">Belum ada aktivitas pengiriman laporan baru.</p>
            ) : (
              koordinatorNotifs.map(n => (
                <div key={n.id} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-700/60 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800 dark:text-slate-200">{n.judul}</span>
                    <span className="text-[10px] text-slate-400">{n.waktu}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">{n.pesan}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
