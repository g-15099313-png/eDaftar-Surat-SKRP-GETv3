/**
 * Dashboard JavaScript for eDaftar Surat SKRP GET
 */

// Global variables
let dashboardData = {
  suratMasuk: [],
  suratKeluar: [],
  statistics: {},
  charts: {}
};

// Initialize dashboard
document.addEventListener('DOMContentLoaded', function() {
  initializeDashboard();
});

async function initializeDashboard() {
  try {
    // Load data
    await loadDashboardData();
    
    // Update statistics
    updateStatistics();
    
    // Initialize charts
    initializeCharts();
    
    // Load recent activity
    loadRecentActivity();
    
    // Load role statistics
    loadRoleStatistics();
    
    // Setup event listeners
    setupEventListeners();
    
  } catch (error) {
    console.error('Error initializing dashboard:', error);
    showToast('Ralat memuat dashboard', 'error');
  }
}

// Load dashboard data
async function loadDashboardData() {
  try {
    // Load Surat Masuk data
    const suratMasukResponse = await fetch('/api/surat-masuk');
    if (suratMasukResponse.ok) {
      dashboardData.suratMasuk = await suratMasukResponse.json();
    }

    // Load Surat Keluar data
    const suratKeluarResponse = await fetch('/api/surat-keluar');
    if (suratKeluarResponse.ok) {
      dashboardData.suratKeluar = await suratKeluarResponse.json();
    }

    // Calculate statistics
    calculateStatistics();

  } catch (error) {
    console.error('Error loading dashboard data:', error);
    throw error;
  }
}

// Calculate statistics
function calculateStatistics() {
  const allSurat = [...dashboardData.suratMasuk, ...dashboardData.suratKeluar];
  
  dashboardData.statistics = {
    totalSuratMasuk: dashboardData.suratMasuk.length,
    totalSuratKeluar: dashboardData.suratKeluar.length,
    totalPending: allSurat.filter(s => s.status === 'Pending' || s.status === 'Dalam Proses').length,
    totalSelesai: allSurat.filter(s => s.status === 'Selesai').length,
    totalDitolak: allSurat.filter(s => s.status === 'Ditolak').length,
    statusBreakdown: getStatusBreakdown(allSurat),
    monthlyTrend: getMonthlyTrend(allSurat),
    roleBreakdown: getRoleBreakdown(allSurat)
  };
}

// Get status breakdown
function getStatusBreakdown(surat) {
  const statusCount = {};
  surat.forEach(s => {
    statusCount[s.status] = (statusCount[s.status] || 0) + 1;
  });
  
  return {
    labels: Object.keys(statusCount),
    data: Object.values(statusCount),
    colors: ['#f39c12', '#27ae60', '#e74c3c', '#3498db']
  };
}

// Get monthly trend
function getMonthlyTrend(surat) {
  const months = {};
  const currentYear = new Date().getFullYear();
  
  // Initialize last 6 months
  for (let i = 5; i >= 0; i--) {
    const date = new Date(currentYear, new Date().getMonth() - i, 1);
    const monthKey = date.toLocaleDateString('ms-MY', { month: 'short', year: 'numeric' });
    months[monthKey] = 0;
  }
  
  // Count surat by month
  surat.forEach(s => {
    if (s.tarikhTerima) {
      const date = new Date(s.tarikhTerima);
      const monthKey = date.toLocaleDateString('ms-MY', { month: 'short', year: 'numeric' });
      if (months.hasOwnProperty(monthKey)) {
        months[monthKey]++;
      }
    }
  });
  
  return {
    labels: Object.keys(months),
    data: Object.values(months)
  };
}

// Get role breakdown
function getRoleBreakdown(surat) {
  const roleCount = {};
  surat.forEach(s => {
    if (s.tindakanSiapa) {
      roleCount[s.tindakanSiapa] = (roleCount[s.tindakanSiapa] || 0) + 1;
    }
  });
  
  return roleCount;
}

// Update statistics display
function updateStatistics() {
  const stats = dashboardData.statistics;
  
  // Update counters with animation
  animateCounter('totalSuratMasuk', stats.totalSuratMasuk);
  animateCounter('totalSuratKeluar', stats.totalSuratKeluar);
  animateCounter('totalPending', stats.totalPending);
  animateCounter('totalSelesai', stats.totalSelesai);
}

// Animate counter
function animateCounter(elementId, targetValue) {
  const element = document.getElementById(elementId);
  if (!element) return;
  
  const startValue = 0;
  const duration = 1000;
  const startTime = performance.now();
  
  function updateCounter(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    const currentValue = Math.floor(startValue + (targetValue - startValue) * progress);
    element.textContent = currentValue;
    
    if (progress < 1) {
      requestAnimationFrame(updateCounter);
    }
  }
  
  requestAnimationFrame(updateCounter);
}

// Initialize charts
function initializeCharts() {
  initializeStatusChart();
  initializeTrendChart();
}

// Initialize status chart
function initializeStatusChart() {
  const ctx = document.getElementById('statusChart');
  if (!ctx) return;
  
  const statusData = dashboardData.statistics.statusBreakdown;
  
  dashboardData.charts.statusChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: statusData.labels,
      datasets: [{
        data: statusData.data,
        backgroundColor: statusData.colors,
        borderWidth: 2,
        borderColor: '#ffffff'
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true
          }
        },
        tooltip: {
          callbacks: {
            label: function(context) {
              const total = context.dataset.data.reduce((a, b) => a + b, 0);
              const percentage = ((context.parsed / total) * 100).toFixed(1);
              return `${context.label}: ${context.parsed} (${percentage}%)`;
            }
          }
        }
      }
    }
  });
}

// Initialize trend chart
function initializeTrendChart() {
  const ctx = document.getElementById('trendChart');
  if (!ctx) return;
  
  const trendData = dashboardData.statistics.monthlyTrend;
  
  dashboardData.charts.trendChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: trendData.labels,
      datasets: [{
        label: 'Jumlah Surat',
        data: trendData.data,
        borderColor: '#3498db',
        backgroundColor: 'rgba(52, 152, 219, 0.1)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3498db',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            stepSize: 1
          }
        }
      }
    }
  });
}

// Load recent activity
function loadRecentActivity() {
  const allSurat = [...dashboardData.suratMasuk, ...dashboardData.suratKeluar];
  
  // Sort by date (most recent first)
  const recentSurat = allSurat
    .sort((a, b) => new Date(b.tarikhTerima) - new Date(a.tarikhTerima))
    .slice(0, 10);
  
  const tbody = document.getElementById('recentActivityTable');
  if (!tbody) return;
  
  tbody.innerHTML = '';
  
  recentSurat.forEach(surat => {
    const row = document.createElement('tr');
    
    const dateCell = document.createElement('td');
    dateCell.textContent = DateUtils.formatDateShort(surat.tarikhTerima);
    
    const typeCell = document.createElement('td');
    const typeBadge = document.createElement('span');
    typeBadge.className = 'badge';
    typeBadge.textContent = surat.noRujukan.includes('SM') ? 'Masuk' : 'Keluar';
    typeBadge.style.backgroundColor = surat.noRujukan.includes('SM') ? '#3498db' : '#27ae60';
    typeCell.appendChild(typeBadge);
    
    const refCell = document.createElement('td');
    refCell.textContent = surat.noRujukan;
    
    const statusCell = document.createElement('td');
    const statusBadge = document.createElement('span');
    statusBadge.className = 'status-badge';
    statusBadge.textContent = surat.status;
    
    // Set status color
    switch (surat.status) {
      case 'Pending':
      case 'Dalam Proses':
        statusBadge.classList.add('status-pending');
        break;
      case 'Selesai':
        statusBadge.classList.add('status-approved');
        break;
      case 'Ditolak':
        statusBadge.classList.add('status-rejected');
        break;
    }
    
    statusCell.appendChild(statusBadge);
    
    const actionCell = document.createElement('td');
    const viewBtn = document.createElement('button');
    viewBtn.className = 'btn btn-sm btn-outline-primary';
    viewBtn.innerHTML = '<i class="fas fa-eye"></i>';
    viewBtn.onclick = () => viewSurat(surat);
    actionCell.appendChild(viewBtn);
    
    row.appendChild(dateCell);
    row.appendChild(typeCell);
    row.appendChild(refCell);
    row.appendChild(statusCell);
    row.appendChild(actionCell);
    
    tbody.appendChild(row);
  });
}

// Load role statistics
function loadRoleStatistics() {
  const roleStats = dashboardData.statistics.roleBreakdown;
  const container = document.getElementById('roleStats');
  if (!container) return;
  
  container.innerHTML = '';
  
  Object.entries(roleStats).forEach(([role, count]) => {
    const roleDiv = document.createElement('div');
    roleDiv.className = 'd-flex justify-content-between align-items-center mb-3';
    
    const roleName = document.createElement('span');
    roleName.className = 'user-role-badge';
    roleName.textContent = role;
    
    const roleCount = document.createElement('span');
    roleCount.className = 'fw-bold';
    roleCount.textContent = count;
    
    roleDiv.appendChild(roleName);
    roleDiv.appendChild(roleCount);
    container.appendChild(roleDiv);
  });
}

// Setup event listeners
function setupEventListeners() {
  // Refresh button (if exists)
  const refreshBtn = document.querySelector('[data-action="refresh"]');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', refreshDashboard);
  }
  
  // Auto refresh every 5 minutes
  setInterval(refreshDashboard, 5 * 60 * 1000);
}

// Refresh dashboard
async function refreshDashboard() {
  try {
    await loadDashboardData();
    updateStatistics();
    loadRecentActivity();
    loadRoleStatistics();
    
    // Update charts
    if (dashboardData.charts.statusChart) {
      dashboardData.charts.statusChart.data.labels = dashboardData.statistics.statusBreakdown.labels;
      dashboardData.charts.statusChart.data.datasets[0].data = dashboardData.statistics.statusBreakdown.data;
      dashboardData.charts.statusChart.update();
    }
    
    if (dashboardData.charts.trendChart) {
      dashboardData.charts.trendChart.data.labels = dashboardData.statistics.monthlyTrend.labels;
      dashboardData.charts.trendChart.data.datasets[0].data = dashboardData.statistics.monthlyTrend.data;
      dashboardData.charts.trendChart.update();
    }
    
  } catch (error) {
    console.error('Error refreshing dashboard:', error);
  }
}

// Quick add surat
function quickAddSurat(type) {
  const modal = new bootstrap.Modal(document.getElementById('quickAddModal'));
  const title = document.getElementById('quickAddModalTitle');
  
  title.innerHTML = `<i class="fas fa-plus me-2"></i>Tambah Surat ${type === 'masuk' ? 'Masuk' : 'Keluar'}`;
  
  // Store type for later use
  document.getElementById('quickAddModal').dataset.type = type;
  
  modal.show();
}

// Save quick add
async function saveQuickAdd() {
  const form = document.getElementById('quickAddForm');
  const type = document.getElementById('quickAddModal').dataset.type;
  
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  
  const formData = new FormData();
  formData.append('noRujukan', document.getElementById('quickNoRujukan').value);
  formData.append('tarikhTerima', DateUtils.getCurrentDate());
  formData.append('pengirim', document.getElementById('quickPengirim').value);
  formData.append('subjek', document.getElementById('quickSubjek').value);
  formData.append('status', 'Pending');
  formData.append('tindakanSiapa', document.getElementById('currentUserRole').textContent);
  
  try {
    const response = await fetch(`/api/surat-${type}`, {
      method: 'POST',
      body: formData
    });
    
    if (response.ok) {
      // Close modal
      bootstrap.Modal.getInstance(document.getElementById('quickAddModal')).hide();
      
      // Reset form
      form.reset();
      
      // Refresh dashboard
      await refreshDashboard();
      
      showToast('Surat berjaya ditambah', 'success');
    } else {
      throw new Error('Failed to add surat');
    }
  } catch (error) {
    console.error('Error adding surat:', error);
    showToast('Ralat menambah surat', 'error');
  }
}

// View surat details
function viewSurat(surat) {
  // Create modal content
  const content = `
    <div class="row">
      <div class="col-md-6">
        <p><strong>No. Rujukan:</strong> ${surat.noRujukan}</p>
        <p><strong>Tarikh Terima:</strong> ${DateUtils.formatDate(surat.tarikhTerima)}</p>
        <p><strong>Pengirim:</strong> ${surat.pengirim}</p>
        <p><strong>Status:</strong> <span class="status-badge status-${getStatusClass(surat.status)}">${surat.status}</span></p>
      </div>
      <div class="col-md-6">
        <p><strong>Subjek:</strong> ${surat.subjek}</p>
        <p><strong>Tindakan Siapa:</strong> <span class="user-role-badge">${surat.tindakanSiapa}</span></p>
        ${surat.muatNaikSurat ? `<p><strong>Fail:</strong> <a href="${surat.muatNaikSurat}" target="_blank" class="file-link"><i class="fas fa-file me-1"></i>Lihat Fail</a></p>` : ''}
      </div>
    </div>
  `;
  
  // Show modal
  const modal = new Modal('viewSuratModal');
  modal.setTitle('Butiran Surat');
  modal.setContent(content);
  modal.show();
}

// Get status class
function getStatusClass(status) {
  switch (status) {
    case 'Pending':
    case 'Dalam Proses':
      return 'pending';
    case 'Selesai':
      return 'approved';
    case 'Ditolak':
      return 'rejected';
    default:
      return 'pending';
  }
}

// Generate report
function generateReport() {
  showToast('Fungsi jana laporan akan datang', 'info');
}

// Export data
function exportData() {
  const allSurat = [...dashboardData.suratMasuk, ...dashboardData.suratKeluar];
  
  // Convert to CSV
  const csv = convertToCSV(allSurat);
  
  // Download file
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', `surat_export_${DateUtils.getCurrentDate()}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  showToast('Data berjaya dieksport', 'success');
}

// Convert data to CSV
function convertToCSV(data) {
  const headers = ['No. Rujukan', 'Tarikh Terima', 'Pengirim', 'Subjek', 'Status', 'Tindakan Siapa', 'Muat Naik Surat'];
  const csvContent = [
    headers.join(','),
    ...data.map(row => [
      row.noRujukan,
      row.tarikhTerima,
      row.pengirim,
      `"${row.subjek}"`,
      row.status,
      row.tindakanSiapa,
      row.muatNaikSurat || ''
    ].join(','))
  ].join('\n');
  
  return csvContent;
}

// Show toast notification
function showToast(message, type = 'info') {
  const toast = new Toast();
  toast.show(message, type);
}

// Export functions for global access
window.quickAddSurat = quickAddSurat;
window.saveQuickAdd = saveQuickAdd;
window.generateReport = generateReport;
window.exportData = exportData;
window.viewSurat = viewSurat;
