# 🔧 Troubleshooting Guide - eDaftar Surat SKRP GET

## 🚨 Masalah Umum dan Penyelesaian

### 1. Ralat "Tambah Surat"

#### Gejala:
- Modal tidak terbuka
- Form tidak berfungsi
- Error dalam console
- Data tidak tersimpan

#### Penyelesaian:

**A. Periksa Console Browser:**
1. Buka Developer Tools (F12)
2. Pergi ke tab Console
3. Lihat error messages
4. Gunakan Debug Panel (akan muncul di sudut kanan atas)

**B. Periksa Element HTML:**
```javascript
// Dalam console browser, jalankan:
FormDebug.validateForm('suratForm');
ModalDebug.checkModal('suratModal');
DOMDebug.checkElements(['#suratForm', '#suratModal', '#toast']);
```

**C. Periksa Network Requests:**
1. Buka Developer Tools
2. Pergi ke tab Network
3. Cuba tambah surat
4. Lihat request yang dihantar

**D. Periksa Environment Variables:**
```bash
# Pastikan fail .env ada dan betul
cat .env
```

### 2. Ralat Google API

#### Gejala:
- "Failed to fetch data"
- "Google API authentication failed"
- Error 401 atau 403

#### Penyelesaian:

**A. Periksa Service Account:**
1. Pastikan service account email betul
2. Pastikan private key format betul
3. Pastikan APIs diaktifkan

**B. Periksa Permissions:**
1. Pastikan spreadsheet dikongsi dengan service account
2. Pastikan folder Drive dikongsi dengan service account
3. Pastikan service account ada role "Editor"

**C. Test Connection:**
```bash
npm run test-apps-script
```

### 3. Ralat File Upload

#### Gejala:
- File tidak dimuat naik
- Error "File too large"
- File tidak muncul dalam Drive

#### Penyelesaian:

**A. Periksa File Size:**
- Maksimum: 10MB
- Format yang dibenarkan: PDF, DOC, DOCX, JPG, PNG, GIF

**B. Periksa File Type:**
```javascript
// Dalam console browser
const fileInput = document.getElementById('file');
console.log('File type:', fileInput.files[0]?.type);
console.log('File size:', fileInput.files[0]?.size);
```

### 4. Ralat Modal

#### Gejala:
- Modal tidak terbuka
- Modal tidak tutup
- Form dalam modal tidak berfungsi

#### Penyelesaian:

**A. Periksa Bootstrap:**
```javascript
// Dalam console browser
console.log('Bootstrap version:', typeof bootstrap);
console.log('Modal element:', document.getElementById('suratModal'));
```

**B. Force Close Modal:**
```javascript
// Dalam console browser
const modal = bootstrap.Modal.getInstance(document.getElementById('suratModal'));
if (modal) modal.hide();
```

### 5. Ralat Database/Sheets

#### Gejala:
- Data tidak disimpan
- Data tidak dimuat
- Error "Sheet not found"

#### Penyelesaian:

**A. Periksa Sheet Structure:**
1. Buka Google Sheets
2. Pastikan ada sheets "SuratMasuk" dan "SuratKeluar"
3. Pastikan headers betul:
   - No. Rujukan
   - Tarikh Terima
   - Pengirim
   - Subjek
   - Status
   - Tindakan Siapa
   - Muat Naik Surat

**B. Periksa Sheet ID:**
```javascript
// Dalam console browser
console.log('Sheet ID:', '15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw');
```

## 🛠️ Debug Tools

### 1. Debug Panel
Debug panel akan muncul di sudut kanan atas halaman. Gunakan butang untuk:
- **Log State**: Lihat state aplikasi semasa
- **Validate Form**: Periksa form validation
- **Check Modal**: Periksa modal status
- **Check Elements**: Periksa element HTML

### 2. Console Commands
```javascript
// Log current state
StateDebug.logCurrentState();

// Validate form
FormDebug.validateForm('suratForm');

// Check modal
ModalDebug.checkModal('suratModal');

// Check elements
DOMDebug.checkElements(['#suratForm', '#suratModal', '#toast']);

// Log form data
FormDebug.logFormData('suratForm');
```

### 3. Network Debug
```javascript
// Log API requests
APIDebug.logRequest('POST', '/api/surat-masuk', formData);

// Log API responses
APIDebug.logResponse(response, data);

// Log API errors
APIDebug.logError(error, 'saveSurat');
```

## 🔍 Langkah Debug Sistematik

### Langkah 1: Periksa Console
1. Buka Developer Tools (F12)
2. Lihat tab Console
3. Cari error messages (merah)
4. Cari warning messages (kuning)

### Langkah 2: Periksa Network
1. Buka tab Network
2. Cuba lakukan tindakan yang bermasalah
3. Lihat request yang dihantar
4. Periksa response status

### Langkah 3: Periksa Elements
1. Buka tab Elements
2. Cari element yang bermasalah
3. Periksa HTML structure
4. Periksa CSS styles

### Langkah 4: Periksa Application
1. Buka tab Application
2. Periksa Local Storage
3. Periksa Session Storage
4. Periksa Cookies

## 📋 Checklist Troubleshooting

### Untuk Ralat "Tambah Surat":
- [ ] Console tidak ada error
- [ ] Form validation lulus
- [ ] Modal terbuka dengan betul
- [ ] Network request berjaya
- [ ] Server response OK
- [ ] Data tersimpan dalam Sheets

### Untuk Ralat Google API:
- [ ] Service account credentials betul
- [ ] APIs diaktifkan
- [ ] Permissions betul
- [ ] Sheet ID betul
- [ ] Network connection OK

### Untuk Ralat File Upload:
- [ ] File size < 10MB
- [ ] File type dibenarkan
- [ ] Drive folder accessible
- [ ] Upload progress complete

## 🆘 Dapatkan Bantuan

### 1. Log Files
Kumpulkan log files:
- Browser console logs
- Server logs
- Network requests
- Error screenshots

### 2. Environment Info
Sediakan maklumat:
- Browser version
- OS version
- Node.js version
- Package versions

### 3. Steps to Reproduce
Tulis langkah-langkah untuk reproduce masalah:
1. Buka halaman...
2. Klik butang...
3. Isi form...
4. Error berlaku...

### 4. Contact Support
Hubungi support dengan:
- Error description
- Log files
- Environment info
- Steps to reproduce

## 🔧 Maintenance

### Regular Checks:
1. **Weekly**: Periksa Google API quotas
2. **Monthly**: Update dependencies
3. **Quarterly**: Backup data
4. **Annually**: Security audit

### Monitoring:
1. **Error Rates**: Monitor application errors
2. **Performance**: Monitor response times
3. **Storage**: Monitor Google Drive usage
4. **Access**: Monitor user access logs

---

**Nota**: Jika masalah berterusan, sila hubungi support team dengan maklumat lengkap seperti yang disenaraikan di atas.
