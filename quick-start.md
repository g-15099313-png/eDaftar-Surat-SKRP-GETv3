# 🚀 Quick Start Guide - eDaftar Surat SKRP GET

## ⚡ Setup Pantas (5 Minit)

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup Environment
```bash
npm run setup
```

### 3. Update .env File
Edit fail `.env` dan isi maklumat yang diperlukan:

```env
# Google API Configuration
GOOGLE_SHEETS_ID=15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw
GOOGLE_DRIVE_FOLDER_ID=11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT

# Google Service Account (dari Google Cloud Console)
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour Private Key Here\n-----END PRIVATE KEY-----\n"

# Server Configuration
PORT=3000
NODE_ENV=development

# Apps Script Web App URL (sudah disediakan)
APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec
```

### 4. Test Apps Script Connection
```bash
npm run test-apps-script
```

### 5. Jalankan Aplikasi
```bash
npm start
```

Aplikasi akan berjalan di `http://localhost:3000`

## 🔧 Setup Google Cloud Platform (Sekali Sahaja)

### 1. Buat Project Baru
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Klik "Select a project" > "New Project"
3. Beri nama project (cth: "eDaftar Surat SKRP GET")
4. Klik "Create"

### 2. Aktifkan APIs
1. Pergi ke "APIs & Services" > "Library"
2. Cari dan aktifkan:
   - Google Sheets API
   - Google Drive API

### 3. Buat Service Account
1. Pergi ke "IAM & Admin" > "Service Accounts"
2. Klik "Create Service Account"
3. Beri nama: "edaftar-surat-skrp"
4. Klik "Create and Continue"
5. Beri peranan "Editor"
6. Klik "Done"

### 4. Download Service Account Key
1. Klik pada service account yang baru dibuat
2. Pergi ke tab "Keys"
3. Klik "Add Key" > "Create new key"
4. Pilih "JSON"
5. Download fail JSON
6. Copy `client_email` dan `private_key` ke `.env`

## 📊 Setup Google Sheets

### 1. Buat Spreadsheet Baru
1. Buka [Google Sheets](https://sheets.google.com/)
2. Buat spreadsheet baru
3. Copy ID dari URL (selepas `/d/` dan sebelum `/edit`)
4. Pastikan ID adalah: `15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw`

### 2. Buat Sheets
1. Rename sheet pertama kepada "SuratMasuk"
2. Tambah sheet baru dan rename kepada "SuratKeluar"

### 3. Setup Headers
Untuk kedua-dua sheets, tambah headers dalam baris pertama:
```
A1: No. Rujukan
B1: Tarikh Terima
C1: Pengirim
D1: Subjek
E1: Status
F1: Tindakan Siapa
G1: Muat Naik Surat
```

### 4. Kongsi Access
1. Klik "Share" button
2. Tambah service account email sebagai "Editor"
3. Klik "Send"

## 📁 Setup Google Drive

### 1. Buat Folder Baru
1. Buka [Google Drive](https://drive.google.com/)
2. Buat folder baru
3. Copy ID dari URL (selepas `/folders/` dan sebelum `?`)
4. Pastikan ID adalah: `11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT`

### 2. Kongsi Folder
1. Klik kanan pada folder
2. Pilih "Share"
3. Tambah service account email sebagai "Editor"
4. Klik "Send"

## ✅ Verification Checklist

- [ ] Dependencies installed (`npm install`)
- [ ] Environment file created (`.env`)
- [ ] Google Cloud project created
- [ ] APIs enabled (Sheets & Drive)
- [ ] Service account created
- [ ] Service account key downloaded
- [ ] Credentials added to `.env`
- [ ] Google Sheets created with correct ID
- [ ] Sheets shared with service account
- [ ] Google Drive folder created with correct ID
- [ ] Folder shared with service account
- [ ] Apps Script test passed (`npm run test-apps-script`)
- [ ] Application starts successfully (`npm start`)

## 🎯 Next Steps

1. **Access the application** at `http://localhost:3000`
2. **Select user role** from the dropdown
3. **Add test data** to verify everything works
4. **Upload test files** to verify Drive integration
5. **Check Google Sheets** to see data being saved

## 🆘 Need Help?

Jika menghadapi masalah:

1. **Check logs** in terminal for error messages
2. **Run test script** to verify Apps Script connection
3. **Verify credentials** in `.env` file
4. **Check sharing permissions** on Sheets and Drive
5. **Refer to full README.md** for detailed troubleshooting

---

**Selamat menggunakan eDaftar Surat SKRP GET!** 🎉
