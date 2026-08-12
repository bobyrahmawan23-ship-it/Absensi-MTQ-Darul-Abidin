import { Halaqoh, Santri, AbsensiHarian, LaporanCapaianSantri, UserAccount, EvaluasiMusyrif, TaskItem, AppNotification } from '../types';

export const initialAccounts: UserAccount[] = [
  { id: 'acc-1', name: 'Syahda Nisa', role: 'musyrif', pin: '1234', halaqohId: 'h-4', avatar: '🌸' },
  { id: 'acc-2', name: 'Ust. Razan', role: 'musyrif', pin: '1234', halaqohId: 'h-1', avatar: '👳' },
  { id: 'acc-3', name: 'Ust. Hendar', role: 'musyrif', pin: '1234', halaqohId: 'h-5', avatar: '📘' },
  { id: 'acc-4', name: 'Ibu Rahmawati (Bendahara)', role: 'bendahara', pin: '5555', avatar: '💰' },
  { id: 'acc-5', name: 'Ust. Ahmad (Koordinator Musyrif)', role: 'koordinator', pin: '7777', avatar: '👑' },
  { id: 'acc-6', name: 'Administrator MTQ', role: 'admin', pin: '9999', avatar: '⚙️' }
];

export const initialHalaqohs: Halaqoh[] = [
  { id: 'h-1', namaHalaqoh: 'Tahsin 1 - U. Razan', namaMusyrif: 'U. Razan', musyrifPhone: '6281234567801', kategori: 'Tahsin', santriIds: ['s-1', 's-2'] },
  { id: 'h-2', namaHalaqoh: 'Tahsin 2 - U. Alya', namaMusyrif: 'U. Alya', musyrifPhone: '6281234567802', kategori: 'Tahsin', santriIds: ['s-3', 's-4'] },
  { id: 'h-3', namaHalaqoh: 'Pra Tahfidz A - U. Sri', namaMusyrif: 'U. Sri', musyrifPhone: '6281234567803', kategori: 'Pra Tahfidz', santriIds: ['s-5'] },
  { id: 'h-4', namaHalaqoh: 'Pra Tahfidz 1 - Syahda Nisa', namaMusyrif: 'Syahda Nisa', musyrifPhone: '6281234567804', kategori: 'Pra Tahfidz', santriIds: ['s-6', 's-7'] },
  { id: 'h-5', namaHalaqoh: 'Tahfidz Juz 30 - U. Hendar', namaMusyrif: 'U. Hendar', musyrifPhone: '6281234567805', kategori: 'Tahfidz', santriIds: ['s-8', 's-9'] },
  { id: 'h-6', namaHalaqoh: 'Tahfidz Juz 29 - U. Nakami', namaMusyrif: 'U. Nakami', musyrifPhone: '6281234567806', kategori: 'Tahfidz', santriIds: ['s-10'] },
  { id: 'h-7', namaHalaqoh: 'Pra Tahsin - U. Yani', namaMusyrif: 'U. Yani', musyrifPhone: '6281234567807', kategori: 'Pra Tahsin', santriIds: ['s-11'] },
  { id: 'h-8', namaHalaqoh: 'Itqon Murojaah - U. Zenita', namaMusyrif: 'U. Zenita', musyrifPhone: '6281234567808', kategori: 'Itqon', santriIds: ['s-12'] },
  { id: 'h-9', namaHalaqoh: 'Tahfidz Lanjutan - U. Syawal', namaMusyrif: 'U. Syawal', musyrifPhone: '6281234567809', kategori: 'Tahfidz', santriIds: ['s-13'] }
];

export const initialSantriList: Santri[] = [
  { id: 's-1', nama: 'Muhammad Fatih', halaqohId: 'h-1', noHpWali: '6281299887701', namaWali: 'Bpk. Fatih', nis: '2026001', jilidDefault: 'Jilid 2', targetJuz: 'Juz 30' },
  { id: 's-2', nama: 'Ahmad Zaki', halaqohId: 'h-1', noHpWali: '6281299887702', namaWali: 'Ibu Zaki', nis: '2026002', jilidDefault: 'Jilid 3', targetJuz: 'Juz 30' },
  { id: 's-3', nama: 'Aisyah Humaira', halaqohId: 'h-2', noHpWali: '6281299887703', namaWali: 'Bpk. Humaira', nis: '2026003', jilidDefault: 'Jilid 4', targetJuz: 'Juz 30' },
  { id: 's-4', nama: 'Khadijah Az-Zahra', halaqohId: 'h-2', noHpWali: '6281299887704', namaWali: 'Ibu Zahra', nis: '2026004', jilidDefault: 'Jilid 5', targetJuz: 'Juz 30' },
  { id: 's-5', nama: 'Umar Faruq', halaqohId: 'h-3', noHpWali: '6281299887705', namaWali: 'Bpk. Faruq', nis: '2026005', jilidDefault: 'Al-Qur\'an', targetJuz: 'Juz 29-30' },
  { id: 's-6', nama: 'Almeera Rafifah Sholehul Kandi ✨', halaqohId: 'h-4', noHpWali: '6281311223344', namaWali: 'Bpk. Sholehul Kandi', nis: '2026006', jilidDefault: '1 (satu)', targetJuz: 'Juz 30' },
  { id: 's-7', nama: 'Bilqis Nadira', halaqohId: 'h-4', noHpWali: '6281299887707', namaWali: 'Ibu Nadira', nis: '2026007', jilidDefault: '2 (dua)', targetJuz: 'Juz 30' },
  { id: 's-8', nama: 'Rayhan Al-Ghifari', halaqohId: 'h-5', noHpWali: '6281299887708', namaWali: 'Bpk. Ghifari', nis: '2026008', jilidDefault: 'Al-Qur\'an', targetJuz: 'Juz 30' },
  { id: 's-9', nama: 'Zaid bin Tsabit', halaqohId: 'h-5', noHpWali: '6281299887709', namaWali: 'Bpk. Tsabit', nis: '2026009', jilidDefault: 'Al-Qur\'an', targetJuz: 'Juz 30' },
  { id: 's-10', nama: 'Fathimah An-Nisa', halaqohId: 'h-6', noHpWali: '6281299887710', namaWali: 'Ibu Fathimah', nis: '2026010', jilidDefault: 'Al-Qur\'an', targetJuz: 'Juz 29' },
  { id: 's-11', nama: 'Naufal Rizqi', halaqohId: 'h-7', noHpWali: '6281299887711', namaWali: 'Bpk. Rizqi', nis: '2026011', jilidDefault: 'Pra Tahsin', targetJuz: 'Juz 30' },
  { id: 's-12', nama: 'Salma Salsabila', halaqohId: 'h-8', noHpWali: '6281299887712', namaWali: 'Ibu Salma', nis: '2026012', jilidDefault: 'Al-Qur\'an', targetJuz: '3 Juz Mutqin' },
  { id: 's-13', nama: 'Hamzah Abdul Jabbar', halaqohId: 'h-9', noHpWali: '6281299887713', namaWali: 'Bpk. Jabbar', nis: '2026013', jilidDefault: 'Al-Qur\'an', targetJuz: '5 Juz' }
];

export const initialAbsensiHistory: AbsensiHarian[] = [
  {
    id: 'abs-1',
    tanggal: '2026-08-10',
    halaqohId: 'h-4',
    musyrifAbsensi: { halaqohId: 'h-4', namaMusyrif: 'Syahda Nisa', status: 'Hadir' },
    santriAbsensi: [
      { santriId: 's-6', status: 'Hadir', utangZiyadah: false },
      { santriId: 's-7', status: 'Izin', keterangan: 'Acara keluarga', utangZiyadah: true }
    ],
    diinputOleh: 'Syahda Nisa',
    waktuInput: '2026-08-10 07:30'
  },
  {
    id: 'abs-2',
    tanggal: '2026-08-11',
    halaqohId: 'h-4',
    musyrifAbsensi: { halaqohId: 'h-4', namaMusyrif: 'Syahda Nisa', status: 'Hadir' },
    santriAbsensi: [
      { santriId: 's-6', status: 'Hadir', utangZiyadah: false },
      { santriId: 's-7', status: 'Hadir', utangZiyadah: false }
    ],
    diinputOleh: 'Syahda Nisa',
    waktuInput: '2026-08-11 07:15'
  },
  {
    id: 'abs-3',
    tanggal: '2026-08-11',
    halaqohId: 'h-1',
    musyrifAbsensi: { halaqohId: 'h-1', namaMusyrif: 'U. Razan', status: 'Hadir' },
    santriAbsensi: [
      { santriId: 's-1', status: 'Hadir', utangZiyadah: false },
      { santriId: 's-2', status: 'Sakit', keterangan: 'Demam', utangZiyadah: false }
    ],
    diinputOleh: 'U. Razan',
    waktuInput: '2026-08-11 08:00'
  }
];

export const initialLaporanList: LaporanCapaianSantri[] = [
  {
    id: 'lap-1',
    santriId: 's-6',
    halaqohId: 'h-4',
    bulanTahun: 'Bulan April 2026',
    tanggalData: '31/07/2026',
    namaMusyrif: 'Syahda Nisa',
    namaSantri: 'Almeera Rafifah Sholehul Kandi ✨',
    perbaikanBacaan: {
      jilid: '1 (satu)',
      halamanCapaianTerakhir: 'Halaman 49',
      standardisasiBacaan: 'Proses',
      capaianKhotmah: 'QS. Al Alaq:1-12'
    },
    tahfidz: {
      totalSeluruhHafalan: '10 halaman (Juz 30)',
      hafalanTerakhir: 'QS.Asy-Syams :14'
    },
    itqon: {
      totalMurojaah1Bulan: '-',
      ujianHafalan: '-',
      tasmi: '-'
    },
    motivasiSaranMusyrif: 'Masya Allah, pertahankan semangat dan tingkatkan fokus dalam belajarnya, ya. Semoga Allah SWT memberi ananda kemudahan dalam setiap urusan. Baarakallaahu fiik. 🤍',
    keuangan: {
      spp: 'Rp 250.000 (Lunas)',
      udt: 'Rp 50.000 (Lunas)',
      buku: 'Rp 35.000 (Sudah dibayar)',
      infaqLainnya: 'Rp 20.000',
      catatanBendahara: 'Pembayaran Lunas via Transfer BCA',
      diisiTanggal: '31/07/2026',
      bendaharaNama: 'Ibu Rahmawati'
    },
    status: 'terkirim_ke_wali',
    tanggalKirimWali: '31/07/2026 10:15',
    dikirimOleh: 'Syahda Nisa'
  },
  {
    id: 'lap-2',
    santriId: 's-1',
    halaqohId: 'h-1',
    bulanTahun: 'Bulan April 2026',
    tanggalData: '31/07/2026',
    namaMusyrif: 'U. Razan',
    namaSantri: 'Muhammad Fatih',
    perbaikanBacaan: {
      jilid: '2 (dua)',
      halamanCapaianTerakhir: 'Halaman 20',
      standardisasiBacaan: 'Proses',
      capaianKhotmah: 'Jilid 2 Bab Mad'
    },
    tahfidz: {
      totalSeluruhHafalan: '15 halaman (Juz 30)',
      hafalanTerakhir: 'QS. Al-Inshiqaq : 1-15'
    },
    itqon: {
      totalMurojaah1Bulan: '1 Juz',
      ujianHafalan: 'Surah An-Naba s.d An-Nas',
      tasmi: '1 kali'
    },
    motivasiSaranMusyrif: 'Alhamdulillah ananda Fatih sangat rajin dan aktif di halaqoh. Tingkatkan murojaah di rumah.',
    keuangan: {
      spp: '',
      udt: '',
      buku: '',
      infaqLainnya: ''
    },
    status: 'menunggu_bendahara'
  },
  {
    id: 'lap-3',
    santriId: 's-7',
    halaqohId: 'h-4',
    bulanTahun: 'Bulan April 2026',
    tanggalData: '31/07/2026',
    namaMusyrif: 'Syahda Nisa',
    namaSantri: 'Bilqis Nadira',
    perbaikanBacaan: {
      jilid: '2 (dua)',
      halamanCapaianTerakhir: 'Halaman 12',
      standardisasiBacaan: 'Proses',
      capaianKhotmah: 'Jilid 2 Sub-halaman 12'
    },
    tahfidz: {
      totalSeluruhHafalan: '8 halaman',
      hafalanTerakhir: 'QS. Al-Lail : 1-21'
    },
    itqon: {
      totalMurojaah1Bulan: '-',
      ujianHafalan: '-',
      tasmi: '-'
    },
    motivasiSaranMusyrif: 'Ananda Bilqis sangat kooperatif, perlu ditambah pembiasaan baca di rumah.',
    keuangan: {
      spp: 'Rp 250.000 (Lunas)',
      udt: 'Rp 50.000 (Lunas)',
      buku: 'Rp 0',
      infaqLainnya: 'Rp 10.000',
      catatanBendahara: 'Pembayaran Cash via Musyrif',
      diisiTanggal: '01/08/2026',
      bendaharaNama: 'Ibu Rahmawati'
    },
    status: 'siap_dikirim'
  }
];

export const initialEvaluasiMusyrif: EvaluasiMusyrif[] = [
  {
    musyrifName: 'Syahda Nisa',
    halaqohNama: 'Pra Tahfidz 1',
    tanggalEvaluasi: '2026-08-01',
    skorKriteria: {
      tartilBacaan: 92,
      kebiasaanMembaca: 95,
      hafalanMutqin3Juz: 90,
      materiGhoribTajwid: 88,
      iramaBayati: 85,
      metodeMaqdis: 92,
      berjiwaDaiMurobbi: 94,
      disiplinWaktu: 96,
      komitmenMutu: 95,
      catatanEvaluasi: 'Musyrifah sangat telaten, inovatif, dan tepat waktu dalam mengirimkan laporan capaian santri.'
    }
  },
  {
    musyrifName: 'U. Razan',
    halaqohNama: 'Tahsin 1',
    tanggalEvaluasi: '2026-08-01',
    skorKriteria: {
      tartilBacaan: 90,
      kebiasaanMembaca: 88,
      hafalanMutqin3Juz: 85,
      materiGhoribTajwid: 90,
      iramaBayati: 82,
      metodeMaqdis: 89,
      berjiwaDaiMurobbi: 90,
      disiplinWaktu: 92,
      komitmenMutu: 90,
      catatanEvaluasi: 'Penguasaan Tajwid sangat baik. Perlu penguatan irama bayati untuk variasi santri.'
    }
  }
];

export const initialTasks: TaskItem[] = [
  { id: 'task-1', judul: 'Input Laporan Capaian Bulan April 2026', deskripsi: 'Seluruh Musyrif wajib menyelesaikan draf laporan capaian santri', penanggungJawab: 'Semua Musyrif', tenggatWaktu: '2026-08-15', prioritas: 'Tinggi', selesai: false, kategori: 'Laporan' },
  { id: 'task-2', judul: 'Lengkapi Data Keuangan SPP & UDT', deskripsi: 'Bendahara memproses antrean laporan santri yang sudah siap', penanggungJawab: 'Ibu Rahmawati', tenggatWaktu: '2026-08-16', prioritas: 'Tinggi', selesai: false, kategori: 'Keuangan' },
  { id: 'task-3', judul: 'Persiapan Munaqosyah Semester 1', deskripsi: 'Penyusunan jadwal penguji tasmi & munaqosyah juz 30', penanggungJawab: 'Ust. Ahmad (Koordinator)', tenggatWaktu: '2026-08-25', prioritas: 'Sedang', selesai: false, kategori: 'Munaqosyah' }
];

export const initialNotifications: AppNotification[] = [
  { id: 'notif-1', judul: 'Laporan Dikirim ke Orang Tua', pesan: 'Syahda Nisa telah mengirimkan Laporan Bulan April ke wali santri Almeera Rafifah ✨', waktu: '31/07/2026 10:15', tipe: 'laporan', dibaca: false },
  { id: 'notif-2', judul: 'Antrean Keuangan Ditambahkan', pesan: 'Laporan M. Fatih (Tahsin 1) membutuhkan pengisian SPP/UDT oleh Bendahara', waktu: '31/07/2026 11:00', tipe: 'keuangan', dibaca: false },
  { id: 'notif-3', judul: 'Peringatan Ketidakhadiran', pesan: 'Santri Ahmad Zaki tercatat Sakit pada 11/08/2026', waktu: '11/08/2026 08:00', tipe: 'absen', dibaca: true }
];
