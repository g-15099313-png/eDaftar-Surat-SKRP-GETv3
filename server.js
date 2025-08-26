const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const { google } = require('googleapis');
const moment = require('moment');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Set EJS as templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image, PDF, and document files are allowed!'));
    }
  }
});

// Google API Configuration
const auth = new google.auth.GoogleAuth({
  credentials: {
    client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
  },
  scopes: [
    'https://www.googleapis.com/auth/spreadsheets',
    'https://www.googleapis.com/auth/drive'
  ],
});

const sheets = google.sheets({ version: 'v4', auth });
const drive = google.drive({ version: 'v3', auth });

// Apps Script URL for fallback operations
const APPS_SCRIPT_URL = process.env.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec';

// Routes
app.get('/', (req, res) => {
  res.render('index', { 
    title: 'eDaftar Surat SKRP GET',
    userRoles: ['GB', 'GPKP', 'GPKHEM', 'GPKKO', 'PT', 'PO']
  });
});

// Get Surat Masuk
app.get('/api/surat-masuk', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'SuratMasuk!A2:G',
    });

    const rows = response.data.values || [];
    const suratMasuk = rows.map((row, index) => ({
      id: index + 1,
      noRujukan: row[0] || '',
      tarikhTerima: row[1] || '',
      pengirim: row[2] || '',
      subjek: row[3] || '',
      status: row[4] || '',
      tindakanSiapa: row[5] || '',
      muatNaikSurat: row[6] || ''
    }));

    res.json(suratMasuk);
  } catch (error) {
    console.error('Error fetching Surat Masuk via Google API:', error);
    
    // Fallback to Apps Script
    try {
      const appsScriptResponse = await fetch(`${APPS_SCRIPT_URL}?action=getSuratMasuk`);
      if (appsScriptResponse.ok) {
        const data = await appsScriptResponse.json();
        res.json(data.data || []);
      } else {
        throw new Error('Apps Script fallback failed');
      }
    } catch (fallbackError) {
      console.error('Apps Script fallback error:', fallbackError);
      res.status(500).json({ error: 'Failed to fetch Surat Masuk' });
    }
  }
});

// Get Surat Keluar
app.get('/api/surat-keluar', async (req, res) => {
  try {
    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'SuratKeluar!A2:G',
    });

    const rows = response.data.values || [];
    const suratKeluar = rows.map((row, index) => ({
      id: index + 1,
      noRujukan: row[0] || '',
      tarikhTerima: row[1] || '',
      pengirim: row[2] || '',
      subjek: row[3] || '',
      status: row[4] || '',
      tindakanSiapa: row[5] || '',
      muatNaikSurat: row[6] || ''
    }));

    res.json(suratKeluar);
  } catch (error) {
    console.error('Error fetching Surat Keluar via Google API:', error);
    
    // Fallback to Apps Script
    try {
      const appsScriptResponse = await fetch(`${APPS_SCRIPT_URL}?action=getSuratKeluar`);
      if (appsScriptResponse.ok) {
        const data = await appsScriptResponse.json();
        res.json(data.data || []);
      } else {
        throw new Error('Apps Script fallback failed');
      }
    } catch (fallbackError) {
      console.error('Apps Script fallback error:', fallbackError);
      res.status(500).json({ error: 'Failed to fetch Surat Keluar' });
    }
  }
});

// Add new Surat Masuk
app.post('/api/surat-masuk', upload.single('file'), async (req, res) => {
  try {
    const { noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa } = req.body;
    
    let fileUrl = '';
    if (req.file) {
      // Upload file to Google Drive
      const fileMetadata = {
        name: `${noRujukan}_${Date.now()}_${req.file.originalname}`,
        parents: [process.env.GOOGLE_DRIVE_FOLDER_ID]
      };

      const media = {
        mimeType: req.file.mimetype,
        body: require('stream').Readable.from(req.file.buffer)
      };

      const file = await drive.files.create({
        resource: fileMetadata,
        media: media,
        fields: 'id, webViewLink'
      });

      fileUrl = file.data.webViewLink;
    }

    // Add to Google Sheets
    const values = [[
      noRujukan,
      tarikhTerima,
      pengirim,
      subjek,
      status,
      tindakanSiapa,
      fileUrl
    ]];

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'SuratMasuk!A:G',
      valueInputOption: 'USER_ENTERED',
      resource: { values }
    });

    res.json({ success: true, message: 'Surat Masuk added successfully' });
  } catch (error) {
    console.error('Error adding Surat Masuk:', error);
    res.status(500).json({ error: 'Failed to add Surat Masuk' });
  }
});

// Add new Surat Keluar
app.post('/api/surat-keluar', upload.single('file'), async (req, res) => {
  try {
    const { noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa } = req.body;
    
    let fileUrl = '';
    if (req.file) {
      // Upload file to Google Drive
      const fileMetadata = {
        name: `${noRujukan}_${Date.now()}_${req.file.originalname}`,
        parents: [process.env.GOOGLE_DRIVE_FOLDER_ID]
      };

      const media = {
        mimeType: req.file.mimetype,
        body: require('stream').Readable.from(req.file.buffer)
      };

      const file = await drive.files.create({
        resource: fileMetadata,
        media: media,
        fields: 'id, webViewLink'
      });

      fileUrl = file.data.webViewLink;
    }

    // Add to Google Sheets
    const values = [[
      noRujukan,
      tarikhTerima,
      pengirim,
      subjek,
      status,
      tindakanSiapa,
      fileUrl
    ]];

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: 'SuratKeluar!A:G',
      valueInputOption: 'USER_ENTERED',
      resource: { values }
    });

    res.json({ success: true, message: 'Surat Keluar added successfully' });
  } catch (error) {
    console.error('Error adding Surat Keluar:', error);
    res.status(500).json({ error: 'Failed to add Surat Keluar' });
  }
});

// Update Surat Masuk
app.put('/api/surat-masuk/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa } = req.body;
    
    const range = `SuratMasuk!A${parseInt(id) + 1}:F${parseInt(id) + 1}`;
    const values = [[noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa]];

    await sheets.spreadsheets.values.update({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: range,
      valueInputOption: 'USER_ENTERED',
      resource: { values }
    });

    res.json({ success: true, message: 'Surat Masuk updated successfully' });
  } catch (error) {
    console.error('Error updating Surat Masuk:', error);
    res.status(500).json({ error: 'Failed to update Surat Masuk' });
  }
});

// Update Surat Keluar
app.put('/api/surat-keluar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa } = req.body;
    
    const range = `SuratKeluar!A${parseInt(id) + 1}:F${parseInt(id) + 1}`;
    const values = [[noRujukan, tarikhTerima, pengirim, subjek, status, tindakanSiapa]];

    await sheets.spreadsheets.values.update({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: range,
      valueInputOption: 'USER_ENTERED',
      resource: { values }
    });

    res.json({ success: true, message: 'Surat Keluar updated successfully' });
  } catch (error) {
    console.error('Error updating Surat Keluar:', error);
    res.status(500).json({ error: 'Failed to update Surat Keluar' });
  }
});

// Delete Surat Masuk
app.delete('/api/surat-masuk/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await sheets.spreadsheets.values.clear({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `SuratMasuk!A${parseInt(id) + 1}:G${parseInt(id) + 1}`
    });

    res.json({ success: true, message: 'Surat Masuk deleted successfully' });
  } catch (error) {
    console.error('Error deleting Surat Masuk:', error);
    res.status(500).json({ error: 'Failed to delete Surat Masuk' });
  }
});

// Delete Surat Keluar
app.delete('/api/surat-keluar/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    await sheets.spreadsheets.values.clear({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `SuratKeluar!A${parseInt(id) + 1}:G${parseInt(id) + 1}`
    });

    res.json({ success: true, message: 'Surat Keluar deleted successfully' });
  } catch (error) {
    console.error('Error deleting Surat Keluar:', error);
    res.status(500).json({ error: 'Failed to delete Surat Keluar' });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Visit http://localhost:${PORT} to access the application`);
});

