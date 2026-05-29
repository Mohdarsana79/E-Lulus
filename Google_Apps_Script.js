// ==========================================
// SCRIPT GOOGLE APPS SCRIPT UNTUK API E-LULUS (VERSI 4 - ALL GET + TANGGAL LULUS)
// ==========================================
//
// CARA PENGGUNAAN:
// 1. Paste kode ini di Google Apps Script (Ekstensi > Apps Script).
// 2. Pastikan Google Sheets memiliki kolom: nisn | nama | kelas | rataRata | status | tanggalLulus
// 3. Deploy ulang sebagai "Versi Baru" (New Version).

const ADMIN_PASSWORD = "60726693@Admin";

function doGet(e) {
  var output = { success: false, message: '', data: null };
  
  try {
    var action = e.parameter.action;
    var nisnQuery = e.parameter.nisn;
    var password = e.parameter.password;
    
    // Parse JSON data if provided
    var student = null;
    if (e.parameter.data) {
      student = JSON.parse(e.parameter.data);
    }
    
    if (action === 'login') {
      if (password === ADMIN_PASSWORD) {
        output.success = true;
        output.message = 'Login berhasil.';
      } else {
        output.message = 'Password salah.';
      }
      return ContentService.createTextOutput(JSON.stringify(output)).setMimeType(ContentService.MimeType.JSON);
    }
    
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = sheet.getDataRange().getValues();
    var headersRow = data[0];
    var colMap = getColumnMap(headersRow);
    
    if (action === 'getAll') {
      if (password !== ADMIN_PASSWORD) throw new Error('Akses ditolak.');
      
      var students = [];
      for (var r = 1; r < data.length; r++) {
        var row = data[r];
        if (row[colMap.nisn] !== "") {
          students.push({
            nisn: row[colMap.nisn].toString(),
            nama: row[colMap.nama] ? row[colMap.nama].toString() : '',
            kelas: row[colMap.kelas] ? row[colMap.kelas].toString() : '',
            rataRata: row[colMap.rataRata] ? row[colMap.rataRata].toString() : '',
            status: row[colMap.status] ? row[colMap.status].toString() : '',
            tanggalLulus: (colMap.tanggalLulus !== undefined && row[colMap.tanggalLulus]) ? row[colMap.tanggalLulus].toString() : ''
          });
        }
      }
      output.success = true;
      output.data = students;
    } 
    else if (action === 'create') {
      if (password !== ADMIN_PASSWORD) throw new Error('Akses ditolak.');
      var exists = false;
      for (var i = 1; i < data.length; i++) {
        if (data[i][colMap.nisn].toString() === student.nisn.toString()) {
          exists = true; break;
        }
      }
      
      if (exists) {
        output.message = 'Gagal: NISN sudah terdaftar.';
      } else {
        var newRow = [];
        // Tambahkan tanda petik tunggal agar Google Sheets membacanya sebagai teks mutlak (Plain Text)
        newRow[colMap.nisn] = "'" + student.nisn;
        newRow[colMap.nama] = student.nama;
        newRow[colMap.kelas] = student.kelas;
        newRow[colMap.rataRata] = student.rataRata;
        newRow[colMap.status] = student.status;
        if(colMap.tanggalLulus !== undefined) {
          newRow[colMap.tanggalLulus] = student.tanggalLulus || '';
        }
        sheet.appendRow(newRow);
        output.success = true;
        output.message = 'Data siswa berhasil ditambahkan.';
      }
    }
    else if (action === 'update') {
      if (password !== ADMIN_PASSWORD) throw new Error('Akses ditolak.');
      var rowIndex = -1;
      var targetNisn = student.originalNisn || student.nisn;
      
      for (var i = 1; i < data.length; i++) {
        if (data[i][colMap.nisn].toString() === targetNisn.toString()) {
          rowIndex = i + 1; break;
        }
      }
      
      if (rowIndex !== -1) {
        // Tambahkan tanda petik tunggal agar Google Sheets membacanya sebagai teks mutlak (Plain Text)
        sheet.getRange(rowIndex, colMap.nisn + 1).setValue("'" + student.nisn);
        sheet.getRange(rowIndex, colMap.nama + 1).setValue(student.nama);
        sheet.getRange(rowIndex, colMap.kelas + 1).setValue(student.kelas);
        sheet.getRange(rowIndex, colMap.rataRata + 1).setValue(student.rataRata);
        sheet.getRange(rowIndex, colMap.status + 1).setValue(student.status);
        if(colMap.tanggalLulus !== undefined) {
          sheet.getRange(rowIndex, colMap.tanggalLulus + 1).setValue(student.tanggalLulus || '');
        }
        output.success = true;
        output.message = 'Data siswa berhasil diperbarui.';
      } else {
        output.message = 'Gagal: Data tidak ditemukan.';
      }
    }
    else if (action === 'delete') {
      if (password !== ADMIN_PASSWORD) throw new Error('Akses ditolak.');
      var rowIndex = -1;
      for (var i = 1; i < data.length; i++) {
        if (data[i][colMap.nisn].toString() === student.nisn.toString()) {
          rowIndex = i + 1; break;
        }
      }
      if (rowIndex !== -1) {
        sheet.deleteRow(rowIndex);
        output.success = true;
        output.message = 'Data siswa dihapus.';
      } else {
        output.message = 'Gagal: Data tidak ditemukan.';
      }
    }
    else {
      // Default / action = search
      if (!nisnQuery) throw new Error('Parameter NISN wajib diisi.');
      
      var studentFound = false;
      for (var r = 1; r < data.length; r++) {
        var row = data[r];
        if (row[colMap.nisn].toString().trim() === nisnQuery.toString().trim()) {
          studentFound = true;
          output.success = true;
          output.data = {
            nisn: row[colMap.nisn].toString(),
            nama: row[colMap.nama] ? row[colMap.nama].toString() : '-',
            kelas: row[colMap.kelas] ? row[colMap.kelas].toString() : '-',
            rataRata: row[colMap.rataRata] ? row[colMap.rataRata].toString() : '-',
            status: row[colMap.status] ? row[colMap.status].toString() : 'Ditunda',
            tanggalLulus: (colMap.tanggalLulus !== undefined && row[colMap.tanggalLulus]) ? row[colMap.tanggalLulus].toString() : ''
          };
          break;
        }
      }
      if (!studentFound) {
        output.message = 'Maaf, data siswa tidak ditemukan.';
      }
    }
  } catch (error) {
    output.message = 'Error: ' + error.message;
  }
  
  return ContentService.createTextOutput(JSON.stringify(output)).setMimeType(ContentService.MimeType.JSON);
}

function getColumnMap(headersRow) {
  var map = { nisn: 0, nama: 1, kelas: 2, rataRata: 3, status: 4 };
  for (var i = 0; i < headersRow.length; i++) {
    var h = headersRow[i].toString().toLowerCase().trim();
    if (h === 'nisn') map.nisn = i;
    if (h === 'nama') map.nama = i;
    if (h === 'kelas') map.kelas = i;
    if (h === 'ratarata' || h === 'rata-rata' || h === 'rata rata') map.rataRata = i;
    if (h === 'status') map.status = i;
    if (h === 'tanggallulus' || h === 'tanggal lulus') map.tanggalLulus = i;
  }
  return map;
}
