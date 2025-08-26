/**
 * Google Apps Script for eDaftar Surat SKRP GET
 * This script provides web app functionality for managing Surat Masuk and Surat Keluar
 */

// Configuration
const SPREADSHEET_ID = '15gxru6HQO8kfonV8ER26hVZVQ2BLuGG6QdojBI3NWcw';
const DRIVE_FOLDER_ID = '11cxBk6wIGJQJOVSzyobZ5halZnYRTNUT';
const SURAT_MASUK_SHEET = 'SuratMasuk';
const SURAT_KELUAR_SHEET = 'SuratKeluar';

/**
 * Web app entry point - handles all HTTP requests
 */
function doGet(e) {
  try {
    const action = e.parameter.action || 'index';
    
    switch (action) {
      case 'getSuratMasuk':
        return handleGetSuratMasuk();
      case 'getSuratKeluar':
        return handleGetSuratKeluar();
      case 'addSuratMasuk':
        return handleAddSuratMasuk(e);
      case 'addSuratKeluar':
        return handleAddSuratKeluar(e);
      case 'updateSuratMasuk':
        return handleUpdateSuratMasuk(e);
      case 'updateSuratKeluar':
        return handleUpdateSuratKeluar(e);
      case 'deleteSuratMasuk':
        return handleDeleteSuratMasuk(e);
      case 'deleteSuratKeluar':
        return handleDeleteSuratKeluar(e);
      default:
        return createResponse('error', 'Invalid action', 400);
    }
  } catch (error) {
    console.error('Error in doGet:', error);
    return createResponse('error', 'Internal server error', 500);
  }
}

/**
 * Web app entry point for POST requests
 */
function doPost(e) {
  try {
    const action = e.parameter.action || 'index';
    
    switch (action) {
      case 'addSuratMasuk':
        return handleAddSuratMasuk(e);
      case 'addSuratKeluar':
        return handleAddSuratKeluar(e);
      case 'updateSuratMasuk':
        return handleUpdateSuratMasuk(e);
      case 'updateSuratKeluar':
        return handleUpdateSuratKeluar(e);
      case 'deleteSuratMasuk':
        return handleDeleteSuratMasuk(e);
      case 'deleteSuratKeluar':
        return handleDeleteSuratKeluar(e);
      default:
        return createResponse('error', 'Invalid action', 400);
    }
  } catch (error) {
    console.error('Error in doPost:', error);
    return createResponse('error', 'Internal server error', 500);
  }
}

/**
 * Get Surat Masuk data
 */
function handleGetSuratMasuk() {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_MASUK_SHEET);
    const data = getSheetData(sheet);
    
    return createResponse('success', 'Data retrieved successfully', 200, data);
  } catch (error) {
    console.error('Error getting Surat Masuk:', error);
    return createResponse('error', 'Failed to get Surat Masuk data', 500);
  }
}

/**
 * Get Surat Keluar data
 */
function handleGetSuratKeluar() {
  try {
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_KELUAR_SHEET);
    const data = getSheetData(sheet);
    
    return createResponse('success', 'Data retrieved successfully', 200, data);
  } catch (error) {
    console.error('Error getting Surat Keluar:', error);
    return createResponse('error', 'Failed to get Surat Keluar data', 500);
  }
}

/**
 * Add new Surat Masuk
 */
function handleAddSuratMasuk(e) {
  try {
    const data = parseRequestData(e);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_MASUK_SHEET);
    
    // Handle file upload if present
    let fileUrl = '';
    if (e.parameter.file) {
      fileUrl = uploadFileToDrive(e.parameter.file, data.noRujukan);
    }
    
    // Add data to sheet
    const rowData = [
      data.noRujukan,
      data.tarikhTerima,
      data.pengirim,
      data.subjek,
      data.status,
      data.tindakanSiapa,
      fileUrl
    ];
    
    sheet.appendRow(rowData);
    
    return createResponse('success', 'Surat Masuk added successfully', 200);
  } catch (error) {
    console.error('Error adding Surat Masuk:', error);
    return createResponse('error', 'Failed to add Surat Masuk', 500);
  }
}

/**
 * Add new Surat Keluar
 */
function handleAddSuratKeluar(e) {
  try {
    const data = parseRequestData(e);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_KELUAR_SHEET);
    
    // Handle file upload if present
    let fileUrl = '';
    if (e.parameter.file) {
      fileUrl = uploadFileToDrive(e.parameter.file, data.noRujukan);
    }
    
    // Add data to sheet
    const rowData = [
      data.noRujukan,
      data.tarikhTerima,
      data.pengirim,
      data.subjek,
      data.status,
      data.tindakanSiapa,
      fileUrl
    ];
    
    sheet.appendRow(rowData);
    
    return createResponse('success', 'Surat Keluar added successfully', 200);
  } catch (error) {
    console.error('Error adding Surat Keluar:', error);
    return createResponse('error', 'Failed to add Surat Keluar', 500);
  }
}

/**
 * Update Surat Masuk
 */
function handleUpdateSuratMasuk(e) {
  try {
    const data = parseRequestData(e);
    const rowId = parseInt(e.parameter.id);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_MASUK_SHEET);
    
    // Update row data (skip file column for updates)
    const rowData = [
      data.noRujukan,
      data.tarikhTerima,
      data.pengirim,
      data.subjek,
      data.status,
      data.tindakanSiapa
    ];
    
    const range = sheet.getRange(rowId + 1, 1, 1, 6);
    range.setValues([rowData]);
    
    return createResponse('success', 'Surat Masuk updated successfully', 200);
  } catch (error) {
    console.error('Error updating Surat Masuk:', error);
    return createResponse('error', 'Failed to update Surat Masuk', 500);
  }
}

/**
 * Update Surat Keluar
 */
function handleUpdateSuratKeluar(e) {
  try {
    const data = parseRequestData(e);
    const rowId = parseInt(e.parameter.id);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_KELUAR_SHEET);
    
    // Update row data (skip file column for updates)
    const rowData = [
      data.noRujukan,
      data.tarikhTerima,
      data.pengirim,
      data.subjek,
      data.status,
      data.tindakanSiapa
    ];
    
    const range = sheet.getRange(rowId + 1, 1, 1, 6);
    range.setValues([rowData]);
    
    return createResponse('success', 'Surat Keluar updated successfully', 200);
  } catch (error) {
    console.error('Error updating Surat Keluar:', error);
    return createResponse('error', 'Failed to update Surat Keluar', 500);
  }
}

/**
 * Delete Surat Masuk
 */
function handleDeleteSuratMasuk(e) {
  try {
    const rowId = parseInt(e.parameter.id);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_MASUK_SHEET);
    
    sheet.deleteRow(rowId + 1);
    
    return createResponse('success', 'Surat Masuk deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting Surat Masuk:', error);
    return createResponse('error', 'Failed to delete Surat Masuk', 500);
  }
}

/**
 * Delete Surat Keluar
 */
function handleDeleteSuratKeluar(e) {
  try {
    const rowId = parseInt(e.parameter.id);
    const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheetByName(SURAT_KELUAR_SHEET);
    
    sheet.deleteRow(rowId + 1);
    
    return createResponse('success', 'Surat Keluar deleted successfully', 200);
  } catch (error) {
    console.error('Error deleting Surat Keluar:', error);
    return createResponse('error', 'Failed to delete Surat Keluar', 500);
  }
}

/**
 * Get data from sheet (excluding header row)
 */
function getSheetData(sheet) {
  const lastRow = sheet.getLastRow();
  if (lastRow <= 1) return [];
  
  const range = sheet.getRange(2, 1, lastRow - 1, 7);
  const values = range.getValues();
  
  return values.map((row, index) => ({
    id: index + 1,
    noRujukan: row[0] || '',
    tarikhTerima: row[1] || '',
    pengirim: row[2] || '',
    subjek: row[3] || '',
    status: row[4] || '',
    tindakanSiapa: row[5] || '',
    muatNaikSurat: row[6] || ''
  }));
}

/**
 * Parse request data from form parameters
 */
function parseRequestData(e) {
  return {
    noRujukan: e.parameter.noRujukan || '',
    tarikhTerima: e.parameter.tarikhTerima || '',
    pengirim: e.parameter.pengirim || '',
    subjek: e.parameter.subjek || '',
    status: e.parameter.status || '',
    tindakanSiapa: e.parameter.tindakanSiapa || ''
  };
}

/**
 * Upload file to Google Drive
 */
function uploadFileToDrive(fileData, noRujukan) {
  try {
    const folder = DriveApp.getFolderById(DRIVE_FOLDER_ID);
    const fileName = `${noRujukan}_${new Date().getTime()}.pdf`;
    
    // Create file in Drive
    const file = folder.createFile(fileName, fileData, MimeType.PDF);
    
    // Make file accessible via link
    file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    
    return file.getUrl();
  } catch (error) {
    console.error('Error uploading file:', error);
    return '';
  }
}

/**
 * Create JSON response
 */
function createResponse(status, message, code = 200, data = null) {
  const response = {
    status: status,
    message: message,
    timestamp: new Date().toISOString()
  };
  
  if (data) {
    response.data = data;
  }
  
  const output = ContentService
    .createTextOutput(JSON.stringify(response))
    .setMimeType(ContentService.MimeType.JSON);
  
  // Set HTTP status code using headers (Google Apps Script limitation)
  if (code !== 200) {
    output.setHeader('HTTP-Status', code.toString());
  }
  
  return output;
}

/**
 * Setup function to initialize the spreadsheet
 */
function setupSpreadsheet() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    
    // Setup Surat Masuk sheet
    let sheet = spreadsheet.getSheetByName(SURAT_MASUK_SHEET);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SURAT_MASUK_SHEET);
    }
    
    // Set headers for Surat Masuk
    const headersMasuk = ['No. Rujukan', 'Tarikh Terima', 'Pengirim', 'Subjek', 'Status', 'Tindakan Siapa', 'Muat Naik Surat'];
    sheet.getRange(1, 1, 1, headersMasuk.length).setValues([headersMasuk]);
    
    // Format header row
    sheet.getRange(1, 1, 1, headersMasuk.length).setBackground('#2c3e50').setFontColor('white').setFontWeight('bold');
    
    // Setup Surat Keluar sheet
    sheet = spreadsheet.getSheetByName(SURAT_KELUAR_SHEET);
    if (!sheet) {
      sheet = spreadsheet.insertSheet(SURAT_KELUAR_SHEET);
    }
    
    // Set headers for Surat Keluar
    const headersKeluar = ['No. Rujukan', 'Tarikh Terima', 'Pengirim', 'Subjek', 'Status', 'Tindakan Siapa', 'Muat Naik Surat'];
    sheet.getRange(1, 1, 1, headersKeluar.length).setValues([headersKeluar]);
    
    // Format header row
    sheet.getRange(1, 1, 1, headersKeluar.length).setBackground('#2c3e50').setFontColor('white').setFontWeight('bold');
    
    console.log('Spreadsheet setup completed successfully');
  } catch (error) {
    console.error('Error setting up spreadsheet:', error);
  }
}

/**
 * Test function to verify the setup
 */
function testConnection() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SURAT_MASUK_SHEET);
    
    if (sheet) {
      console.log('Connection successful! Sheet found: ' + sheet.getName());
      return true;
    } else {
      console.log('Sheet not found');
      return false;
    }
  } catch (error) {
    console.error('Connection failed:', error);
    return false;
  }
}

