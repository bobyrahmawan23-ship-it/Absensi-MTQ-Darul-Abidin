import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Users, Plus, Edit2, Trash2, Phone, BookOpen, UserPlus, CheckCircle2 } from 'lucide-react';
import { Halaqoh, Santri } from '../types';

export const KelolaHalaqoh: React.FC = () => {
  const { halaqohs, addHalaqoh, updateHalaqohMusyrif, deleteHalaqoh, santriList, addSantri, updateSantri, deleteSantri } = useApp();

  const [activeTab, setActiveTab] = useState<'halaqoh' | 'santri'>('halaqoh');

  // New Halaqoh Form
  const [showAddHalaqoh, setShowAddHalaqoh] = useState(false);
  const [newNamaHalaqoh, setNewNamaHalaqoh] = useState('');
  const [newNamaMusyrif, setNewNamaMusyrif] = useState('');
  const [newKategori, setNewKategori] = useState<Halaqoh['kategori']>('Pra Tahfidz');
  const [newMusyrifPhone, setNewMusyrifPhone] = useState('6281234567890');

  // Edit Musyrif Modal
  const [editingHalaqoh, setEditingHalaqoh] = useState<Halaqoh | null>(null);
  const [editMusyrifName, setEditMusyrifName] = useState('');
  const [editHalaqohName, setEditHalaqohName] = useState('');

  // New Santri Form
  const [showAddSantri, setShowAddSantri] = useState(false);
  const [newSantriNama, setNewSantriNama] = useState('');
  const [newSantriHalaqohId, setNewSantriHalaqohId] = useState(halaqohs[0]?.id || '');
  const [newSantriNamaWali, setNewSantriNamaWali] = useState('');
  const [newSantriNoHp, setNewSantriNoHp] = useState('628123456789');
  const [newSantriJilid, setNewSantriJilid] = useState('1 (satu)');
  const [newSantriTarget, setNewSantriTarget] = useState('Juz 30');

  const handleAddHalaqohSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNamaHalaqoh || !newNamaMusyrif) return;

    addHalaqoh(newNamaHalaqoh, newNamaMusyrif, newKategori, newMusyrifPhone);
    setNewNamaHalaqoh('');
    setNewNamaMusyrif('');
    setShowAddHalaqoh(false);
  };

  const handleSaveEditHalaqoh = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingHalaqoh) return;

    updateHalaqohMusyrif(editingHalaqoh.id, editMusyrifName, editHalaqohName);
    setEditingHalaqoh(null);
  };

  const handleAddSantriSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSantriNama || !newSantriHalaqohId) return;

    addSantri(newSantriNama, newSantriHalaqohId, newSantriNoHp, newSantriNamaWali, newSantriJilid, newSantriTarget);
    setNewSantriNama('');
    setNewSantriNamaWali('');
    setShowAddSantri(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-700 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 bg-emerald-700/60 text-emerald-100 text-xs px-3 py-1 rounded-full mb-2 font-medium">
            <Users className="w-3.5 h-3.5 text-amber-300" />
            Manajemen Halaqoh & Data Santri
          </span>
          <h2 className="text-xl sm:text-2xl font-bold">Kelola Jumlah Halaqoh, Musyrif & Santri</h2>
          <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
            Tambah halaqoh baru, ubah nama Musyrif, serta daftarkan atau hapus santri secara online.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setActiveTab('halaqoh');
              setShowAddHalaqoh(!showAddHalaqoh);
            }}
            className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Tambah Halaqoh
          </button>

          <button
            onClick={() => {
              setActiveTab('santri');
              setShowAddSantri(!showAddSantri);
            }}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm px-4 py-2.5 rounded-2xl shadow-sm transition flex items-center gap-1.5 border border-emerald-400/40"
          >
            <UserPlus className="w-4 h-4" />
            Tambah Santri
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-700 pb-2">
        <button
          onClick={() => setActiveTab('halaqoh')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'halaqoh'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Daftar Halaqoh Musyrif ({halaqohs.length})
        </button>

        <button
          onClick={() => setActiveTab('santri')}
          className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'santri'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
          }`}
        >
          Daftar Santri Online ({santriList.length})
        </button>
      </div>

      {/* Add Halaqoh Form */}
      {showAddHalaqoh && activeTab === 'halaqoh' && (
        <form onSubmit={handleAddHalaqohSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-md border border-emerald-200 dark:border-emerald-800 space-y-4 animate-in fade-in">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">Tambah Halaqoh Musyrif Baru</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Halaqoh:</label>
              <input
                type="text"
                value={newNamaHalaqoh}
                onChange={e => setNewNamaHalaqoh(e.target.value)}
                placeholder="misal: Pra Tahfidz 2"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Musyrif/ah:</label>
              <input
                type="text"
                value={newNamaMusyrif}
                onChange={e => setNewNamaMusyrif(e.target.value)}
                placeholder="misal: Ust. Farhan"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Kategori:</label>
              <select
                value={newKategori}
                onChange={e => setNewKategori(e.target.value as any)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              >
                <option value="Pra Tahsin">Pra Tahsin</option>
                <option value="Tahsin">Tahsin</option>
                <option value="Pra Tahfidz">Pra Tahfidz</option>
                <option value="Tahfidz">Tahfidz</option>
                <option value="Itqon">Itqon</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">No. WA Musyrif:</label>
              <input
                type="text"
                value={newMusyrifPhone}
                onChange={e => setNewMusyrifPhone(e.target.value)}
                placeholder="6281234567890"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAddHalaqoh(false)} className="px-4 py-2 border rounded-xl text-xs font-bold">
              Batal
            </button>
            <button type="submit" className="px-6 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md">
              Simpan Halaqoh
            </button>
          </div>
        </form>
      )}

      {/* Edit Musyrif Modal */}
      {editingHalaqoh && (
        <form onSubmit={handleSaveEditHalaqoh} className="bg-amber-50 dark:bg-amber-950/40 p-6 rounded-3xl border border-amber-300 dark:border-amber-800 space-y-4">
          <h3 className="font-bold text-amber-900 dark:text-amber-200 text-sm">Ganti / Edit Nama Musyrif</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Halaqoh:</label>
              <input
                type="text"
                value={editHalaqohName}
                onChange={e => setEditHalaqohName(e.target.value)}
                className="w-full p-2 bg-white dark:bg-slate-900 border rounded-xl text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Musyrif Baru:</label>
              <input
                type="text"
                value={editMusyrifName}
                onChange={e => setEditMusyrifName(e.target.value)}
                className="w-full p-2 bg-white dark:bg-slate-900 border rounded-xl text-xs font-bold"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditingHalaqoh(null)} className="px-4 py-1.5 border rounded-xl text-xs font-bold">
              Batal
            </button>
            <button type="submit" className="px-5 py-1.5 bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs">
              Simpan Perubahan Musyrif
            </button>
          </div>
        </form>
      )}

      {/* Add Santri Form */}
      {showAddSantri && activeTab === 'santri' && (
        <form onSubmit={handleAddSantriSubmit} className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-md border border-emerald-200 dark:border-emerald-800 space-y-4 animate-in fade-in">
          <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base">Tambah Santri Baru ke System Online</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Lengkap Santri:</label>
              <input
                type="text"
                value={newSantriNama}
                onChange={e => setNewSantriNama(e.target.value)}
                placeholder="misal: Almeera Rafifah ✨"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Pilih Halaqoh:</label>
              <select
                value={newSantriHalaqohId}
                onChange={e => setNewSantriHalaqohId(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              >
                {halaqohs.map(h => (
                  <option key={h.id} value={h.id}>
                    {h.namaHalaqoh} ({h.namaMusyrif})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Nama Orang Tua / Wali:</label>
              <input
                type="text"
                value={newSantriNamaWali}
                onChange={e => setNewSantriNamaWali(e.target.value)}
                placeholder="misal: Bpk. Sholehul Kandi"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">No. WA Orang Tua:</label>
              <input
                type="text"
                value={newSantriNoHp}
                onChange={e => setNewSantriNoHp(e.target.value)}
                placeholder="6281311223344"
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Jilid / Standardisasi:</label>
              <input
                type="text"
                value={newSantriJilid}
                onChange={e => setNewSantriJilid(e.target.value)}
                placeholder="1 (satu)"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">Target Hafalan:</label>
              <input
                type="text"
                value={newSantriTarget}
                onChange={e => setNewSantriTarget(e.target.value)}
                placeholder="Juz 30"
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-900 border rounded-xl text-xs font-semibold"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={() => setShowAddSantri(false)} className="px-4 py-2 border rounded-xl text-xs font-bold">
              Batal
            </button>
            <button type="submit" className="px-6 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md">
              Daftarkan Santri Online
            </button>
          </div>
        </form>
      )}

      {/* Tab Content: Halaqoh List */}
      {activeTab === 'halaqoh' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {halaqohs.map(h => {
            const hSantriCount = santriList.filter(s => s.halaqohId === h.id).length;

            return (
              <div key={h.id} className="bg-white dark:bg-slate-800 rounded-3xl p-5 shadow-sm border border-slate-200 dark:border-slate-700 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2.5 py-0.5 rounded-full">
                    {h.kategori}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => {
                        setEditingHalaqoh(h);
                        setEditMusyrifName(h.namaMusyrif);
                        setEditHalaqohName(h.namaHalaqoh);
                      }}
                      className="p-1.5 text-slate-400 hover:text-amber-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                      title="Ganti / Edit Musyrif"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    {halaqohs.length > 1 && (
                      <button
                        onClick={() => deleteHalaqoh(h.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition"
                        title="Hapus Halaqoh"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="font-extrabold text-slate-800 dark:text-slate-100 text-base">{h.namaHalaqoh}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Musyrif/ah: <strong className="text-slate-800 dark:text-slate-200">{h.namaMusyrif}</strong></p>
                </div>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between text-xs text-slate-500">
                  <span>Jumlah Santri: <strong className="text-emerald-600 dark:text-emerald-400">{hSantriCount} Orang</strong></span>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Phone className="w-3 h-3 text-emerald-500" /> {h.musyrifPhone || '-'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Tab Content: Santri List */}
      {activeTab === 'santri' && (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-bold border-b border-slate-200 dark:border-slate-700">
                <tr>
                  <th className="p-3">NIS</th>
                  <th className="p-3">Nama Santri</th>
                  <th className="p-3">Halaqoh & Musyrif</th>
                  <th className="p-3">Wali Santri</th>
                  <th className="p-3">No. WA Wali</th>
                  <th className="p-3 text-center">Aksi Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {santriList.map(s => {
                  const hal = halaqohs.find(h => h.id === s.halaqohId);
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/30 transition">
                      <td className="p-3 font-mono text-xs text-slate-400">{s.nis || '-'}</td>
                      <td className="p-3 font-bold text-slate-800 dark:text-slate-100">{s.nama}</td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">
                        {hal?.namaHalaqoh} <span className="text-xs text-slate-400">({hal?.namaMusyrif})</span>
                      </td>
                      <td className="p-3 text-slate-600 dark:text-slate-300">{s.namaWali}</td>
                      <td className="p-3 font-mono text-emerald-600 dark:text-emerald-400">{s.noHpWali}</td>
                      <td className="p-3 text-center">
                        <button
                          onClick={() => deleteSantri(s.id)}
                          className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/50 rounded-lg transition"
                          title="Hapus data santri secara online"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
