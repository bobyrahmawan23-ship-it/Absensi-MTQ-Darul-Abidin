import jsPDF from 'jspdf';
import * as XLSX from 'xlsx';
import { LaporanCapaianSantri, Halaqoh, AbsensiHarian, Santri } from '../types';

/**
 * Formats Laporan Capaian Santri into exact WhatsApp text message matching prompt requirements
 */
export function formatLaporanWhatsAppText(lap: LaporanCapaianSantri, halaqohName?: string): string {
  const hName = halaqohName || lap.halaqohId;
  return `*Laporan Capaian Santri ${lap.bulanTahun}*
Data diambil dari tanggal ${lap.tanggalData}
*Halaqoh :* ${hName}
*Nama Musyrif/ah:* ${lap.namaMusyrif}
*Nama Santri:* ${lap.namaSantri}

*1️⃣ Program Perbaikan Bacaan :* Pra Tahsin
a. Jilid : ${lap.perbaikanBacaan.jilid}
b. Halaman capaian terakhir: ${lap.perbaikanBacaan.halamanCapaianTerakhir}
c. Standardisasi Bacaan: ${lap.perbaikanBacaan.standardisasiBacaan}
d. Capaian Khotmah: ${lap.perbaikanBacaan.capaianKhotmah}

*2️⃣ Tahfidz*
a. Total Seluruh Hafalan : ${lap.tahfidz.totalSeluruhHafalan}
b. Hafalan terakhir: ${lap.tahfidz.hafalanTerakhir}

*3️⃣ Program Itqon Hafalan*
a. Total Murojaah selama 1 bulan: ${lap.itqon.totalMurojaah1Bulan || '-'}
b. Ujian Hafalan: ${lap.itqon.ujianHafalan || '-'}
c. Tasmi': ${lap.itqon.tasmi || '-'}

*4️⃣ Motivasi/saran dari Musyrif:*
${lap.motivasiSaranMusyrif}

*Informasi Keuangan diisi oleh bendahara:*
a. SPP: ${lap.keuangan.spp || '-'}
b. UDT: ${lap.keuangan.udt || '-'}
c. Buku: ${lap.keuangan.buku || '-'}
d. Infaq lainnya: ${lap.keuangan.infaqLainnya || '-'}

_Salam hangat dari MTQ DARUL ABIDIN_ 🤍`;
}

/**
 * Opens WhatsApp chat with prefilled text
 */
export function openWhatsAppReport(phone: string, text: string) {
  let cleanPhone = phone.replace(/[^0-9]/g, '');
  if (cleanPhone.startsWith('0')) {
    cleanPhone = '62' + cleanPhone.slice(1);
  }
  const encodedText = encodeURIComponent(text);
  const waUrl = `https://wa.me/${cleanPhone}?text=${encodedText}`;
  window.open(waUrl, '_blank');
}

/**
 * Exports Laporan Capaian Santri to PDF
 */
export function exportLaporanToPDF(lap: LaporanCapaianSantri, halaqohName: string) {
  const doc = new jsPDF();
  
  // Header
  doc.setFillColor(15, 118, 110); // Emerald color #0f766e
  doc.rect(0, 0, 210, 32, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text('MTQ DARUL ABIDIN', 105, 14, { align: 'center' });
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(`LAPORAN CAPAIAN SANTRI - ${lap.bulanTahun.toUpperCase()}`, 105, 24, { align: 'center' });
  
  // Meta Info
  doc.setTextColor(30, 41, 59);
  doc.setFontSize(10);
  let y = 42;
  
  doc.setFont('helvetica', 'bold');
  doc.text(`Data Diambil Tanggal: ${lap.tanggalData}`, 15, y);
  y += 7;
  doc.text(`Halaqoh: ${halaqohName}`, 15, y);
  doc.text(`Nama Musyrif/ah: ${lap.namaMusyrif}`, 110, y);
  y += 7;
  doc.text(`Nama Santri: ${lap.namaSantri}`, 15, y);
  y += 10;
  
  doc.setLineWidth(0.5);
  doc.setDrawColor(203, 213, 225);
  doc.line(15, y, 195, y);
  y += 8;

  // 1. Program Perbaikan Bacaan
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('1. PROGRAM PERBAIKAN BACAAN (PRA TAHSIN / TAHSIN)', 15, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);
  doc.text(`a. Jilid: ${lap.perbaikanBacaan.jilid}`, 20, y); y += 6;
  doc.text(`b. Halaman Capaian Terakhir: ${lap.perbaikanBacaan.halamanCapaianTerakhir}`, 20, y); y += 6;
  doc.text(`c. Standardisasi Bacaan: ${lap.perbaikanBacaan.standardisasiBacaan}`, 20, y); y += 6;
  doc.text(`d. Capaian Khotmah: ${lap.perbaikanBacaan.capaianKhotmah}`, 20, y); y += 9;

  // 2. Tahfidz
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('2. TAHFIDZ AL-QURAN', 15, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);
  doc.text(`a. Total Seluruh Hafalan: ${lap.tahfidz.totalSeluruhHafalan}`, 20, y); y += 6;
  doc.text(`b. Hafalan Terakhir: ${lap.tahfidz.hafalanTerakhir}`, 20, y); y += 9;

  // 3. Program Itqon
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('3. PROGRAM ITQON HAFALAN', 15, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);
  doc.text(`a. Total Murojaah 1 Bulan: ${lap.itqon.totalMurojaah1Bulan || '-'}`, 20, y); y += 6;
  doc.text(`b. Ujian Hafalan: ${lap.itqon.ujianHafalan || '-'}`, 20, y); y += 6;
  doc.text(`c. Tasmi': ${lap.itqon.tasmi || '-'}`, 20, y); y += 9;

  // 4. Motivasi / Saran
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(15, 118, 110);
  doc.text('4. MOTIVASI & SARAN MUSYRIF', 15, y);
  y += 6;
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(51, 65, 85);
  const splitSaran = doc.splitTextToSize(lap.motivasiSaranMusyrif, 175);
  doc.text(splitSaran, 20, y);
  y += splitSaran.length * 6 + 4;

  // Keuangan
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(180, 83, 9); // Amber color
  doc.text('INFORMASI KEUANGAN (DIISI oleh BENDAHARA)', 15, y);
  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(30, 41, 59);
  doc.text(`a. SPP: ${lap.keuangan.spp || '-'}`, 20, y);
  doc.text(`c. Buku: ${lap.keuangan.buku || '-'}`, 110, y); y += 6;
  doc.text(`b. UDT: ${lap.keuangan.udt || '-'}`, 20, y);
  doc.text(`d. Infaq Lainnya: ${lap.keuangan.infaqLainnya || '-'}`, 110, y); y += 12;

  // Footer / Signatures
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text('Musyrif / Musyrifah,', 30, y);
  doc.text('Bendahara MTQ,', 140, y);
  y += 18;
  doc.setFont('helvetica', 'bold');
  doc.text(`( ${lap.namaMusyrif} )`, 30, y);
  doc.text(`( ${lap.keuangan.bendaharaNama || 'Ibu Rahmawati'} )`, 140, y);

  // Save PDF
  const filename = `Laporan_${lap.namaSantri.replace(/[^a-zA-Z0-9]/g, '_')}_${lap.bulanTahun.replace(/\s+/g, '_')}.pdf`;
  doc.save(filename);
}

/**
 * Export array of Laporan Capaian Santri to Excel
 */
export function exportLaporanToExcel(laporanList: LaporanCapaianSantri[], halaqohs: Halaqoh[]) {
  const data = laporanList.map(lap => {
    const hal = halaqohs.find(h => h.id === lap.halaqohId)?.namaHalaqoh || lap.halaqohId;
    return {
      'Bulan': lap.bulanTahun,
      'Tanggal Data': lap.tanggalData,
      'Halaqoh': hal,
      'Musyrif/ah': lap.namaMusyrif,
      'Nama Santri': lap.namaSantri,
      'Jilid': lap.perbaikanBacaan.jilid,
      'Halaman Terakhir': lap.perbaikanBacaan.halamanCapaianTerakhir,
      'Standardisasi': lap.perbaikanBacaan.standardisasiBacaan,
      'Capaian Khotmah': lap.perbaikanBacaan.capaianKhotmah,
      'Total Hafalan': lap.tahfidz.totalSeluruhHafalan,
      'Hafalan Terakhir': lap.tahfidz.hafalanTerakhir,
      'Murojaah 1 Bulan': lap.itqon.totalMurojaah1Bulan,
      'Ujian Hafalan': lap.itqon.ujianHafalan,
      'Tasmi': lap.itqon.tasmi,
      'Motivasi Musyrif': lap.motivasiSaranMusyrif,
      'SPP': lap.keuangan.spp,
      'UDT': lap.keuangan.udt,
      'Buku': lap.keuangan.buku,
      'Infaq': lap.keuangan.infaqLainnya,
      'Status Report': lap.status
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Laporan Capaian');
  XLSX.writeFile(workbook, `Laporan_Capaian_Santri_MTQ_Darul_Abidin_${new Date().toISOString().slice(0, 10)}.xlsx`);
}

/**
 * Export Word Document (.doc format HTML representation)
 */
export function exportLaporanToWord(lap: LaporanCapaianSantri, halaqohName: string) {
  const content = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head><title>Laporan Capaian Santri</title>
    <style>
      body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
      h2 { color: #0f766e; text-align: center; }
      h3 { color: #0369a1; border-bottom: 1px solid #ccc; padding-bottom: 4px; }
      .meta { background-color: #f8fafc; padding: 12px; border: 1px solid #e2e8f0; margin-bottom: 15px; }
      .keuangan { background-color: #fef3c7; padding: 12px; border: 1px solid #fcd34d; margin-top: 15px; }
    </style>
    </head>
    <body>
      <h2>MTQ DARUL ABIDIN</h2>
      <p style="text-align:center; font-weight:bold;">LAPORAN CAPAIAN SANTRI - ${lap.bulanTahun}</p>
      
      <div class="meta">
        <p><strong>Data diambil dari tanggal:</strong> ${lap.tanggalData}</p>
        <p><strong>Halaqoh:</strong> ${halaqohName}</p>
        <p><strong>Nama Musyrif/ah:</strong> ${lap.namaMusyrif}</p>
        <p><strong>Nama Santri:</strong> ${lap.namaSantri}</p>
      </div>

      <h3>1. Program Perbaikan Bacaan</h3>
      <p>a. Jilid: ${lap.perbaikanBacaan.jilid}</p>
      <p>b. Halaman capaian terakhir: ${lap.perbaikanBacaan.halamanCapaianTerakhir}</p>
      <p>c. Standardisasi Bacaan: ${lap.perbaikanBacaan.standardisasiBacaan}</p>
      <p>d. Capaian Khotmah: ${lap.perbaikanBacaan.capaianKhotmah}</p>

      <h3>2. Tahfidz</h3>
      <p>a. Total Seluruh Hafalan: ${lap.tahfidz.totalSeluruhHafalan}</p>
      <p>b. Hafalan terakhir: ${lap.tahfidz.hafalanTerakhir}</p>

      <h3>3. Program Itqon Hafalan</h3>
      <p>a. Total Murojaah 1 Bulan: ${lap.itqon.totalMurojaah1Bulan || '-'}</p>
      <p>b. Ujian Hafalan: ${lap.itqon.ujianHafalan || '-'}</p>
      <p>c. Tasmi': ${lap.itqon.tasmi || '-'}</p>

      <h3>4. Motivasi / Saran dari Musyrif</h3>
      <p><em>"${lap.motivasiSaranMusyrif}"</em></p>

      <div class="keuangan">
        <p><strong>Informasi Keuangan diisi oleh Bendahara:</strong></p>
        <p>a. SPP: ${lap.keuangan.spp || '-'}</p>
        <p>b. UDT: ${lap.keuangan.udt || '-'}</p>
        <p>c. Buku: ${lap.keuangan.buku || '-'}</p>
        <p>d. Infaq Lainnya: ${lap.keuangan.infaqLainnya || '-'}</p>
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\ufeff', content], { type: 'application/msword' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Laporan_${lap.namaSantri.replace(/[^a-zA-Z0-9]/g, '_')}_${lap.bulanTahun.replace(/\s+/g, '_')}.doc`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * Exports Attendance Recap to Excel
 */
export function exportAbsensiToExcel(absensiList: AbsensiHarian[], halaqohs: Halaqoh[], santriList: Santri[]) {
  const rows: any[] = [];

  absensiList.forEach(abs => {
    const hal = halaqohs.find(h => h.id === abs.halaqohId)?.namaHalaqoh || abs.halaqohId;
    
    // Musyrif attendance row
    rows.push({
      'Tanggal': abs.tanggal,
      'Halaqoh': hal,
      'Musyrif': abs.musyrifAbsensi.namaMusyrif,
      'Tipe': 'Musyrif',
      'Nama': abs.musyrifAbsensi.namaMusyrif,
      'Status Kehadiran': abs.musyrifAbsensi.status,
      'Keterangan': abs.musyrifAbsensi.keterangan || '-'
    });

    // Santri attendance rows
    abs.santriAbsensi.forEach(sa => {
      const sObj = santriList.find(s => s.id === sa.santriId);
      rows.push({
        'Tanggal': abs.tanggal,
        'Halaqoh': hal,
        'Musyrif': abs.musyrifAbsensi.namaMusyrif,
        'Tipe': 'Santri',
        'Nama': sObj?.nama || sa.santriId,
        'Status Kehadiran': sa.status,
        'Keterangan': sa.keterangan || (sa.utangZiyadah ? 'Ada Utang Ziyadah' : '-')
      });
    });
  });

  const worksheet = XLSX.utils.json_to_sheet(rows);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Rekap Absensi');
  XLSX.writeFile(workbook, `Rekap_Absensi_MTQ_Darul_Abidin_${new Date().toISOString().slice(0, 10)}.xlsx`);
}
