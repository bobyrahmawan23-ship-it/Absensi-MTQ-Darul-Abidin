import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { DollarSign, Clock, CheckCircle2, AlertCircle, Edit2, Search, TrendingUp } from 'lucide-react';
import { LaporanCapaianSantri } from '../types';

export const BendaharaDashboard: React.FC = () => {
  const { laporanList, updateKeuanganBendahara, halaqohs } = useApp();

  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  // Form states for financial input
  const [spp, setSpp] = useState('Rp 250.000 (Lunas)');
  const [udt, setUdt] = useState('Rp 50.000 (Lunas)');
  const [buku, setBuku] = useState('Rp 35.000');
  const [infaqLainnya, setInfaqLainnya] = useState('Rp 20.000');
  const [catatanBendahara, setCatatanBendahara] = useState('Pembayaran Lunas via Transfer');

  // Waiting reports queue
  const queueReports = laporanList.filter(l => l.status === 'menunggu_bendahara');
  const completedReports = laporanList.filter(l => l.status !== 'menunggu_bendahara');

  const activeReport = laporanList.find(l => l.id === selectedReportId) || queueReports[0];

  const handleOpenEdit = (report: LaporanCapaianSantri) => {
    setSelectedReportId(report.id);
    setSpp(report.keuangan.spp || 'Rp 250.000 (Lunas)');
    setUdt(report.keuangan.udt || 'Rp 50.000 (Lunas)');
    setBuku(report.keuangan.buku || 'Rp 35.000');
    setInfaqLainnya(report.keuangan.infaqLainnya || 'Rp 20.000');
    setCatatanBendahara(report.keuangan.catatanBendahara || 'Pembayaran Lunas');
  };

  const handleSaveKeuangan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReport) return;

    updateKeuanganBendahara(activeReport.id, {
      spp,
      udt,
      buku,
      infaqLainnya,
      catatanBendahara
    });

    setSelectedReportId(null);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-amber-600/60 text-amber-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <DollarSign className="w-3.5 h-3.5 text-amber-200" />
            Dasbor Keuangan & Antrean Bendahara
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Pengisian SPP, UDT, Buku & Infaq</h2>
          <p className="text-xs sm:text-sm text-amber-100/90 mt-1">
            Isi informasi keuangan laporan santri sebelum dikirimkan oleh Musyrif ke orang tua.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-amber-900/40 p-3 rounded-2xl border border-amber-500/30">
          <div className="text-right">
            <p className="text-[11px] text-amber-200">Antrean Menunggu:</p>
            <p className="text-xl font-black text-amber-300">{queueReports.length} Laporan</p>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Membutuhkan Input Keuangan</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            {queueReports.length} <span className="text-xs font-normal text-slate-400">Laporan</span>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Selesai Diisi Bendahara</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {completedReports.length} <span className="text-xs font-normal text-slate-400">Laporan</span>
          </div>
        </div>

        <div className="p-5 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 mb-2">
            <span className="text-xs font-semibold">Total Laporan Santri</span>
            <TrendingUp className="w-4 h-4 text-indigo-500" />
          </div>
          <div className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
            {laporanList.length} <span className="text-xs font-normal text-slate-400">Laporan</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Waiting Queue List */}
        <div className="lg:col-span-5 space-y-3">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center justify-between">
            <span>Daftar Antrean Keuangan ({queueReports.length})</span>
            {queueReports.length > 0 && (
              <span className="text-xs text-amber-600 font-semibold animate-pulse">
                • Perlu Tindakan Bendahara
              </span>
            )}
          </h3>

          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {queueReports.length === 0 ? (
              <div className="bg-white dark:bg-slate-800 p-8 text-center rounded-3xl border border-slate-200 dark:border-slate-700 text-slate-400">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Semua Antrean Selesai!</p>
                <p className="text-xs text-slate-400 mt-1">Tidak ada laporan yang menunggu pengisian keuangan.</p>
              </div>
            ) : (
              queueReports.map(lap => {
                const isSelected = activeReport?.id === lap.id;
                const hal = halaqohs.find(h => h.id === lap.halaqohId);

                return (
                  <div
                    key={lap.id}
                    onClick={() => handleOpenEdit(lap)}
                    className={`p-4 rounded-2xl cursor-pointer border transition ${
                      isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-500 shadow-sm'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{lap.bulanTahun}</span>
                      <span className="text-[11px] font-bold text-amber-600 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded-full">
                        ⏳ Menunggu Bendahara
                      </span>
                    </div>

                    <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mt-1">
                      {lap.namaSantri}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Musyrif: {lap.namaMusyrif} ({hal?.namaHalaqoh})
                    </p>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Financial Input Form */}
        <div className="lg:col-span-7">
          {activeReport ? (
            <form onSubmit={handleSaveKeuangan} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-amber-200 dark:border-amber-800/60 space-y-5">
              <div className="pb-3 border-b border-slate-100 dark:border-slate-700">
                <span className="text-xs font-bold text-amber-600 uppercase tracking-wider">
                  Form Pengisian Informasi Keuangan Bendahara
                </span>
                <h3 className="text-lg font-extrabold text-slate-800 dark:text-slate-100 mt-0.5">
                  Santri: {activeReport.namaSantri}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeReport.bulanTahun} | Musyrif: {activeReport.namaMusyrif}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    a. SPP Bulan Ini:
                  </label>
                  <input
                    type="text"
                    value={spp}
                    onChange={e => setSpp(e.target.value)}
                    placeholder="misal: Rp 250.000 (Lunas)"
                    required
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    b. UDT:
                  </label>
                  <input
                    type="text"
                    value={udt}
                    onChange={e => setUdt(e.target.value)}
                    placeholder="misal: Rp 50.000 (Lunas)"
                    required
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    c. Buku:
                  </label>
                  <input
                    type="text"
                    value={buku}
                    onChange={e => setBuku(e.target.value)}
                    placeholder="misal: Rp 35.000"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    d. Infaq Lainnya:
                  </label>
                  <input
                    type="text"
                    value={infaqLainnya}
                    onChange={e => setInfaqLainnya(e.target.value)}
                    placeholder="misal: Rp 20.000"
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Catatan / Keterangan Bendahara:
                </label>
                <input
                  type="text"
                  value={catatanBendahara}
                  onChange={e => setCatatanBendahara(e.target.value)}
                  placeholder="misal: Pembayaran via Transfer Bank Syariah Indonesia"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-amber-200" />
                  Simpan & Setujui Laporan
                </button>
              </div>
            </form>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center text-slate-400 border border-slate-200 dark:border-slate-700">
              Pilih laporan dari antrean di sebelah kiri untuk mengisi data keuangan
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
