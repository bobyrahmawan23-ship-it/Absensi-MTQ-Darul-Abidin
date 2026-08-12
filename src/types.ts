export type UserRole = 'musyrif' | 'bendahara' | 'koordinator' | 'admin';

export interface UserAccount {
  id: string;
  name: string;
  role: UserRole;
  pin: string;
  halaqohId?: string; // If role is musyrif
  avatar?: string;
}

export interface Santri {
  id: string;
  nama: string;
  halaqohId: string;
  noHpWali: string;
  namaWali: string;
  nis?: string;
  jilidDefault?: string;
  targetJuz?: string;
  tanggalMasuk?: string;
}

export interface Halaqoh {
  id: string;
  namaHalaqoh: string; // e.g. "Pra Tahfidz 1", "Tahsin 2"
  namaMusyrif: string; // e.g. "Syahda Nisa", "U. Razan"
  musyrifPhone?: string;
  kategori: 'Pra Tahsin' | 'Tahsin' | 'Pra Tahfidz' | 'Tahfidz' | 'Itqon';
  santriIds: string[];
}

export type AbsensiStatus = 'Hadir' | 'Izin' | 'Sakit' | 'Alpa';

export interface RecordAbsensiSantri {
  santriId: string;
  status: AbsensiStatus;
  keterangan?: string;
  utangZiyadah?: boolean;
}

export interface RecordAbsensiMusyrif {
  halaqohId: string;
  namaMusyrif: string;
  status: AbsensiStatus;
  keterangan?: string;
}

export interface AbsensiHarian {
  id: string;
  tanggal: string; // YYYY-MM-DD
  halaqohId: string;
  musyrifAbsensi: RecordAbsensiMusyrif;
  santriAbsensi: RecordAbsensiSantri[];
  diinputOleh: string;
  waktuInput: string;
}

export type StatusLaporan = 'menunggu_bendahara' | 'siap_dikirim' | 'terkirim_ke_wali';

export interface ProgramPerbaikanBacaan {
  jilid: string; // e.g. "1 (satu)"
  halamanCapaianTerakhir: string; // e.g. "Halaman 49"
  standardisasiBacaan: 'Proses' | 'Lulus' | 'Tuntas';
  capaianKhotmah: string; // e.g. "QS. Al Alaq:1-12"
}

export interface ProgramTahfidz {
  totalSeluruhHafalan: string; // e.g. "10 halaman (Juz 30)"
  hafalanTerakhir: string; // e.g. "QS. Asy-Syams :14"
}

export interface ProgramItqon {
  totalMurojaah1Bulan: string; // e.g. "2 Juz" or "-"
  ujianHafalan: string; // e.g. "Lulus Juz 30 (Nilai 92)" or "-"
  tasmi: string; // e.g. "1 Kali (Juz 30 sekali duduk)" or "-"
}

export interface InformasiKeuangan {
  spp: string; // e.g. "Rp 250.000 (Lunas)"
  udt: string; // e.g. "Rp 50.000 (Lunas)"
  buku: string; // e.g. "Rp 35.000"
  infaqLainnya: string; // e.g. "Rp 20.000"
  catatanBendahara?: string;
  diisiTanggal?: string;
  bendaharaNama?: string;
}

export interface LaporanCapaianSantri {
  id: string;
  santriId: string;
  halaqohId: string;
  bulanTahun: string; // e.g. "Bulan April 2026"
  tanggalData: string; // e.g. "31/07/2026"
  namaMusyrif: string;
  namaSantri: string;
  
  perbaikanBacaan: ProgramPerbaikanBacaan;
  tahfidz: ProgramTahfidz;
  itqon: ProgramItqon;
  motivasiSaranMusyrif: string;
  
  keuangan: InformasiKeuangan;
  
  status: StatusLaporan;
  tanggalKirimWali?: string;
  dikirimOleh?: string;
}

export interface KriteriaGuruBermutu {
  tartilBacaan: number; // 1-100
  kebiasaanMembaca: number;
  hafalanMutqin3Juz: number;
  materiGhoribTajwid: number;
  iramaBayati: number;
  metodeMaqdis: number;
  berjiwaDaiMurobbi: number;
  disiplinWaktu: number;
  komitmenMutu: number;
  catatanEvaluasi?: string;
}

export interface EvaluasiMusyrif {
  musyrifName: string;
  halaqohNama: string;
  skorKriteria: KriteriaGuruBermutu;
  tanggalEvaluasi: string;
}

export interface TaskItem {
  id: string;
  judul: string;
  deskripsi: string;
  penanggungJawab: string;
  tenggatWaktu: string; // YYYY-MM-DD
  prioritas: 'Tinggi' | 'Sedang' | 'Rendah';
  selesai: boolean;
  kategori: 'Munaqosyah' | 'Rapat' | 'Keuangan' | 'Laporan' | 'Acara';
}

export interface AppNotification {
  id: string;
  judul: string;
  pesan: string;
  waktu: string;
  tipe: 'absen' | 'laporan' | 'keuangan' | 'tugas' | 'sistem';
  dibaca: boolean;
}
