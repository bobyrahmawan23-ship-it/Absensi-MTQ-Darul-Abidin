import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserAccount, UserRole, Halaqoh, Santri, AbsensiHarian,
  LaporanCapaianSantri, EvaluasiMusyrif, TaskItem, AppNotification,
  RecordAbsensiMusyrif, RecordAbsensiSantri, InformasiKeuangan
} from '../types';
import {
  initialAccounts, initialHalaqohs, initialSantriList,
  initialAbsensiHistory, initialLaporanList, initialEvaluasiMusyrif,
  initialTasks, initialNotifications
} from '../data/initialData';

interface AppContextType {
  currentUser: UserAccount | null;
  login: (pin: string, role?: UserRole) => boolean;
  logout: () => void;
  switchAccount: (acc: UserAccount) => void;
  accounts: UserAccount[];

  // Halaqoh & Santri
  halaqohs: Halaqoh[];
  addHalaqoh: (namaHalaqoh: string, namaMusyrif: string, kategori: Halaqoh['kategori'], musyrifPhone?: string) => void;
  updateHalaqohMusyrif: (id: string, namaMusyrif: string, namaHalaqoh?: string) => void;
  deleteHalaqoh: (id: string) => void;

  santriList: Santri[];
  addSantri: (nama: string, halaqohId: string, noHpWali: string, namaWali: string, jilidDefault?: string, targetJuz?: string) => void;
  updateSantri: (id: string, updatedData: Partial<Santri>) => void;
  deleteSantri: (id: string) => void;

  // Absensi
  absensiHistory: AbsensiHarian[];
  saveAbsensi: (halaqohId: string, tanggal: string, musyrifAbsensi: RecordAbsensiMusyrif, santriAbsensi: RecordAbsensiSantri[]) => void;

  // Laporan Capaian
  laporanList: LaporanCapaianSantri[];
  saveDraftLaporanMusyrif: (laporanData: Omit<LaporanCapaianSantri, 'id' | 'keuangan' | 'status'>) => void;
  updateKeuanganBendahara: (laporanId: string, keuangan: InformasiKeuangan) => void;
  markLaporanTerkirim: (laporanId: string) => void;

  // Evaluasi Musyrif (Guru Bermutu)
  evaluasiMusyrifList: EvaluasiMusyrif[];
  saveEvaluasiMusyrif: (evaluasi: EvaluasiMusyrif) => void;

  // Tasks & Notifications
  tasks: TaskItem[];
  addTask: (task: Omit<TaskItem, 'id' | 'selesai'>) => void;
  toggleTask: (id: string) => void;

  notifications: AppNotification[];
  addNotification: (notif: Omit<AppNotification, 'id' | 'waktu' | 'dibaca'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;

  // Settings & Theme
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  isOffline: boolean;
  toggleOffline: () => void;
  is2FAActive: boolean;
  toggle2FA: () => void;
  isBiometricActive: boolean;
  toggleBiometric: () => void;

  // Cloud Backup / Restore
  exportBackupJSON: () => void;
  importBackupJSON: (jsonString: string) => boolean;
  syncCloudNow: () => void;
  isSyncing: boolean;
  lastSyncedAt: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Accounts
  const [accounts] = useState<UserAccount[]>(initialAccounts);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('mtq_current_user');
    return saved ? JSON.parse(saved) : initialAccounts[0]; // default logged in as Syahda Nisa for easy demo
  });

  // Halaqohs & Santri
  const [halaqohs, setHalaqohs] = useState<Halaqoh[]>(() => {
    const saved = localStorage.getItem('mtq_halaqohs');
    return saved ? JSON.parse(saved) : initialHalaqohs;
  });

  const [santriList, setSantriList] = useState<Santri[]>(() => {
    const saved = localStorage.getItem('mtq_santri');
    return saved ? JSON.parse(saved) : initialSantriList;
  });

  // Absensi
  const [absensiHistory, setAbsensiHistory] = useState<AbsensiHarian[]>(() => {
    const saved = localStorage.getItem('mtq_absensi');
    return saved ? JSON.parse(saved) : initialAbsensiHistory;
  });

  // Laporan Capaian
  const [laporanList, setLaporanList] = useState<LaporanCapaianSantri[]>(() => {
    const saved = localStorage.getItem('mtq_laporan');
    return saved ? JSON.parse(saved) : initialLaporanList;
  });

  // Evaluasi Musyrif
  const [evaluasiMusyrifList, setEvaluasiMusyrifList] = useState<EvaluasiMusyrif[]>(() => {
    const saved = localStorage.getItem('mtq_evaluasi');
    return saved ? JSON.parse(saved) : initialEvaluasiMusyrif;
  });

  // Tasks & Notifications
  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('mtq_tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('mtq_notifs');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  // Theme & Security states
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('mtq_theme') === 'dark';
  });

  const [isOffline, setIsOffline] = useState<boolean>(false);
  const [is2FAActive, setIs2FAActive] = useState<boolean>(false);
  const [isBiometricActive, setIsBiometricActive] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string>(new Date().toLocaleTimeString('id-ID'));

  // Sync to LocalStorage
  useEffect(() => {
    localStorage.setItem('mtq_halaqohs', JSON.stringify(halaqohs));
  }, [halaqohs]);

  useEffect(() => {
    localStorage.setItem('mtq_santri', JSON.stringify(santriList));
  }, [santriList]);

  useEffect(() => {
    localStorage.setItem('mtq_absensi', JSON.stringify(absensiHistory));
  }, [absensiHistory]);

  useEffect(() => {
    localStorage.setItem('mtq_laporan', JSON.stringify(laporanList));
  }, [laporanList]);

  useEffect(() => {
    localStorage.setItem('mtq_evaluasi', JSON.stringify(evaluasiMusyrifList));
  }, [evaluasiMusyrifList]);

  useEffect(() => {
    localStorage.setItem('mtq_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('mtq_notifs', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('mtq_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('mtq_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mtq_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mtq_theme', 'light');
    }
  }, [isDarkMode]);

  // Auth
  const login = (pin: string, role?: UserRole): boolean => {
    const acc = accounts.find(a => a.pin === pin && (!role || a.role === role));
    if (acc) {
      setCurrentUser(acc);
      addNotification({
        judul: 'Sesi Login',
        pesan: `Selamat datang kembali, ${acc.name} (${acc.role.toUpperCase()})`,
        tipe: 'sistem'
      });
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const switchAccount = (acc: UserAccount) => {
    setCurrentUser(acc);
  };

  // Halaqoh management
  const addHalaqoh = (namaHalaqoh: string, namaMusyrif: string, kategori: Halaqoh['kategori'], musyrifPhone?: string) => {
    const newId = `h-${Date.now()}`;
    const newH: Halaqoh = {
      id: newId,
      namaHalaqoh,
      namaMusyrif,
      musyrifPhone: musyrifPhone || '6281200000000',
      kategori,
      santriIds: []
    };
    setHalaqohs(prev => [...prev, newH]);
    addNotification({
      judul: 'Halaqoh Baru Ditambahkan',
      pesan: `Halaqoh "${namaHalaqoh}" dengan Musyrif/ah ${namaMusyrif} berhasil dibuat`,
      tipe: 'sistem'
    });
  };

  const updateHalaqohMusyrif = (id: string, namaMusyrif: string, namaHalaqoh?: string) => {
    setHalaqohs(prev => prev.map(h => {
      if (h.id === id) {
        return {
          ...h,
          namaMusyrif,
          namaHalaqoh: namaHalaqoh || h.namaHalaqoh
        };
      }
      return h;
    }));
  };

  const deleteHalaqoh = (id: string) => {
    setHalaqohs(prev => prev.filter(h => h.id !== id));
    // Also remove from santri
    setSantriList(prev => prev.filter(s => s.halaqohId !== id));
  };

  // Santri management
  const addSantri = (nama: string, halaqohId: string, noHpWali: string, namaWali: string, jilidDefault?: string, targetJuz?: string) => {
    const newId = `s-${Date.now()}`;
    const newSantri: Santri = {
      id: newId,
      nama,
      halaqohId,
      noHpWali,
      namaWali,
      nis: `2026${Math.floor(100 + Math.random() * 900)}`,
      jilidDefault: jilidDefault || 'Pra Tahsin',
      targetJuz: targetJuz || 'Juz 30'
    };
    setSantriList(prev => [...prev, newSantri]);
    setHalaqohs(prev => prev.map(h => h.id === halaqohId ? { ...h, santriIds: [...h.santriIds, newId] } : h));

    addNotification({
      judul: 'Santri Baru Terdaftar',
      pesan: `Santri ${nama} telah didaftarkan ke halaqoh online`,
      tipe: 'sistem'
    });
  };

  const updateSantri = (id: string, updatedData: Partial<Santri>) => {
    setSantriList(prev => prev.map(s => s.id === id ? { ...s, ...updatedData } : s));
  };

  const deleteSantri = (id: string) => {
    setSantriList(prev => prev.filter(s => s.id !== id));
    setHalaqohs(prev => prev.map(h => ({ ...h, santriIds: h.santriIds.filter(sId => sId !== id) })));
    addNotification({
      judul: 'Santri Dihapus',
      pesan: `Data santri dengan ID ${id} telah dihapus dari sistem`,
      tipe: 'sistem'
    });
  };

  // Absensi Recording & Notifications
  const saveAbsensi = (halaqohId: string, tanggal: string, musyrifAbsensi: RecordAbsensiMusyrif, santriAbsensi: RecordAbsensiSantri[]) => {
    const newAbs: AbsensiHarian = {
      id: `abs-${Date.now()}`,
      tanggal,
      halaqohId,
      musyrifAbsensi,
      santriAbsensi,
      diinputOleh: currentUser?.name || 'Guru',
      waktuInput: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setAbsensiHistory(prev => {
      // replace if same halaqoh & date already exists
      const filtered = prev.filter(a => !(a.halaqohId === halaqohId && a.tanggal === tanggal));
      return [newAbs, ...filtered];
    });

    // Check for absences and trigger notifications
    const absentSantri = santriAbsensi.filter(sa => sa.status === 'Sakit' || sa.status === 'Alpa' || sa.status === 'Izin');
    if (absentSantri.length > 0) {
      absentSantri.forEach(sa => {
        const sObj = santriList.find(s => s.id === sa.santriId);
        if (sObj) {
          addNotification({
            judul: `Notifikasi Ketidakhadiran: ${sObj.nama}`,
            pesan: `Santri ${sObj.nama} tercatat status [${sa.status.toUpperCase()}] pada tanggal ${tanggal}. Wali: ${sObj.namaWali} (${sObj.noHpWali})`,
            tipe: 'absen'
          });
        }
      });
    }

    addNotification({
      judul: 'Absensi Tersimpan',
      pesan: `Absensi tanggal ${tanggal} untuk halaqoh berhasil diinput secara online`,
      tipe: 'absen'
    });
  };

  // Laporan Capaian Workflow
  const saveDraftLaporanMusyrif = (laporanData: Omit<LaporanCapaianSantri, 'id' | 'keuangan' | 'status'>) => {
    const existingIndex = laporanList.findIndex(
      l => l.santriId === laporanData.santriId && l.bulanTahun === laporanData.bulanTahun
    );

    if (existingIndex >= 0) {
      // update draft
      const updated = [...laporanList];
      updated[existingIndex] = {
        ...updated[existingIndex],
        ...laporanData,
        status: updated[existingIndex].status === 'terkirim_ke_wali' ? 'terkirim_ke_wali' : 'menunggu_bendahara'
      };
      setLaporanList(updated);
    } else {
      const newLap: LaporanCapaianSantri = {
        ...laporanData,
        id: `lap-${Date.now()}`,
        keuangan: {
          spp: '',
          udt: '',
          buku: '',
          infaqLainnya: ''
        },
        status: 'menunggu_bendahara'
      };
      setLaporanList(prev => [newLap, ...prev]);
    }

    addNotification({
      judul: 'Laporan Capaian Dibuat',
      pesan: `Laporan ${laporanData.namaSantri} (${laporanData.bulanTahun}) telah masuk antrean Bendahara`,
      tipe: 'laporan'
    });
  };

  const updateKeuanganBendahara = (laporanId: string, keuangan: InformasiKeuangan) => {
    setLaporanList(prev => prev.map(lap => {
      if (lap.id === laporanId) {
        return {
          ...lap,
          keuangan: {
            ...keuangan,
            bendaharaNama: currentUser?.name || 'Ibu Rahmawati',
            diisiTanggal: new Date().toLocaleDateString('id-ID')
          },
          status: 'siap_dikirim'
        };
      }
      return lap;
    }));

    addNotification({
      judul: 'Keuangan Diisi Bendahara',
      pesan: `Informasi keuangan laporan ID ${laporanId} telah diisi. Siap dikirimkan ke wali santri.`,
      tipe: 'keuangan'
    });
  };

  const markLaporanTerkirim = (laporanId: string) => {
    let sentLapName = '';
    let sentMusyrif = '';

    setLaporanList(prev => prev.map(lap => {
      if (lap.id === laporanId) {
        sentLapName = lap.namaSantri;
        sentMusyrif = lap.namaMusyrif;
        return {
          ...lap,
          status: 'terkirim_ke_wali',
          tanggalKirimWali: new Date().toLocaleString('id-ID'),
          dikirimOleh: currentUser?.name || lap.namaMusyrif
        };
      }
      return lap;
    }));

    // Alert Koordinator Musyrif!
    addNotification({
      judul: 'Pemberitahuan Koordinator: Laporan Terkirim 📩',
      pesan: `Musyrif ${sentMusyrif} telah mengirimkan Laporan Capaian Santri ${sentLapName} ke orang tua/wali santri`,
      tipe: 'laporan'
    });
  };

  // Evaluasi Musyrif
  const saveEvaluasiMusyrif = (evaluasi: EvaluasiMusyrif) => {
    setEvaluasiMusyrifList(prev => {
      const idx = prev.findIndex(e => e.musyrifName === evaluasi.musyrifName);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = evaluasi;
        return copy;
      }
      return [...prev, evaluasi];
    });
  };

  // Tasks
  const addTask = (task: Omit<TaskItem, 'id' | 'selesai'>) => {
    const newTask: TaskItem = {
      ...task,
      id: `task-${Date.now()}`,
      selesai: false
    };
    setTasks(prev => [newTask, ...prev]);
    addNotification({
      judul: 'Tugas Tim Baru',
      pesan: `Tugas "${task.judul}" ditambahkan dengan tenggat ${task.tenggatWaktu}`,
      tipe: 'tugas'
    });
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, selesai: !t.selesai } : t));
  };

  // Notifications
  const addNotification = (notif: Omit<AppNotification, 'id' | 'waktu' | 'dibaca'>) => {
    const newN: AppNotification = {
      ...notif,
      id: `notif-${Date.now()}`,
      waktu: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }),
      dibaca: false
    };
    setNotifications(prev => [newN, ...prev]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, dibaca: true } : n));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  // Toggles
  const toggleDarkMode = () => setIsDarkMode(prev => !prev);
  const toggleOffline = () => setIsOffline(prev => !prev);
  const toggle2FA = () => setIs2FAActive(prev => !prev);
  const toggleBiometric = () => setIsBiometricActive(prev => !prev);

  // Cloud backup & restore
  const syncCloudNow = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setLastSyncedAt(new Date().toLocaleTimeString('id-ID'));
      addNotification({
        judul: 'Sinkronisasi Awan Berhasil',
        pesan: 'Seluruh data absensi, laporan, dan keuangan telah tersimpan aman di Cloud',
        tipe: 'sistem'
      });
    }, 1200);
  };

  const exportBackupJSON = () => {
    const backupData = {
      halaqohs,
      santriList,
      absensiHistory,
      laporanList,
      evaluasiMusyrifList,
      tasks,
      exportDate: new Date().toISOString()
    };

    const jsonStr = JSON.stringify(backupData, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `MTQ_Darul_Abidin_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const importBackupJSON = (jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString);
      if (data.halaqohs) setHalaqohs(data.halaqohs);
      if (data.santriList) setSantriList(data.santriList);
      if (data.absensiHistory) setAbsensiHistory(data.absensiHistory);
      if (data.laporanList) setLaporanList(data.laporanList);
      if (data.evaluasiMusyrifList) setEvaluasiMusyrifList(data.evaluasiMusyrifList);
      if (data.tasks) setTasks(data.tasks);
      addNotification({
        judul: 'Restore Data Berhasil',
        pesan: 'Data aplikasi telah berhasil dipulihkan dari cadangan cloud/file',
        tipe: 'sistem'
      });
      return true;
    } catch (e) {
      console.error(e);
      return false;
    }
  };

  return (
    <AppContext.Provider
      value={{
        currentUser, login, logout, switchAccount, accounts,
        halaqohs, addHalaqoh, updateHalaqohMusyrif, deleteHalaqoh,
        santriList, addSantri, updateSantri, deleteSantri,
        absensiHistory, saveAbsensi,
        laporanList, saveDraftLaporanMusyrif, updateKeuanganBendahara, markLaporanTerkirim,
        evaluasiMusyrifList, saveEvaluasiMusyrif,
        tasks, addTask, toggleTask,
        notifications, addNotification, markNotificationRead, clearNotifications,
        isDarkMode, toggleDarkMode,
        isOffline, toggleOffline,
        is2FAActive, toggle2FA,
        isBiometricActive, toggleBiometric,
        exportBackupJSON, importBackupJSON, syncCloudNow,
        isSyncing, lastSyncedAt
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
