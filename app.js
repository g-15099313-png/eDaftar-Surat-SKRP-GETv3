// Global variables
let currentSuratType = '';
let currentSuratId = null;
let suratMasukData = [];
let suratKeluarData = [];

// Initialize application
$(document).ready(function() {
    initializeApp();
});

function initializeApp() {
    // Set current date as default
    $('#tarikhTerima').val(new Date().toISOString().split('T')[0]);
    
    // Load initial data
    loadSuratMasuk();
    loadSuratKeluar();
    
    // Initialize user role selector
    $('#userRoleSelector').on('change', function() {
        const selectedRole = $(this).val();
        $('#currentUserRole').text(selectedRole);
        showToast('Peranan pengguna telah ditukar kepada: ' + selectedRole, 'info');
    });
    
    // Initialize DataTables
    initializeDataTables();
}

// Initialize DataTables
function initializeDataTables() {
    $('#suratMasukTable').DataTable({
        language: {
            url: 'https://cdn.datatables.net/plug-ins/1.13.6/i18n/ms.json'
        },
        pageLength: 10,
        order: [[1, 'desc']], // Sort by date descending
        responsive: true,
        columnDefs: [
            { targets: -1, orderable: false, searchable: false }
        ]
    });
    
    $('#suratKeluarTable').DataTable({
        language: {
            url: 'https://cdn.datatables.net/plug-ins/1.13.6/i18n/ms.json'
        },
        pageLength: 10,
        order: [[1, 'desc']], // Sort by date descending
        responsive: true,
        columnDefs: [
            { targets: -1, orderable: false, searchable: false }
        ]
    });
}

// Load Surat Masuk data
async function loadSuratMasuk() {
    try {
        showLoading('loadingMasuk', true);
        
        const response = await fetch('/api/surat-masuk');
        if (!response.ok) {
            throw new Error('Failed to fetch Surat Masuk data');
        }
        
        suratMasukData = await response.json();
        renderSuratMasukTable();
        showToast('Data Surat Masuk berjaya dimuat', 'success');
    } catch (error) {
        console.error('Error loading Surat Masuk:', error);
        showToast('Ralat memuat data Surat Masuk', 'error');
    } finally {
        showLoading('loadingMasuk', false);
    }
}

// Load Surat Keluar data
async function loadSuratKeluar() {
    try {
        showLoading('loadingKeluar', true);
        
        const response = await fetch('/api/surat-keluar');
        if (!response.ok) {
            throw new Error('Failed to fetch Surat Keluar data');
        }
        
        suratKeluarData = await response.json();
        renderSuratKeluarTable();
        showToast('Data Surat Keluar berjaya dimuat', 'success');
    } catch (error) {
        console.error('Error loading Surat Keluar:', error);
        showToast('Ralat memuat data Surat Keluar', 'error');
    } finally {
        showLoading('loadingKeluar', false);
    }
}

// Render Surat Masuk table
function renderSuratMasukTable() {
    const tbody = $('#suratMasukTableBody');
    tbody.empty();
    
    suratMasukData.forEach(surat => {
        const row = `
            <tr>
                <td><strong>${surat.noRujukan}</strong></td>
                <td>${formatDate(surat.tarikhTerima)}</td>
                <td>${surat.pengirim}</td>
                <td>${surat.subjek}</td>
                <td>${getStatusBadge(surat.status)}</td>
                <td><span class="user-role-badge">${surat.tindakanSiapa}</span></td>
                <td>${getFileLink(surat.muatNaikSurat)}</td>
                <td>
                    <div class="btn-group" role="group">
                        <button class="btn btn-warning btn-sm" onclick="editSurat('masuk', ${surat.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteSurat('masuk', ${surat.id})" title="Padam">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        tbody.append(row);
    });
    
    // Refresh DataTable
    $('#suratMasukTable').DataTable().destroy();
    initializeDataTables();
}

// Render Surat Keluar table
function renderSuratKeluarTable() {
    const tbody = $('#suratKeluarTableBody');
    tbody.empty();
    
    suratKeluarData.forEach(surat => {
        const row = `
            <tr>
                <td><strong>${surat.noRujukan}</strong></td>
                <td>${formatDate(surat.tarikhTerima)}</td>
                <td>${surat.pengirim}</td>
                <td>${surat.subjek}</td>
                <td>${getStatusBadge(surat.status)}</td>
                <td><span class="user-role-badge">${surat.tindakanSiapa}</span></td>
                <td>${getFileLink(surat.muatNaikSurat)}</td>
                <td>
                    <div class="btn-group" role="group">
                        <button class="btn btn-warning btn-sm" onclick="editSurat('keluar', ${surat.id})" title="Edit">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-danger btn-sm" onclick="deleteSurat('keluar', ${surat.id})" title="Padam">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `;
        tbody.append(row);
    });
    
    // Refresh DataTable
    $('#suratKeluarTable').DataTable().destroy();
    initializeDataTables();
}

// Open Add Modal
function openAddModal(type) {
    currentSuratType = type;
    currentSuratId = null;
    
    // Reset form
    const form = $('#suratForm')[0];
    form.reset();
    
    // Clear hidden fields
    $('#suratId').val('');
    $('#suratType').val(type);
    
    // Set current date
    $('#tarikhTerima').val(new Date().toISOString().split('T')[0]);
    
    // Clear any validation errors
    form.classList.remove('was-validated');
    $('.is-invalid').removeClass('is-invalid');
    $('.invalid-feedback').remove();
    
    // Reset file uploader
    if (fileUploader) {
        fileUploader.removeFile();
    }
    
    // Update modal title
    const title = type === 'masuk' ? 'Tambah Surat Masuk' : 'Tambah Surat Keluar';
    $('#modalTitle').html(`<i class="fas fa-plus me-2"></i>${title}`);
    
    // Show modal
    $('#suratModal').modal('show');
    
    console.log('Opened add modal for:', type);
}

// Edit Surat
function editSurat(type, id) {
    currentSuratType = type;
    currentSuratId = id;
    
    const data = type === 'masuk' ? suratMasukData : suratKeluarData;
    const surat = data.find(s => s.id === id);
    
    if (!surat) {
        showToast('Surat tidak dijumpai', 'error');
        return;
    }
    
    // Fill form with data
    $('#suratId').val(id);
    $('#suratType').val(type);
    $('#noRujukan').val(surat.noRujukan);
    $('#tarikhTerima').val(surat.tarikhTerima);
    $('#pengirim').val(surat.pengirim);
    $('#subjek').val(surat.subjek);
    $('#status').val(surat.status);
    $('#tindakanSiapa').val(surat.tindakanSiapa);
    
    // Update modal title
    const title = type === 'masuk' ? 'Edit Surat Masuk' : 'Edit Surat Keluar';
    $('#modalTitle').html(`<i class="fas fa-edit me-2"></i>${title}`);
    
    // Show modal
    $('#suratModal').modal('show');
}

// Save Surat
async function saveSurat() {
    try {
        const form = $('#suratForm')[0];
        
        // Validate form
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        
        const isEdit = currentSuratId !== null;
        const method = isEdit ? 'PUT' : 'POST';
        
        let requestBody;
        let headers = {};
        
        if (isEdit) {
            // For edit, send JSON data
            const jsonData = {
                noRujukan: $('#noRujukan').val(),
                tarikhTerima: $('#tarikhTerima').val(),
                pengirim: $('#pengirim').val(),
                subjek: $('#subjek').val(),
                status: $('#status').val(),
                tindakanSiapa: $('#tindakanSiapa').val()
            };
            
            requestBody = JSON.stringify(jsonData);
            headers['Content-Type'] = 'application/json';
        } else {
            // For add, send FormData (to handle file upload)
            const formData = new FormData();
            formData.append('noRujukan', $('#noRujukan').val());
            formData.append('tarikhTerima', $('#tarikhTerima').val());
            formData.append('pengirim', $('#pengirim').val());
            formData.append('subjek', $('#subjek').val());
            formData.append('status', $('#status').val());
            formData.append('tindakanSiapa', $('#tindakanSiapa').val());
            
                    // Add file if selected using file uploader
        if (fileUploader && fileUploader.hasFile()) {
            formData.append('file', fileUploader.getCurrentFile());
        }
            
            requestBody = formData;
        }
        
        const endpoint = isEdit 
            ? `/api/surat-${currentSuratType}/${currentSuratId}`
            : `/api/surat-${currentSuratType}`;
        
        console.log('Sending request:', {
            method,
            endpoint,
            isEdit,
            data: isEdit ? requestBody : 'FormData'
        });
        
        const response = await fetch(endpoint, {
            method: method,
            body: requestBody,
            headers: headers
        });
        
        console.log('Response status:', response.status);
        
        if (!response.ok) {
            const errorText = await response.text();
            console.error('Server error:', errorText);
            throw new Error(`Server error: ${response.status} ${response.statusText}`);
        }
        
        const result = await response.json();
        console.log('Success result:', result);
        
        // Close modal
        $('#suratModal').modal('hide');
        
        // Reset form
        form.reset();
        
        // Reload data
        if (currentSuratType === 'masuk') {
            await loadSuratMasuk();
        } else {
            await loadSuratKeluar();
        }
        
        showToast(result.message || 'Surat berjaya disimpan', 'success');
        
    } catch (error) {
        console.error('Error saving surat:', error);
        showToast(`Ralat menyimpan surat: ${error.message}`, 'error');
    }
}

// Delete Surat
function deleteSurat(type, id) {
    currentSuratType = type;
    currentSuratId = id;
    
    // Show confirmation modal
    $('#deleteModal').modal('show');
}

// Confirm Delete
async function confirmDelete() {
    try {
        const response = await fetch(`/api/surat-${currentSuratType}/${currentSuratId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete surat');
        }
        
        const result = await response.json();
        
        // Close modal
        $('#deleteModal').modal('hide');
        
        // Reload data
        if (currentSuratType === 'masuk') {
            await loadSuratMasuk();
        } else {
            await loadSuratKeluar();
        }
        
        showToast(result.message, 'success');
        
    } catch (error) {
        console.error('Error deleting surat:', error);
        showToast('Ralat memadamkan surat', 'error');
    }
}

// Utility functions
function formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY');
}

function getStatusBadge(status) {
    const statusClass = {
        'Pending': 'status-pending',
        'Dalam Proses': 'status-pending',
        'Selesai': 'status-approved',
        'Ditolak': 'status-rejected'
    };
    
    const className = statusClass[status] || 'status-pending';
    return `<span class="status-badge ${className}">${status}</span>`;
}

function getFileLink(fileUrl) {
    if (!fileUrl) return '-';
    return `<a href="${fileUrl}" target="_blank" class="file-link">
        <i class="fas fa-file me-1"></i>Lihat Fail
    </a>`;
}

function showLoading(elementId, show) {
    const element = $(`#${elementId}`);
    if (show) {
        element.show();
    } else {
        element.hide();
    }
}

function showToast(message, type = 'info') {
    try {
        const toast = $('#toast');
        const title = $('#toastTitle');
        const messageEl = $('#toastMessage');
        
        if (!toast.length || !title.length || !messageEl.length) {
            console.error('Toast elements not found');
            alert(`${type.toUpperCase()}: ${message}`);
            return;
        }
        
        // Set icon and title based on type
        let icon = 'fas fa-info-circle';
        let titleText = 'Notifikasi';
        
        switch (type) {
            case 'success':
                icon = 'fas fa-check-circle';
                titleText = 'Berjaya';
                toast.removeClass('bg-danger bg-warning').addClass('bg-success');
                break;
            case 'error':
                icon = 'fas fa-exclamation-circle';
                titleText = 'Ralat';
                toast.removeClass('bg-success bg-warning').addClass('bg-danger');
                break;
            case 'warning':
                icon = 'fas fa-exclamation-triangle';
                titleText = 'Amaran';
                toast.removeClass('bg-success bg-danger').addClass('bg-warning');
                break;
            default:
                toast.removeClass('bg-success bg-danger bg-warning');
                break;
        }
        
        title.html(`<i class="${icon} me-2"></i>${titleText}`);
        messageEl.text(message);
        
        // Show toast
        const bsToast = new bootstrap.Toast(toast);
        bsToast.show();
        
        console.log('Toast shown:', { message, type });
    } catch (error) {
        console.error('Error showing toast:', error);
        alert(`${type.toUpperCase()}: ${message}`);
    }
}

// Export functions for global access
window.openAddModal = openAddModal;
window.editSurat = editSurat;
window.deleteSurat = deleteSurat;
window.saveSurat = saveSurat;
window.confirmDelete = confirmDelete;

