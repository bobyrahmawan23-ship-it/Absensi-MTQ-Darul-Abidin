import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LaporanCapaianSantri, ProgramPerbaikanBacaan, ProgramTahfidz, ProgramItqon } from '../types';
import {
  BookOpen, Plus, Send, FileText, FileSpreadsheet, FileCode, CheckCircle2,
  Clock, AlertCircle, Edit, ExternalLink, Sparkles, User, Search
} from 'lucide-react';
import {
  formatLaporanWhatsAppText, openWhatsAppReport,
  exportLaporanToPDF, exportLaporanToWord, exportLaporanToExcel
} from '../utils/exportUtils';

export const LaporanCapaian: React.FC = () => {
  const {
    laporanList, saveDraftLaporanMusyrif, markLaporanTerkirim,
    santriList, halaqohs, currentUser
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLaporan, setSelectedLaporan] = useState<LaporanCapaianSantri | null>(laporanList[0] || null);
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // New report form state
  const [selectedSantriId, setSelectedSantriId] = useState(santriList[0]?.id || '');
  const [bulanTahun, setBulanTahun] = useState('Bulan April 2026');
  const [tanggalData, setTanggalData] = useState('31/07/2026');

  // Program 1: Perbaikan Bacaan
  const [jilid, setJilid] = useState('1 (satu)');
  const [halamanCapaian, setHalamanCapaian] = useState('Halaman 49');
  const [standardisasi, setStandardisasi] = useState<'Proses' | 'Lulus' | 'Tuntas'>('Proses');
  const [capaianKhotmah, setCapaianKhotmah] = useState('QS. Al Alaq:1-12');

  // Program 2: Tahfidz
  const [totalHafalan, setTotalHafalan] = useState('10 halaman (Juz 30)');
  const [hafalanTerakhir, setHafalanTerakhir] = useState('QS.Asy-Syams :14');

  // Program 3: Itqon
  const [murojaah1Bulan, setMurojaah1Bulan] = useState('-');
  const [ujianHafalan, setUjianHafalan] = useState('-');
  const [tasmi, setTasmi] = useState('-');

  // Program 4: Motivasi
  const [motivasiSaran, setMotivasiSaran] = useState(
    'Masya Allah, pertahankan semangat dan tingkatkan fokus dalam belajarnya, ya. Semoga Allah SWT memberi ananda kemudahan dalam setiap urusan. Baarakallaahu fiik. 🤍'
  );

  const filteredLaporan = laporanList.filter(l =>
    l.namaSantri.toLowerCase().includes(searchQuery.toLowerCase()) ||
    l.namaMusyrif.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const santriObj = santriList.find(s => s.id === selectedSantriId);
    if (!santriObj) return;

    const halObj = halaqohs.find(h => h.id === santriObj.halaqohId);

    saveDraftLaporanMusyrif({
      santriId: santriObj.id,
      halaqohId: santriObj.halaqohId,
      bulanTahun,
      tanggalData,
      namaMusyrif: halObj?.namaMusyrif || currentUser?.name || 'Syahda Nisa',
      namaSantri: santriObj.nama,
      perbaikanBacaan: {
        jilid,
        halamanCapaianTerakhir: halamanCapaian,
        standardisasiBacaan: standardisasi,
        capaianKhotmah
      },
      tahfidz: {
        totalSeluruhHafalan: totalHafalan,
        hafalanTerakhir
      },
      itqon: {
        totalMurojaah1Bulan: murojaah1Bulan,
        ujianHafalan,
        tasmi
      },
      motivasiSaranMusyrif: motivasiSaran
    });

    setIsCreatingNew(false);
  };

  const handleDispatchWhatsApp = (lap: LaporanCapaianSantri) => {
    const santriObj = santriList.find(s => s.id === lap.santriId);
    const halObj = halaqohs.find(h => h.id === lap.halaqohId);

    const waText = formatLaporanWhatsAppText(lap, halObj?.namaHalaqoh);
    openWhatsAppReport(santriObj?.noHpWali || '6281234567800', waText);

    // Mark as sent & trigger notification to Koordinator Musyrif
    markLaporanTerkirim(lap.id);
  };

  const getStatusBadge = (status: LaporanCapaianSantri['status']) => {
    switch (status) {
      case 'menunggu_bendahara':
        return (
          <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200 text-xs px-2.5 py-1 rounded-full font-bold">
            <Clock className="w-3.5 h-3.5" />
            Antrean Bendahara
          </span>
        );
      case 'siap_dikirim':
        return (
          <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 text-xs px-2.5 py-1 rounded-full font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Siap Dikirim ke Wali
          </span>
        );
      case 'terkirim_ke_wali':
        return (
          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200 text-xs px-2.5 py-1 rounded-full font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Terkirim ke Orang Tua
          </span>
        );
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-700/60 text-emerald-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <BookOpen className="w-3.5 h-3.5 text-amber-300" />
            Format Laporan Resmi MTQ Darul Abidin
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Laporan Capaian Santri Per Bulan</h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
            Input capaian Musyrif &gt; Antrean Keuangan Bendahara &gt; Kirim WA Orang Tua & Notify Koordinator
          </p>
        </div>

        <button
          onClick={() => setIsCreatingNew(!isCreatingNew)}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {isCreatingNew ? 'Tutup Form' : 'Buat Laporan Santri'}
        </button>
      </div>

      {/* New Report Form Drawer */}
      {isCreatingNew && (
        <form onSubmit={handleCreateSubmit} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-emerald-200 dark:border-emerald-800 space-y-5 animate-in fade-in">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base pb-2 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            Input Capaian Santri Baru
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Pilih Santri:
              </label>
              <select
                value={selectedSantriId}
                onChange={e => setSelectedSantriId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                {santriList.map(s => (
                  <option key={s.id} value={s.id}>
                    {s.nama} ({halaqohs.find(h => h.id === s.halaqohId)?.namaHalaqoh})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Periode Laporan:
              </label>
              <input
                type="text"
                value={bulanTahun}
                onChange={e => setBulanTahun(e.target.value)}
                placeholder="misal: Bulan April 2026"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Tanggal Data Diambil:
              </label>
              <input
                type="text"
                value={tanggalData}
                onChange={e => setTanggalData(e.target.value)}
                placeholder="31/07/2026"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold"
                required
              />
            </div>
          </div>

          {/* 1. Perbaikan Bacaan */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              1️⃣ Program Perbaikan Bacaan (Pra Tahsin / Tahsin)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">a. Jilid:</label>
                <input
                  type="text"
                  value={jilid}
                  onChange={e => setJilid(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">b. Halaman Capaian Terakhir:</label>
                <input
                  type="text"
                  value={halamanCapaian}
                  onChange={e => setHalamanCapaian(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">c. Standardisasi Bacaan:</label>
                <select
                  value={standardisasi}
                  onChange={e => setStandardisasi(e.target.value as any)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs font-bold"
                >
                  <option value="Proses">Proses</option>
                  <option value="Lulus">Lulus</option>
                  <option value="Tuntas">Tuntas</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">d. Capaian Khotmah:</label>
                <input
                  type="text"
                  value={capaianKhotmah}
                  onChange={e => setCapaianKhotmah(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
            </div>
          </div>

          {/* 2. Tahfidz */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              2️⃣ Tahfidz Al-Quran
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">a. Total Seluruh Hafalan:</label>
                <input
                  type="text"
                  value={totalHafalan}
                  onChange={e => setTotalHafalan(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">b. Hafalan Terakhir:</label>
                <input
                  type="text"
                  value={hafalanTerakhir}
                  onChange={e => setHafalanTerakhir(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
            </div>
          </div>

          {/* 3. Itqon */}
          <div className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              3️⃣ Program Itqon Hafalan
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">a. Murojaah 1 Bulan:</label>
                <input
                  type="text"
                  value={murojaah1Bulan}
                  onChange={e => setMurojaah1Bulan(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">b. Ujian Hafalan:</label>
                <input
                  type="text"
                  value={ujianHafalan}
                  onChange={e => setUjianHafalan(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-slate-500 mb-1">c. Tasmi':</label>
                <input
                  type="text"
                  value={tasmi}
                  onChange={e => setTasmi(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-800 border rounded-xl text-xs"
                />
              </div>
            </div>
          </div>

          {/* 4. Motivasi */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              4️⃣ Motivasi / Saran dari Musyrif:
            </label>
            <textarea
              rows={3}
              value={motivasiSaran}
              onChange={e => setMotivasiSaran(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsCreatingNew(false)}
              className="px-4 py-2 border rounded-xl text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              Simpan & Antrekan ke Bendahara
            </button>
          </div>
        </form>
      )}

      {/* Main List & View Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Side: Report Cards List */}
        <div className="lg:col-span-5 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari santri atau musyrif..."
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl text-xs font-medium"
            />
          </div>

          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-1">
            {filteredLaporan.map(lap => {
              const isSelected = selectedLaporan?.id === lap.id;
              const hal = halaqohs.find(h => h.id === lap.halaqohId);

              return (
                <div
                  key={lap.id}
                  onClick={() => setSelectedLaporan(lap)}
                  className={`p-4 rounded-2xl cursor-pointer border transition ${
                    isSelected
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 shadow-sm'
                      : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{lap.bulanTahun}</span>
                    {getStatusBadge(lap.status)}
                  </div>

                  <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm mt-1">
                    {lap.namaSantri}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Halaqoh: {hal?.namaHalaqoh || lap.halaqohId} ({lap.namaMusyrif})
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Side: Exact Report Preview Card */}
        <div className="lg:col-span-7">
          {selectedLaporan ? (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-slate-200 dark:border-slate-700 space-y-6">
              {/* Report Document Box */}
              <div id="laporan-preview-box" className="p-6 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-4 text-xs sm:text-sm">
                <div className="border-b border-slate-200 dark:border-slate-700 pb-3 text-center">
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base">
                    Laporan Capaian Santri {selectedLaporan.bulanTahun}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Data diambil dari tanggal {selectedLaporan.tanggalData}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 font-medium text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
                  <div><strong>Halaqoh :</strong> {halaqohs.find(h => h.id === selectedLaporan.halaqohId)?.namaHalaqoh}</div>
                  <div><strong>Nama Musyrif/ah :</strong> {selectedLaporan.namaMusyrif}</div>
                  <div className="col-span-2 text-emerald-700 dark:text-emerald-300 font-bold">
                    <strong>Nama Santri :</strong> {selectedLaporan.namaSantri}
                  </div>
                </div>

                {/* 1. Perbaikan Bacaan */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">1️⃣ Program Perbaikan Bacaan : Pra Tahsin</h4>
                  <div className="pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    <p>a. Jilid : {selectedLaporan.perbaikanBacaan.jilid}</p>
                    <p>b. Halaman capaian terakhir: {selectedLaporan.perbaikanBacaan.halamanCapaianTerakhir}</p>
                    <p>c. Standardisasi Bacaan: {selectedLaporan.perbaikanBacaan.standardisasiBacaan}</p>
                    <p>d. Capaian Khotmah: {selectedLaporan.perbaikanBacaan.capaianKhotmah}</p>
                  </div>
                </div>

                {/* 2. Tahfidz */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">2️⃣ Tahfidz</h4>
                  <div className="pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    <p>a. Total Seluruh Hafalan : {selectedLaporan.tahfidz.totalSeluruhHafalan}</p>
                    <p>b. Hafalan terakhir: {selectedLaporan.tahfidz.hafalanTerakhir}</p>
                  </div>
                </div>

                {/* 3. Itqon */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">3️⃣ Program Itqon Hafalan</h4>
                  <div className="pl-4 space-y-0.5 text-slate-600 dark:text-slate-400">
                    <p>a. Total Murojaah selama 1 bulan: {selectedLaporan.itqon.totalMurojaah1Bulan || '-'}</p>
                    <p>b. Ujian Hafalan: {selectedLaporan.itqon.ujianHafalan || '-'}</p>
                    <p>c. Tasmi': {selectedLaporan.itqon.tasmi || '-'}</p>
                  </div>
                </div>

                {/* 4. Motivasi */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">4️⃣ Motivasi/saran dari Musyrif:</h4>
                  <p className="pl-4 italic text-slate-600 dark:text-slate-300">
                    "{selectedLaporan.motivasiSaranMusyrif}"
                  </p>
                </div>

                {/* Keuangan Box */}
                <div className="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-xl border border-amber-200 dark:border-amber-800/60 space-y-1">
                  <h4 className="font-bold text-amber-800 dark:text-amber-200">
                    Informasi Keuangan diisi oleh bendahara:
                  </h4>
                  {selectedLaporan.keuangan.spp ? (
                    <div className="grid grid-cols-2 gap-1 text-slate-700 dark:text-slate-300 pl-2">
                      <p>a. SPP: {selectedLaporan.keuangan.spp}</p>
                      <p>c. Buku: {selectedLaporan.keuangan.buku || '-'}</p>
                      <p>b. UDT: {selectedLaporan.keuangan.udt}</p>
                      <p>d. Infaq lainnya: {selectedLaporan.keuangan.infaqLainnya || '-'}</p>
                    </div>
                  ) : (
                    <p className="text-xs text-amber-600 dark:text-amber-400 pl-2 italic">
                      ⏳ Belum diisi oleh Bendahara (Masih dalam antrean)
                    </p>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => handleDispatchWhatsApp(selectedLaporan)}
                    className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 text-amber-300" />
                    Kirim WA Orang Tua
                  </button>

                  <button
                    onClick={() => exportLaporanToPDF(selectedLaporan, halaqohs.find(h => h.id === selectedLaporan.halaqohId)?.namaHalaqoh || '')}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <FileText className="w-4 h-4 text-rose-500" />
                    PDF
                  </button>

                  <button
                    onClick={() => exportLaporanToWord(selectedLaporan, halaqohs.find(h => h.id === selectedLaporan.halaqohId)?.namaHalaqoh || '')}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <FileCode className="w-4 h-4 text-blue-500" />
                    Word (.doc)
                  </button>

                  <button
                    onClick={() => exportLaporanToExcel([selectedLaporan], halaqohs)}
                    className="py-2.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl transition flex items-center gap-1.5"
                  >
                    <FileSpreadsheet className="w-4 h-4 text-emerald-500" />
                    Excel
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 rounded-3xl p-12 text-center text-slate-400 border border-slate-200 dark:border-slate-700">
              Pilih laporan dari daftar untuk melihat detail lengkap
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
