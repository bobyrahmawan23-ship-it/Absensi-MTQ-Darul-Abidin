import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { AbsensiStatus, RecordAbsensiSantri, RecordAbsensiMusyrif } from '../types';
import { UserCheck, Calendar, AlertCircle, Send, CheckCircle2, AlertTriangle, UserX, Clock } from 'lucide-react';
import { openWhatsAppReport } from '../utils/exportUtils';

export const AbsensiHalaqoh: React.FC = () => {
  const { halaqohs, santriList, saveAbsensi, absensiHistory, currentUser } = useApp();

  const [selectedHalaqohId, setSelectedHalaqohId] = useState<string>(halaqohs[0]?.id || '');
  const [tanggal, setTanggal] = useState<string>(new Date().toISOString().slice(0, 10));

  const currentHalaqoh = halaqohs.find(h => h.id === selectedHalaqohId) || halaqohs[0];
  const santriInHalaqoh = santriList.filter(s => s.halaqohId === selectedHalaqohId);

  // Musyrif attendance state
  const [musyrifStatus, setMusyrifStatus] = useState<AbsensiStatus>('Hadir');
  const [musyrifKet, setMusyrifKet] = useState<string>('');

  // Santri attendance states
  const [santriStates, setSantriStates] = useState<Record<string, { status: AbsensiStatus; keterangan: string; utangZiyadah: boolean }>>({});

  // Load existing attendance record if available for this halaqoh and date
  useEffect(() => {
    const existing = absensiHistory.find(a => a.halaqohId === selectedHalaqohId && a.tanggal === tanggal);
    if (existing) {
      setMusyrifStatus(existing.musyrifAbsensi.status);
      setMusyrifKet(existing.musyrifAbsensi.keterangan || '');

      const initialSantriState: Record<string, { status: AbsensiStatus; keterangan: string; utangZiyadah: boolean }> = {};
      existing.santriAbsensi.forEach(sa => {
        initialSantriState[sa.santriId] = {
          status: sa.status,
          keterangan: sa.keterangan || '',
          utangZiyadah: sa.utangZiyadah || false
        };
      });
      setSantriStates(initialSantriState);
    } else {
      // Default all to Hadir
      setMusyrifStatus('Hadir');
      setMusyrifKet('');
      const defaultState: Record<string, { status: AbsensiStatus; keterangan: string; utangZiyadah: boolean }> = {};
      santriInHalaqoh.forEach(s => {
        defaultState[s.id] = { status: 'Hadir', keterangan: '', utangZiyadah: false };
      });
      setSantriStates(defaultState);
    }
  }, [selectedHalaqohId, tanggal, absensiHistory, santriList]);

  const handleStatusChange = (santriId: string, status: AbsensiStatus) => {
    setSantriStates(prev => ({
      ...prev,
      [santriId]: {
        ...(prev[santriId] || { keterangan: '', utangZiyadah: false }),
        status
      }
    }));
  };

  const handleKeteranganChange = (santriId: string, keterangan: string) => {
    setSantriStates(prev => ({
      ...prev,
      [santriId]: {
        ...(prev[santriId] || { status: 'Hadir', utangZiyadah: false }),
        keterangan
      }
    }));
  };

  const handleUtangToggle = (santriId: string) => {
    setSantriStates(prev => ({
      ...prev,
      [santriId]: {
        ...(prev[santriId] || { status: 'Hadir', keterangan: '' }),
        utangZiyadah: !(prev[santriId]?.utangZiyadah)
      }
    }));
  };

  const handleMarkAllHadir = () => {
    const allHadir: Record<string, { status: AbsensiStatus; keterangan: string; utangZiyadah: boolean }> = {};
    santriInHalaqoh.forEach(s => {
      allHadir[s.id] = { status: 'Hadir', keterangan: '', utangZiyadah: false };
    });
    setSantriStates(allHadir);
    setMusyrifStatus('Hadir');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const musyrifRecord: RecordAbsensiMusyrif = {
      halaqohId: selectedHalaqohId,
      namaMusyrif: currentHalaqoh?.namaMusyrif || 'Musyrif',
      status: musyrifStatus,
      keterangan: musyrifKet
    };

    const santriRecords: RecordAbsensiSantri[] = santriInHalaqoh.map(s => ({
      santriId: s.id,
      status: santriStates[s.id]?.status || 'Hadir',
      keterangan: santriStates[s.id]?.keterangan || '',
      utangZiyadah: santriStates[s.id]?.utangZiyadah || false
    }));

    saveAbsensi(selectedHalaqohId, tanggal, musyrifRecord, santriRecords);
  };

  // WhatsApp Alert for Absent Santri
  const sendWhatsAppAbsenceAlert = (santriId: string, status: AbsensiStatus, ket: string) => {
    const sObj = santriList.find(s => s.id === santriId);
    if (!sObj || !sObj.noHpWali) return;

    const message = `Assalamu'alaikum Wr. Wb. Bpk/Ibu Wali dari *${sObj.nama}*.\n\n` +
      `Kami menginformasikan kehadiran ananda pada kegiatan MTQ DARUL ABIDIN tanggal *${tanggal}* di halaqoh *${currentHalaqoh.namaHalaqoh}* (${currentHalaqoh.namaMusyrif}):\n` +
      `Status Kehadiran: *${status.toUpperCase()}* ${ket ? `(${ket})` : ''}.\n\n` +
      `Mohon konfirmasi dan bimbingan di rumah. Terima kasih. Wassalamu'alaikum Wr. Wb.`;

    openWhatsAppReport(sObj.noHpWali, message);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Banner - Geometric Dark Emerald */}
      <div className="bg-emerald-800 text-white p-6 rounded-2xl shadow-md border border-emerald-700 flex flex-col md:flex-row md:items-center justify-between gap-4 relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/5 rounded-full border-8 border-white/10 pointer-events-none"></div>
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 bg-emerald-900/80 text-emerald-200 text-xs px-3 py-1 rounded-full mb-2 border border-emerald-700 font-semibold">
            <UserCheck className="w-3.5 h-3.5 text-amber-300" />
            Input Absensi Kehadiran Online
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight uppercase">Presensi Musyrif & Santri per Halaqoh</h2>
          <p className="text-xs sm:text-sm text-emerald-200 mt-1">
            Daftar halaqoh U. Razan, U. Alya, U. Sri, U. Syahda, U. Hendar, U. Nakami, U. Yani, U. Zenita, U. Syawal
          </p>
        </div>

        <div className="flex items-center gap-2 relative z-10">
          <button
            type="button"
            onClick={handleMarkAllHadir}
            className="bg-amber-400 hover:bg-amber-500 text-slate-900 font-extrabold text-xs sm:text-sm px-4 py-2.5 rounded-lg shadow-xs transition flex items-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            Tandai Semua Hadir
          </button>
        </div>
      </div>

      {/* Control Filters */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-5 shadow-xs border border-slate-200 dark:border-slate-700 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Pilih Tanggal Presensi:
          </label>
          <div className="relative">
            <Calendar className="w-4 h-4 text-emerald-600 absolute left-3.5 top-3" />
            <input
              type="date"
              value={tanggal}
              onChange={e => setTanggal(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Pilih Halaqoh & Musyrif:
          </label>
          <select
            value={selectedHalaqohId}
            onChange={e => setSelectedHalaqohId(e.target.value)}
            className="w-full py-2 px-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100 focus:ring-2 focus:ring-emerald-500"
          >
            {halaqohs.map(h => (
              <option key={h.id} value={h.id}>
                {h.namaHalaqoh} ({h.namaMusyrif})
              </option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Musyrif Attendance Card */}
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Presensi Musyrif / Musyrifah
              </span>
              <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <div className="w-1.5 h-5 bg-emerald-600 rounded-full"></div>
                {currentHalaqoh?.namaMusyrif} ({currentHalaqoh?.namaHalaqoh})
              </h3>
            </div>

            {/* Musyrif status selector */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-1 rounded-lg border border-slate-200 dark:border-slate-700">
              {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AbsensiStatus[]).map(st => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setMusyrifStatus(st)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-md transition ${
                    musyrifStatus === st
                      ? st === 'Hadir' ? 'bg-emerald-700 text-white' :
                        st === 'Izin' ? 'bg-blue-600 text-white' :
                        st === 'Sakit' ? 'bg-amber-600 text-white' : 'bg-rose-600 text-white'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <input
            type="text"
            value={musyrifKet}
            onChange={e => setMusyrifKet(e.target.value)}
            placeholder="Catatan / keterangan musyrif jika izin/sakit..."
            className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-800 dark:text-slate-200"
          />
        </div>

        {/* Santri Attendance List */}
        <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-xs border border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-700">
            <div>
              <h3 className="font-bold text-slate-800 dark:text-slate-100 text-base flex items-center gap-2">
                <div className="w-1.5 h-5 bg-emerald-600 rounded-full"></div>
                Daftar Santri ({santriInHalaqoh.length} Santri)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Pilih status kehadiran santri dan berikan notifikasi ke wali santri jika tidak hadir.
              </p>
            </div>
          </div>

          {santriInHalaqoh.length === 0 ? (
            <div className="text-center py-10 text-slate-400">
              <UserX className="w-10 h-10 mx-auto mb-2 text-slate-300" />
              <p className="text-sm">Belum ada santri terdaftar di halaqoh ini.</p>
              <p className="text-xs">Gunakan menu "Kelola Halaqoh" untuk menambah santri baru.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-700/60">
              {santriInHalaqoh.map((s, index) => {
                const stState = santriStates[s.id] || { status: 'Hadir', keterangan: '', utangZiyadah: false };
                const isAbsent = stState.status !== 'Hadir';

                return (
                  <div key={s.id} className="py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-100 text-sm">
                          {s.nama}
                        </h4>
                        <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-3 mt-0.5">
                          <span>NIS: {s.nis || '-'}</span>
                          <span>Wali: {s.namaWali} ({s.noHpWali})</span>
                        </div>
                      </div>
                    </div>

                    {/* Status Selectors & Actions */}
                    <div className="flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1 bg-slate-50 dark:bg-slate-900 p-1 rounded-2xl border border-slate-200 dark:border-slate-700">
                        {(['Hadir', 'Izin', 'Sakit', 'Alpa'] as AbsensiStatus[]).map(st => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => handleStatusChange(s.id, st)}
                            className={`px-2.5 py-1 text-xs font-bold rounded-xl transition ${
                              stState.status === st
                                ? st === 'Hadir' ? 'bg-emerald-600 text-white' :
                                  st === 'Izin' ? 'bg-blue-600 text-white' :
                                  st === 'Sakit' ? 'bg-amber-600 text-white' : 'bg-rose-600 text-white'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>

                      {/* Utang Ziyadah Toggle */}
                      <button
                        type="button"
                        onClick={() => handleUtangToggle(s.id)}
                        className={`px-2.5 py-1 text-xs font-semibold rounded-xl border transition flex items-center gap-1 ${
                          stState.utangZiyadah
                            ? 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/60 dark:text-amber-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-900 dark:text-slate-400 dark:border-slate-700'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5" />
                        Utang Ziyadah
                      </button>

                      {/* Immediate WA Alert if absent */}
                      {isAbsent && (
                        <button
                          type="button"
                          onClick={() => sendWhatsAppAbsenceAlert(s.id, stState.status, stState.keterangan)}
                          className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1"
                          title="Kirim notifikasi otomatis ketidakhadiran ke WA Orang Tua"
                        >
                          <Send className="w-3.5 h-3.5" />
                          Kirim WA Ortu
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-end">
            <button
              type="submit"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-2xl shadow-md transition flex items-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5 text-amber-300" />
              Simpan Presensi Kehadiran Online
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
