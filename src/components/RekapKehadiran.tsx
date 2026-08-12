import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckSquare, Download, Filter, Award, AlertTriangle, FileSpreadsheet } from 'lucide-react';
import { exportAbsensiToExcel } from '../utils/exportUtils';

export const RekapKehadiran: React.FC = () => {
  const { absensiHistory, halaqohs, santriList } = useApp();

  const [selectedHalaqohId, setSelectedHalaqohId] = useState<string>('all');
  const [periodeType, setPeriodeType] = useState<'bulanan' | 'semester'>('bulanan');

  const filteredAbsensi = absensiHistory.filter(a => {
    if (selectedHalaqohId === 'all') return true;
    return a.halaqohId === selectedHalaqohId;
  });

  // Calculate qualification
  const getKualifikasiBadge = (percentage: number) => {
    if (percentage >= 85) {
      return (
        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 font-bold text-xs px-2.5 py-1 rounded-full border border-emerald-300">
          <Award className="w-3.5 h-3.5 text-emerald-600" />
          Sangat Baik ({percentage.toFixed(0)}%)
        </span>
      );
    } else if (percentage >= 70) {
      return (
        <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 font-bold text-xs px-2.5 py-1 rounded-full border border-blue-300">
          <Award className="w-3.5 h-3.5 text-blue-600" />
          Baik ({percentage.toFixed(0)}%)
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300 font-bold text-xs px-2.5 py-1 rounded-full border border-rose-300">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />
          Kurang Baik ({percentage.toFixed(0)}%)
        </span>
      );
    }
  };

  // Group by santri stats
  const santriStats = santriList
    .filter(s => selectedHalaqohId === 'all' || s.halaqohId === selectedHalaqohId)
    .map(s => {
      let hadir = 0;
      let izin = 0;
      let sakit = 0;
      let alpa = 0;
      let totalSesi = 0;

      filteredAbsensi.forEach(a => {
        const record = a.santriAbsensi.find(sa => sa.santriId === s.id);
        if (record) {
          totalSesi++;
          if (record.status === 'Hadir') hadir++;
          else if (record.status === 'Izin') izin++;
          else if (record.status === 'Sakit') sakit++;
          else if (record.status === 'Alpa') alpa++;
        }
      });

      const percentage = totalSesi > 0 ? (hadir / totalSesi) * 100 : 100;
      const hObj = halaqohs.find(h => h.id === s.halaqohId);

      return {
        santri: s,
        halaqohName: hObj?.namaHalaqoh || '-',
        musyrifName: hObj?.namaMusyrif || '-',
        hadir,
        izin,
        sakit,
        alpa,
        totalSesi,
        percentage
      };
    });

  // Musyrif attendance stats
  const musyrifStats = halaqohs
    .filter(h => selectedHalaqohId === 'all' || h.id === selectedHalaqohId)
    .map(h => {
      let hadir = 0;
      let totalSesi = 0;

      filteredAbsensi.forEach(a => {
        if (a.halaqohId === h.id) {
          totalSesi++;
          if (a.musyrifAbsensi.status === 'Hadir') hadir++;
        }
      });

      const percentage = totalSesi > 0 ? (hadir / totalSesi) * 100 : 100;

      return {
        halaqohName: h.namaHalaqoh,
        musyrifName: h.namaMusyrif,
        hadir,
        totalSesi,
        percentage
      };
    });

  const handleExportExcel = () => {
    exportAbsensiToExcel(filteredAbsensi, halaqohs, santriList);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-700/60 text-emerald-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <CheckSquare className="w-3.5 h-3.5 text-amber-300" />
            Rekapitulasi Kehadiran & Kualifikasi
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Rekap Bulanan & Semester MTQ Darul Abidin</h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
            Kualifikasi Tingkat Kehadiran: Sangat Baik (≥85%), Baik (70-84%), dan Kurang Baik (&lt;70%)
          </p>
        </div>

        <button
          onClick={handleExportExcel}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-2"
        >
          <FileSpreadsheet className="w-4 h-4" />
          Ekspor Rekap Excel
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-emerald-600 shrink-0" />
          <select
            value={selectedHalaqohId}
            onChange={e => setSelectedHalaqohId(e.target.value)}
            className="py-2 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">Semua Halaqoh ({halaqohs.length})</option>
            {halaqohs.map(h => (
              <option key={h.id} value={h.id}>
                {h.namaHalaqoh} ({h.namaMusyrif})
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-700 w-full sm:w-auto">
          <button
            onClick={() => setPeriodeType('bulanan')}
            className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-xl transition ${
              periodeType === 'bulanan' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Rekap Bulanan
          </button>
          <button
            onClick={() => setPeriodeType('semester')}
            className={`flex-1 sm:flex-none px-4 py-1.5 text-xs font-bold rounded-xl transition ${
              periodeType === 'semester' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Rekap Semester
          </button>
        </div>
      </div>

      {/* Musyrif Attendance Recap */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-600" />
          Rekap Kehadiran Musyrif / Musyrifah ({periodeType === 'bulanan' ? 'Bulan Ini' : 'Semester 1'})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {musyrifStats.map((ms, i) => (
            <div key={i} className="p-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl">
              <p className="text-xs text-slate-400">{ms.halaqohName}</p>
              <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mt-0.5">{ms.musyrifName}</h4>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Hadir {ms.hadir} / {ms.totalSesi} Sesi
                </span>
                {getKualifikasiBadge(ms.percentage)}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Santri Attendance Recap Table */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
            Rekapitulasi Kualifikasi Kehadiran Santri
          </h3>
          <span className="text-xs text-slate-400">Total: {santriStats.length} Santri</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="p-3">Nama Santri</th>
                <th className="p-3">Halaqoh & Musyrif</th>
                <th className="p-3 text-center">Hadir</th>
                <th className="p-3 text-center">Izin</th>
                <th className="p-3 text-center">Sakit</th>
                <th className="p-3 text-center">Alpa</th>
                <th className="p-3 text-center">Kualifikasi Kehadiran</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {santriStats.map((st, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                  <td className="p-3 font-bold text-slate-800 dark:text-slate-100">
                    {st.santri.nama}
                  </td>
                  <td className="p-3 text-slate-600 dark:text-slate-300">
                    {st.halaqohName} <span className="text-xs text-slate-400">({st.musyrifName})</span>
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600 dark:text-emerald-400">{st.hadir}</td>
                  <td className="p-3 text-center font-semibold text-blue-600 dark:text-blue-400">{st.izin}</td>
                  <td className="p-3 text-center font-semibold text-amber-600 dark:text-amber-400">{st.sakit}</td>
                  <td className="p-3 text-center font-semibold text-rose-600 dark:text-rose-400">{st.alpa}</td>
                  <td className="p-3 text-center">{getKualifikasiBadge(st.percentage)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
