import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Award, CheckCircle2, Star, Sparkles, BookOpen, ShieldCheck, ChevronRight } from 'lucide-react';
import { EvaluasiMusyrif, KriteriaGuruBermutu } from '../types';

export const GuruBermutuDashboard: React.FC = () => {
  const { halaqohs, evaluasiMusyrifList, saveEvaluasiMusyrif } = useApp();

  const [selectedMusyrif, setSelectedMusyrif] = useState<string>(halaqohs[0]?.namaMusyrif || 'Syahda Nisa');

  const existingEval = evaluasiMusyrifList.find(e => e.musyrifName === selectedMusyrif) || {
    musyrifName: selectedMusyrif,
    halaqohNama: halaqohs.find(h => h.namaMusyrif === selectedMusyrif)?.namaHalaqoh || 'Pra Tahfidz 1',
    tanggalEvaluasi: new Date().toLocaleDateString('id-ID'),
    skorKriteria: {
      tartilBacaan: 90,
      kebiasaanMembaca: 92,
      hafalanMutqin3Juz: 88,
      materiGhoribTajwid: 90,
      iramaBayati: 85,
      metodeMaqdis: 90,
      berjiwaDaiMurobbi: 92,
      disiplinWaktu: 95,
      komitmenMutu: 94,
      catatanEvaluasi: 'Musyrif berdedikasi tinggi, konsisten dan komitmen pada mutu MTQ Darul Abidin.'
    }
  };

  const [scores, setScores] = useState<KriteriaGuruBermutu>(existingEval.skorKriteria);

  const kriteriaDetails = [
    { key: 'tartilBacaan', label: 'a. Tartil Bacaan Al-Quran', desc: 'Fasohah, makhroj, dan tajwid standar MTQ Darul Abidin' },
    { key: 'kebiasaanMembaca', label: 'b. Memiliki Kebiasaan Membaca Al-Quran', desc: 'Rutin tilawah harian (minimal 1 juz sehari)' },
    { key: 'hafalanMutqin3Juz', label: 'c. Memiliki Hafalan Mutqin Minimal 3 Juz', desc: 'Hafalan lancar dan teruji sekali duduk' },
    { key: 'materiGhoribTajwid', label: 'd. Menguasai Materi Ghorib & Tajwid', desc: 'Pemahaman mendalam bab Saktah, Imalah, Isymam, dll.' },
    { key: 'iramaBayati', label: 'e. Menguasai Irama Bayati', desc: 'Irama lantunan standar pengajaran di kelas' },
    { key: 'metodeMaqdis', label: 'f. Menguasai Metode Maqdis', desc: 'Penerapan modul & metodologi Maqdis secara tepat' },
    { key: 'berjiwaDaiMurobbi', label: 'g. Berjiwa Dai & Murobbi', desc: 'Pengayoman, akhlakul karimah, dan keteladanan' },
    { key: 'disiplinWaktu', label: 'h. Disiplin Waktu', desc: 'Ketepatan hadir kelas & ketepatan kirim laporan santri' },
    { key: 'komitmenMutu', label: 'i. Komitmen Pada Mutu', desc: 'Dedikasi terhadap kelulusan & kualitas bacaan santri' }
  ];

  const numericScores = [
    scores.tartilBacaan, scores.kebiasaanMembaca, scores.hafalanMutqin3Juz,
    scores.materiGhoribTajwid, scores.iramaBayati, scores.metodeMaqdis,
    scores.berjiwaDaiMurobbi, scores.disiplinWaktu, scores.komitmenMutu
  ];

  const averageScore = Math.round(
    numericScores.reduce((acc, curr) => acc + (curr || 0), 0) / numericScores.length
  );

  const handleScoreChange = (key: keyof KriteriaGuruBermutu, val: number) => {
    setScores(prev => ({
      ...prev,
      [key]: val
    }));
  };

  const handleSaveEvaluation = (e: React.FormEvent) => {
    e.preventDefault();
    const halObj = halaqohs.find(h => h.namaMusyrif === selectedMusyrif);
    saveEvaluasiMusyrif({
      musyrifName: selectedMusyrif,
      halaqohNama: halObj?.namaHalaqoh || 'Halaqoh MTQ',
      skorKriteria: scores,
      tanggalEvaluasi: new Date().toLocaleDateString('id-ID')
    });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-amber-700 to-amber-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-amber-600/60 text-amber-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            Kriteria Guru yang Bermutu MTQ Darul Abidin
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Dasbor Capaian Mutu & Kualifikasi Musyrif</h2>
          <p className="text-xs sm:text-sm text-amber-100/90 mt-1">
            Evaluasi 9 Kriteria Utama Guru Bermutu berdasarkan Standar MTQ Darul Abidin.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-amber-950/40 p-3.5 rounded-2xl border border-amber-500/40">
          <div className="text-right">
            <p className="text-[11px] text-amber-200">Indeks Mutu Rata-Rata:</p>
            <p className="text-2xl font-black text-amber-300">{averageScore} / 100</p>
          </div>
          <Star className="w-8 h-8 text-amber-300 fill-amber-300" />
        </div>
      </div>

      {/* Musyrif Selector & Overview Card */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Pilih Musyrif / Musyrifah untuk Evaluasi:
            </label>
            <select
              value={selectedMusyrif}
              onChange={e => setSelectedMusyrif(e.target.value)}
              className="py-2.5 px-4 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl text-sm font-bold text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-amber-500"
            >
              {halaqohs.map(h => (
                <option key={h.id} value={h.namaMusyrif}>
                  {h.namaMusyrif} ({h.namaHalaqoh})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold px-3 py-1 bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-200 rounded-full border border-amber-300">
              Kualifikasi: Guru Bermutu Grade A
            </span>
          </div>
        </div>
      </div>

      {/* 9 Criteria Evaluation Form & Meter */}
      <form onSubmit={handleSaveEvaluation} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-6">
        <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base pb-3 border-b border-slate-100 dark:border-slate-700 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-amber-600" />
          Rincian 9 Kriteria Standar MTQ Darul Abidin
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {kriteriaDetails.map(item => {
            const val = (scores as any)[item.key] || 90;

            return (
              <div key={item.key} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">{item.label}</h4>
                  <span className="font-black text-amber-600 dark:text-amber-400 text-sm">{val} / 100</span>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400">{item.desc}</p>

                {/* Score slider & bar */}
                <div className="space-y-1 pt-1">
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-amber-500 h-2 rounded-full transition-all"
                      style={{ width: `${val}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="100"
                    value={val}
                    onChange={e => handleScoreChange(item.key as keyof KriteriaGuruBermutu, parseInt(e.target.value))}
                    className="w-full h-1 bg-slate-200 rounded-lg cursor-pointer accent-amber-600"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
            Catatan Rekomendasi & Evaluasi Koordinator:
          </label>
          <textarea
            rows={2}
            value={scores.catatanEvaluasi || ''}
            onChange={e => setScores(prev => ({ ...prev, catatanEvaluasi: e.target.value }))}
            className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-xs text-slate-800 dark:text-slate-200"
            placeholder="Tambahkan motivasi dan arahan pengembangan mutu..."
          />
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-100 dark:border-slate-700">
          <button
            type="submit"
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs sm:text-sm rounded-2xl shadow-md transition flex items-center gap-2"
          >
            <CheckCircle2 className="w-5 h-5 text-amber-200" />
            Simpan Evaluasi Guru Bermutu
          </button>
        </div>
      </form>
    </div>
  );
};
