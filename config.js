/**
 * Configuration file for eDaftar Surat SKRP GET
 */

require('dotenv').config();

const config = {
  // Google API Configuration
  google: {
    sheetsId: process.env.GOOGLE_SHEETS_ID || '15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw',
    driveFolderId: process.env.GOOGLE_DRIVE_FOLDER_ID || '11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT',
    serviceAccountEmail: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    privateKey: process.env.GOOGLE_PRIVATE_KEY ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n') : null,
    appsScriptUrl: process.env.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec'
  },

  // Server Configuration
  server: {
    port: process.env.PORT || 3000,
    environment: process.env.NODE_ENV || 'development'
  },

  // Application Configuration
  app: {
    title: 'eDaftar Surat SKRP GET',
    userRoles: ['GB', 'GPKP', 'GPKHEM', 'GPKKO', 'PT', 'PO'],
    statusOptions: ['Pending', 'Dalam Proses', 'Selesai', 'Ditolak'],
    fileUpload: {
      maxSize: 10 * 1024 * 1024, // 10MB
      allowedTypes: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']
    }
  },

  // Database/Sheets Configuration
  sheets: {
    suratMasukSheet: 'SuratMasuk',
    suratKeluarSheet: 'SuratKeluar',
    columns: [
      'No. Rujukan',
      'Tarikh Terima', 
      'Pengirim',
      'Subjek',
      'Status',
      'Tindakan Siapa',
      'Muat Naik Surat'
    ]
  }
};

// Validation
function validateConfig() {
  const errors = [];

  if (!config.google.serviceAccountEmail) {
    errors.push('GOOGLE_SERVICE_ACCOUNT_EMAIL is required');
  }

  if (!config.google.privateKey) {
    errors.push('GOOGLE_PRIVATE_KEY is required');
  }

  if (!config.google.sheetsId) {
    errors.push('GOOGLE_SHEETS_ID is required');
  }

  if (!config.google.driveFolderId) {
    errors.push('GOOGLE_DRIVE_FOLDER_ID is required');
  }

  if (errors.length > 0) {
    console.error('Configuration errors:');
    errors.forEach(error => console.error(`- ${error}`));
    return false;
  }

  return true;
}

// Export configuration
module.exports = {
  config,
  validateConfig
};
