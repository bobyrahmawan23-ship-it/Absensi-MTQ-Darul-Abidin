import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CheckSquare, Plus, Bell, Calendar, Clock, AlertCircle, CheckCircle2, Users } from 'lucide-react';
import { TaskItem } from '../types';

export const ProyekKolaboratif: React.FC = () => {
  const { tasks, addTask, toggleTask } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [penanggungJawab, setPenanggungJawab] = useState('Musyrif');
  const [tenggatWaktu, setTenggatWaktu] = useState(new Date().toISOString().slice(0, 10));
  const [prioritas, setPrioritas] = useState<'Tinggi' | 'Sedang' | 'Rendah'>('Tinggi');
  const [kategori, setKategori] = useState<TaskItem['kategori']>('Laporan');

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul) return;

    addTask({
      judul,
      deskripsi,
      penanggungJawab,
      tenggatWaktu,
      prioritas,
      kategori
    });

    setJudul('');
    setDeskripsi('');
    setShowForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-800 via-indigo-800 to-purple-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-purple-700/60 text-purple-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <CheckSquare className="w-3.5 h-3.5 text-amber-300" />
            Kolaborasi Tim & Push Notification Tenggat Waktu
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Proyek & Tugas Bersama Guru MTQ</h2>
          <p className="text-xs sm:text-sm text-purple-100/90 mt-1">
            Pengingat otomatis tenggat waktu Munaqosyah, pengisian laporan, dan rapat koordinasi tim.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          {showForm ? 'Tutup Form' : 'Tambah Tugas Tim'}
        </button>
      </div>

      {/* New Task Form */}
      {showForm && (
        <form onSubmit={handleAddTask} className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-md border border-purple-200 dark:border-purple-800 space-y-4 animate-in fade-in">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">Buat Tugas Tim Baru</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Judul Tugas:</label>
              <input
                type="text"
                value={judul}
                onChange={e => setJudul(e.target.value)}
                placeholder="misal: Penyelesaian Laporan April 2026"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Penanggung Jawab:</label>
              <input
                type="text"
                value={penanggungJawab}
                onChange={e => setPenanggungJawab(e.target.value)}
                placeholder="misal: Syahda Nisa / Bendahara"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Tenggat Waktu (Deadline):</label>
              <input
                type="date"
                value={tenggatWaktu}
                onChange={e => setTenggatWaktu(e.target.value)}
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Prioritas:</label>
              <select
                value={prioritas}
                onChange={e => setPrioritas(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              >
                <option value="Tinggi">Tinggi (Segera)</option>
                <option value="Sedang">Sedang</option>
                <option value="Rendah">Rendah</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Deskripsi & Rincian:</label>
            <input
              type="text"
              value={deskripsi}
              onChange={e => setDeskripsi(e.target.value)}
              placeholder="Detail rincian instruksi tugas..."
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs"
            />
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-xl text-xs font-bold">
              Batal
            </button>
            <button type="submit" className="px-6 py-2 bg-purple-600 text-white font-bold text-xs rounded-xl shadow-md">
              Simpan Tugas Tim
            </button>
          </div>
        </form>
      )}

      {/* Task List */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700 space-y-4">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">
          Daftar Agenda & Proyek Tim ({tasks.length})
        </h3>

        <div className="space-y-3">
          {tasks.map(t => (
            <div
              key={t.id}
              onClick={() => toggleTask(t.id)}
              className={`p-4 rounded-2xl border transition cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                t.selesai
                  ? 'bg-slate-50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 opacity-60'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-purple-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={t.selesai}
                  onChange={() => toggleTask(t.id)}
                  className="w-5 h-5 mt-0.5 rounded-lg text-purple-600 focus:ring-purple-500 accent-purple-600"
                />
                <div>
                  <h4 className={`font-bold text-sm ${t.selesai ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                    {t.judul}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{t.deskripsi}</p>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {t.penanggungJawab}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> Tenggat: {t.tenggatWaktu}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${
                  t.prioritas === 'Tinggi' ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-200' : 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'
                }`}>
                  Prioritas {t.prioritas}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
