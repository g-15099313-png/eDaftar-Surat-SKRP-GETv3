/**
 * Test script for Google Apps Script web app
 * This script tests the Apps Script endpoints to ensure they're working correctly
 */

const fetch = require('node-fetch');

const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbykXptNh-bDz2x1q9Wl4EDGYwaVDtpY-o6UtPKsot2gCeFrYwu2rsSWrIxoHC7QVSpopA/exec';

async function testAppsScript() {
  console.log('🧪 Testing Google Apps Script Web App');
  console.log('=====================================\n');

  const tests = [
    {
      name: 'Test Get Surat Masuk',
      url: `${APPS_SCRIPT_URL}?action=getSuratMasuk`,
      method: 'GET'
    },
    {
      name: 'Test Get Surat Keluar',
      url: `${APPS_SCRIPT_URL}?action=getSuratKeluar`,
      method: 'GET'
    },
    {
      name: 'Test Invalid Action',
      url: `${APPS_SCRIPT_URL}?action=invalid`,
      method: 'GET',
      expectedError: true
    }
  ];

  for (const test of tests) {
    console.log(`📋 ${test.name}`);
    console.log(`URL: ${test.url}`);
    
    try {
      const response = await fetch(test.url, {
        method: test.method,
        headers: {
          'Content-Type': 'application/json'
        }
      });

      console.log(`Status: ${response.status} ${response.statusText}`);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Response:', JSON.stringify(data, null, 2));
      } else {
        const errorText = await response.text();
        console.log('Error Response:', errorText);
      }
      
    } catch (error) {
      console.log('❌ Error:', error.message);
    }
    
    console.log('---\n');
  }

  console.log('✅ Testing completed!');
}

// Run test if this file is executed directly
if (require.main === module) {
  testAppsScript().catch(console.error);
}

module.exports = { testAppsScript };
