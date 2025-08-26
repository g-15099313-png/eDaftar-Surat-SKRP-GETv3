# eDaftar Surat SKRP GET

Aplikasi pengurusan surat masuk dan keluar untuk SKRP GET yang diintegrasikan dengan Google Sheets dan Google Drive menggunakan Google Apps Script.

## 🚀 Ciri-ciri

- **Pengurusan Surat Masuk & Keluar**: Tambah, edit, dan padam rekod surat
- **Integrasi Google Sheets**: Data disimpan dalam Google Sheets secara automatik
- **Integrasi Google Drive**: Fail surat disimpan dalam Google Drive
- **Antara Muka Moden**: UI yang responsif dan mudah digunakan
- **Peranan Pengguna**: Sokongan untuk peranan GB, GPKP, GPKHEM, GPKKO, PT, PO
- **Muat Naik Fail**: Sokongan untuk fail PDF, DOC, DOCX, dan imej
- **Status Tracking**: Sistem status untuk mengesan kemajuan surat

## 📋 Keperluan Sistem

- Node.js (versi 14 atau lebih tinggi)
- Google Cloud Platform account
- Google Sheets dengan ID: `15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw`
- Google Drive folder dengan ID: `11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT`

## 🛠️ Pemasangan

### 1. Clone Repository
```bash
git clone <repository-url>
cd SURATKELUARMASUK
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Google Cloud Platform

#### 3.1 Buat Project Baru
1. Buka [Google Cloud Console](https://console.cloud.google.com/)
2. Buat project baru atau pilih project sedia ada
3. Aktifkan Google Sheets API dan Google Drive API

#### 3.2 Buat Service Account
1. Pergi ke "IAM & Admin" > "Service Accounts"
2. Klik "Create Service Account"
3. Beri nama dan description
4. Klik "Create and Continue"
5. Beri peranan "Editor" untuk Google Sheets dan Drive
6. Klik "Done"

#### 3.3 Download Service Account Key
1. Klik pada service account yang baru dibuat
2. Pergi ke tab "Keys"
3. Klik "Add Key" > "Create new key"
4. Pilih "JSON" format
5. Download fail JSON

### 4. Setup Environment Variables

Salin fail `env.example` kepada `.env` dan isi maklumat yang diperlukan:

```bash
cp env.example .env
```

Edit fail `.env`:
```env
# Google API Configuration
GOOGLE_SHEETS_ID=15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw
GOOGLE_DRIVE_FOLDER_ID=11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT

# Google Service Account (dari fail JSON yang di-download)
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour Private Key Here\n-----END PRIVATE KEY-----\n"

# Server Configuration
PORT=3000
NODE_ENV=development

# Apps Script Web App URL (akan diisi selepas deploy)
APPS_SCRIPT_URL=https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec
```

### 5. Setup Google Apps Script

#### 5.1 Buat Apps Script Project
1. Buka [Google Apps Script](https://script.google.com/)
2. Klik "New project"
3. Beri nama project (cth: "eDaftar Surat SKRP GET")

#### 5.2 Copy Code
1. Salin kandungan dari `apps-script/Code.gs` ke dalam editor Apps Script
2. Simpan project

#### 5.3 Deploy sebagai Web App
1. Klik "Deploy" > "New deployment"
2. Pilih "Web app"
3. Set "Execute as" kepada "Me"
4. Set "Who has access" kepada "Anyone"
5. Klik "Deploy"
6. Copy URL yang dijana dan masukkan ke dalam `.env`

**Nota**: Web app URL telah disediakan: `https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec`

### 6. Setup Google Sheets

#### 6.1 Buat Sheets dengan ID yang Ditetapkan
1. Buka [Google Sheets](https://sheets.google.com/)
2. Buat spreadsheet baru
3. Copy ID dari URL (selepas `/d/` dan sebelum `/edit`)
4. Pastikan ID adalah: `15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw`

#### 6.2 Buat Sheets yang Diperlukan
1. Rename sheet pertama kepada "SuratMasuk"
2. Tambah sheet baru dan rename kepada "SuratKeluar"
3. Setup headers untuk kedua-dua sheets:
   - No. Rujukan
   - Tarikh Terima
   - Pengirim
   - Subjek
   - Status
   - Tindakan Siapa
   - Muat Naik Surat

#### 6.3 Kongsi Access
1. Klik "Share" button
2. Tambah service account email sebagai "Editor"
3. Pastikan folder Google Drive juga dikongsi dengan service account

### 7. Jalankan Aplikasi

```bash
# Development mode
npm run dev

# Production mode
npm start
```

Aplikasi akan berjalan di `http://localhost:3000`

## 📖 Penggunaan

### 1. Pilih Peranan Pengguna
- Pilih peranan dari dropdown (GB, GPKP, GPKHEM, GPKKO, PT, PO)
- Peranan ini akan dipaparkan di navbar

### 2. Tambah Surat Baru
1. Klik tab "Surat Masuk" atau "Surat Keluar"
2. Klik butang "Tambah Surat Masuk/Keluar"
3. Isi semua maklumat yang diperlukan:
   - No. Rujukan
   - Tarikh Terima
   - Pengirim
   - Subjek
   - Status
   - Tindakan Siapa
   - Muat Naik Surat (optional)
4. Klik "Simpan"

### 3. Edit Surat
1. Klik butang edit (ikon pensil) pada baris yang ingin diedit
2. Ubah maklumat yang diperlukan
3. Klik "Simpan"

### 4. Padam Surat
1. Klik butang padam (ikon tong sampah) pada baris yang ingin dipadam
2. Sahkan pemadaman dalam modal yang muncul
3. Klik "Padam"

### 5. Lihat Fail
- Klik link "Lihat Fail" untuk membuka fail yang dimuat naik dalam tab baru

## 🔧 API Endpoints

### Surat Masuk
- `GET /api/surat-masuk` - Dapatkan semua surat masuk
- `POST /api/surat-masuk` - Tambah surat masuk baru
- `PUT /api/surat-masuk/:id` - Edit surat masuk
- `DELETE /api/surat-masuk/:id` - Padam surat masuk

### Surat Keluar
- `GET /api/surat-keluar` - Dapatkan semua surat keluar
- `POST /api/surat-keluar` - Tambah surat keluar baru
- `PUT /api/surat-keluar/:id` - Edit surat keluar
- `DELETE /api/surat-keluar/:id` - Padam surat keluar

## 📁 Struktur Projek

```
SURATKELUARMASUK/
├── server.js              # Main server file
├── package.json           # Node.js dependencies
├── env.example           # Environment variables template
├── README.md             # Documentation
├── views/
│   └── index.ejs         # Main HTML template
├── public/
│   └── js/
│       └── app.js        # Frontend JavaScript
└── apps-script/
    └── Code.gs           # Google Apps Script code
```

## 🔒 Keselamatan

- Semua fail disimpan dalam Google Drive dengan permission yang sesuai
- Service account hanya mempunyai akses yang diperlukan
- Input validation pada frontend dan backend
- File upload validation untuk format dan saiz

## 🐛 Troubleshooting

### Error: "Failed to fetch data"
- Pastikan Google Sheets ID betul
- Pastikan service account mempunyai akses ke spreadsheet
- Periksa network connection
- Aplikasi akan cuba menggunakan Apps Script sebagai fallback

### Error: "Failed to upload file"
- Pastikan Google Drive folder ID betul
- Pastikan service account mempunyai akses ke folder
- Periksa saiz fail (maksimum 10MB)

### Error: "Google API authentication failed"
- Pastikan service account credentials betul dalam `.env`
- Pastikan private key format betul (dengan `\n`)
- Pastikan Google APIs diaktifkan dalam Google Cloud Console

### Error: "Apps Script setStatusCode is not a function"
- Error ini telah diperbaiki dalam kod Apps Script
- Pastikan menggunakan versi terbaru `apps-script/Code.gs`
- Web app URL yang disediakan sudah menggunakan kod yang diperbaiki

### Test Apps Script Connection
```bash
npm run test-apps-script
```

## 📞 Sokongan

Untuk bantuan teknikal atau soalan, sila hubungi:
- Email: [your-email@domain.com]
- Phone: [your-phone-number]

## 📄 Lesen

Projek ini dilesenkan di bawah MIT License. Lihat fail `LICENSE` untuk maklumat lanjut.

## 🤝 Sumbangan

Sumbangan dialu-alukan! Sila:
1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push ke branch
5. Buat Pull Request

---

**Dibangunkan untuk SKRP GET** 🏫

