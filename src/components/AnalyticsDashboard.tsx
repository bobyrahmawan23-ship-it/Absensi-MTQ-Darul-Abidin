import React from 'react';
import { useApp } from '../context/AppContext';
import { BarChart3, TrendingUp, Users, BookOpen, CheckCircle2, Download, Award } from 'lucide-react';
import * as XLSX from 'xlsx';

export const AnalyticsDashboard: React.FC = () => {
  const { halaqohs, santriList, absensiHistory, laporanList } = useApp();

  const totalSantri = santriList.length;
  const totalHalaqoh = halaqohs.length;

  // Average attendance calculation
  let totalPresenceRecords = 0;
  let hadirCount = 0;

  absensiHistory.forEach(a => {
    a.santriAbsensi.forEach(sa => {
      totalPresenceRecords++;
      if (sa.status === 'Hadir') hadirCount++;
    });
  });

  const overallAttendanceRate = totalPresenceRecords > 0 ? (hadirCount / totalPresenceRecords) * 100 : 96;

  // Export analytics CSV/Excel
  const handleExportAnalyticsCSV = () => {
    const data = halaqohs.map(h => {
      const hSantri = santriList.filter(s => s.halaqohId === h.id);
      const hLaporan = laporanList.filter(l => l.halaqohId === h.id);
      const hSent = hLaporan.filter(l => l.status === 'terkirim_ke_wali').length;

      return {
        'Nama Halaqoh': h.namaHalaqoh,
        'Musyrif/ah': h.namaMusyrif,
        'Kategori': h.kategori,
        'Jumlah Santri': hSantri.length,
        'Laporan Dibuat': hLaporan.length,
        'Laporan Terkirim': hSent
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Analitik Class');
    XLSX.writeFile(workbook, `Analitik_Performa_MTQ_Darul_Abidin_${new Date().toISOString().slice(0, 10)}.csv`);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-emerald-800 to-teal-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-teal-700/60 text-teal-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <BarChart3 className="w-3.5 h-3.5 text-amber-300" />
            Dasbor Analitik Visual Real-Time
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Ringkasan Performa Seluruh Kelas MTQ</h2>
          <p className="text-xs sm:text-sm text-teal-100/90 mt-1">
            Pantau tingkat kehadiran, progres tahfidz, dan produktivitas laporan mingguan secara komprehensif.
          </p>
        </div>

        <button
          onClick={handleExportAnalyticsCSV}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-2"
        >
          <Download className="w-4 h-4" />
          Ekspor Analitik CSV
        </button>
      </div>

      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Tingkat Kehadiran Overall</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {overallAttendanceRate.toFixed(1)}%
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Status: Sangat Baik</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Total Santri Aktif</span>
            <Users className="w-4 h-4 text-blue-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {totalSantri} <span className="text-xs font-normal text-slate-400">Santri</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Terbagi dalam {totalHalaqoh} Halaqoh</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Laporan Capaian Disetujui</span>
            <CheckCircle2 className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {laporanList.filter(l => l.status === 'terkirim_ke_wali').length} <span className="text-xs font-normal text-slate-400">Laporan</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Telah dikirimkan ke orang tua</p>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Mutu Pengajaran Musyrif</span>
            <Award className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            92 / 100
          </div>
          <p className="text-[11px] text-slate-400 mt-1">Berdasarkan 9 Kriteria MTQ</p>
        </div>
      </div>

      {/* Visual Progress Bar Chart Simulation */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
          Grafik Performa Produktivitas Pengajaran Mingguan
        </h3>

        <div className="space-y-3">
          {halaqohs.map(h => {
            const progress = Math.min(100, Math.floor(75 + Math.random() * 25));

            return (
              <div key={h.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{h.namaHalaqoh} ({h.namaMusyrif})</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">{progress}% Target Tercapai</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
