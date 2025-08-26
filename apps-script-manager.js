/**
 * Google Apps Script Manager
 * Handles communication with the deployed Google Apps Script web app
 */

const fetch = require('node-fetch');

class AppsScriptManager {
  constructor(url) {
    this.baseUrl = url;
  }

  /**
   * Make a request to the Apps Script web app
   */
  async makeRequest(action, method = 'GET', data = null) {
    const url = new URL(this.baseUrl);
    url.searchParams.set('action', action);

    const options = {
      method,
      headers: {
        'Content-Type': 'application/json'
      }
    };

    if (data && method === 'POST') {
      options.body = JSON.stringify(data);
    }

    try {
      const response = await fetch(url.toString(), options);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      
      if (result.status === 'error') {
        throw new Error(result.message || 'Apps Script error');
      }

      return result;
    } catch (error) {
      console.error(`Apps Script request failed for action ${action}:`, error.message);
      throw error;
    }
  }

  /**
   * Get Surat Masuk data
   */
  async getSuratMasuk() {
    return this.makeRequest('getSuratMasuk');
  }

  /**
   * Get Surat Keluar data
   */
  async getSuratKeluar() {
    return this.makeRequest('getSuratKeluar');
  }

  /**
   * Add new Surat Masuk
   */
  async addSuratMasuk(data) {
    return this.makeRequest('addSuratMasuk', 'POST', data);
  }

  /**
   * Add new Surat Keluar
   */
  async addSuratKeluar(data) {
    return this.makeRequest('addSuratKeluar', 'POST', data);
  }

  /**
   * Update Surat Masuk
   */
  async updateSuratMasuk(id, data) {
    const requestData = { ...data, id };
    return this.makeRequest('updateSuratMasuk', 'POST', requestData);
  }

  /**
   * Update Surat Keluar
   */
  async updateSuratKeluar(id, data) {
    const requestData = { ...data, id };
    return this.makeRequest('updateSuratKeluar', 'POST', requestData);
  }

  /**
   * Delete Surat Masuk
   */
  async deleteSuratMasuk(id) {
    return this.makeRequest('deleteSuratMasuk', 'POST', { id });
  }

  /**
   * Delete Surat Keluar
   */
  async deleteSuratKeluar(id) {
    return this.makeRequest('deleteSuratKeluar', 'POST', { id });
  }

  /**
   * Test connection to Apps Script
   */
  async testConnection() {
    try {
      const result = await this.makeRequest('getSuratMasuk');
      return {
        success: true,
        message: 'Apps Script connection successful',
        data: result
      };
    } catch (error) {
      return {
        success: false,
        message: 'Apps Script connection failed',
        error: error.message
      };
    }
  }

  /**
   * Setup spreadsheet structure
   */
  async setupSpreadsheet() {
    try {
      // This would need to be implemented in the Apps Script
      const result = await this.makeRequest('setupSpreadsheet', 'POST');
      return {
        success: true,
        message: 'Spreadsheet setup completed',
        data: result
      };
    } catch (error) {
      return {
        success: false,
        message: 'Spreadsheet setup failed',
        error: error.message
      };
    }
  }
}

// Create default instance
const defaultAppsScriptManager = new AppsScriptManager(
  'https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec'
);

module.exports = {
  AppsScriptManager,
  defaultAppsScriptManager
};
