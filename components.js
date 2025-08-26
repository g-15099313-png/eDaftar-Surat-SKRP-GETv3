/**
 * UI Components for eDaftar Surat SKRP GET
 */

// Modal Component
class Modal {
  constructor(id, options = {}) {
    this.id = id;
    this.options = {
      backdrop: true,
      keyboard: true,
      focus: true,
      ...options
    };
    this.element = null;
    this.backdrop = null;
    this.isOpen = false;
    this.init();
  }

  init() {
    // Create modal element
    this.element = DOMUtils.createElement('div', {
      id: this.id,
      className: 'modal fade',
      tabindex: '-1',
      'aria-labelledby': `${this.id}-label`,
      'aria-hidden': 'true'
    });

    // Create modal content
    const modalContent = DOMUtils.createElement('div', {
      className: 'modal-dialog modal-lg'
    });

    const modalDialog = DOMUtils.createElement('div', {
      className: 'modal-content'
    });

    // Create modal header
    const modalHeader = DOMUtils.createElement('div', {
      className: 'modal-header'
    });

    const modalTitle = DOMUtils.createElement('h5', {
      className: 'modal-title',
      id: `${this.id}-label`
    });

    const closeButton = DOMUtils.createElement('button', {
      type: 'button',
      className: 'btn-close btn-close-white',
      'data-bs-dismiss': 'modal',
      'aria-label': 'Close'
    });

    modalHeader.appendChild(modalTitle);
    modalHeader.appendChild(closeButton);

    // Create modal body
    const modalBody = DOMUtils.createElement('div', {
      className: 'modal-body'
    });

    // Create modal footer
    const modalFooter = DOMUtils.createElement('div', {
      className: 'modal-footer'
    });

    modalDialog.appendChild(modalHeader);
    modalDialog.appendChild(modalBody);
    modalDialog.appendChild(modalFooter);
    modalContent.appendChild(modalDialog);
    this.element.appendChild(modalContent);

    // Add to document
    document.body.appendChild(this.element);

    // Initialize Bootstrap modal
    this.bootstrapModal = new bootstrap.Modal(this.element, this.options);
  }

  setTitle(title) {
    const titleElement = this.element.querySelector('.modal-title');
    if (titleElement) {
      titleElement.textContent = title;
    }
  }

  setContent(content) {
    const bodyElement = this.element.querySelector('.modal-body');
    if (bodyElement) {
      if (typeof content === 'string') {
        bodyElement.innerHTML = content;
      } else {
        bodyElement.innerHTML = '';
        bodyElement.appendChild(content);
      }
    }
  }

  setFooter(content) {
    const footerElement = this.element.querySelector('.modal-footer');
    if (footerElement) {
      if (typeof content === 'string') {
        footerElement.innerHTML = content;
      } else {
        footerElement.innerHTML = '';
        footerElement.appendChild(content);
      }
    }
  }

  show() {
    this.bootstrapModal.show();
    this.isOpen = true;
  }

  hide() {
    this.bootstrapModal.hide();
    this.isOpen = false;
  }

  destroy() {
    if (this.bootstrapModal) {
      this.bootstrapModal.dispose();
    }
    if (this.element && this.element.parentNode) {
      this.element.parentNode.removeChild(this.element);
    }
  }
}

// Toast Component
class Toast {
  constructor(options = {}) {
    this.options = {
      position: 'bottom-right',
      duration: 5000,
      ...options
    };
    this.container = this.getContainer();
  }

  getContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = DOMUtils.createElement('div', {
        className: 'toast-container position-fixed bottom-0 end-0 p-3'
      });
      document.body.appendChild(container);
    }
    return container;
  }

  show(message, type = 'info', title = null) {
    const toastElement = DOMUtils.createElement('div', {
      className: 'toast',
      role: 'alert',
      'aria-live': 'assertive',
      'aria-atomic': 'true'
    });

    const toastHeader = DOMUtils.createElement('div', {
      className: 'toast-header'
    });

    const icon = this.getIcon(type);
    const iconElement = DOMUtils.createElement('i', {
      className: icon,
      style: 'margin-right: 0.5rem;'
    });

    const titleElement = DOMUtils.createElement('strong', {
      className: 'me-auto'
    });
    titleElement.textContent = title || this.getTitle(type);

    const closeButton = DOMUtils.createElement('button', {
      type: 'button',
      className: 'btn-close',
      'data-bs-dismiss': 'toast'
    });

    toastHeader.appendChild(iconElement);
    toastHeader.appendChild(titleElement);
    toastHeader.appendChild(closeButton);

    const toastBody = DOMUtils.createElement('div', {
      className: 'toast-body'
    });
    toastBody.textContent = message;

    toastElement.appendChild(toastHeader);
    toastElement.appendChild(toastBody);

    this.container.appendChild(toastElement);

    // Initialize Bootstrap toast
    const toast = new bootstrap.Toast(toastElement, {
      autohide: true,
      delay: this.options.duration
    });

    toast.show();

    // Remove element after hiding
    toastElement.addEventListener('hidden.bs.toast', () => {
      if (toastElement.parentNode) {
        toastElement.parentNode.removeChild(toastElement);
      }
    });

    return toast;
  }

  getIcon(type) {
    const icons = {
      success: 'fas fa-check-circle',
      error: 'fas fa-exclamation-circle',
      warning: 'fas fa-exclamation-triangle',
      info: 'fas fa-info-circle'
    };
    return icons[type] || icons.info;
  }

  getTitle(type) {
    const titles = {
      success: 'Berjaya',
      error: 'Ralat',
      warning: 'Amaran',
      info: 'Notifikasi'
    };
    return titles[type] || titles.info;
  }
}

// Loading Component
class Loading {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      text: 'Memuat...',
      spinner: true,
      ...options
    };
    this.overlay = null;
  }

  show() {
    if (this.overlay) return;

    this.overlay = DOMUtils.createElement('div', {
      className: 'loading-overlay',
      style: `
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(255, 255, 255, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        border-radius: inherit;
      `
    });

    const content = DOMUtils.createElement('div', {
      className: 'text-center'
    });

    if (this.options.spinner) {
      const spinner = DOMUtils.createElement('div', {
        className: 'spinner-border text-primary mb-2',
        role: 'status'
      });
      content.appendChild(spinner);
    }

    const text = DOMUtils.createElement('div', {
      className: 'text-muted'
    });
    text.textContent = this.options.text;
    content.appendChild(text);

    this.overlay.appendChild(content);
    this.element.appendChild(this.overlay);
  }

  hide() {
    if (this.overlay && this.overlay.parentNode) {
      this.overlay.parentNode.removeChild(this.overlay);
      this.overlay = null;
    }
  }
}

// Form Component
class Form {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      validation: true,
      autoSave: false,
      ...options
    };
    this.fields = new Map();
    this.validators = new Map();
    this.init();
  }

  init() {
    // Find all form fields
    const inputs = this.element.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      this.fields.set(input.name, input);
      this.setupField(input);
    });

    // Setup form submission
    this.element.addEventListener('submit', (e) => this.handleSubmit(e));
  }

  setupField(field) {
    // Add validation listeners
    if (this.options.validation) {
      field.addEventListener('blur', () => this.validateField(field));
      field.addEventListener('input', () => this.clearFieldError(field));
    }

    // Add auto-save
    if (this.options.autoSave) {
      field.addEventListener('change', () => this.autoSave());
    }
  }

  validateField(field) {
    const value = field.value.trim();
    const validators = this.validators.get(field.name) || [];

    for (const validator of validators) {
      const result = validator(value, field);
      if (!result.valid) {
        this.showFieldError(field, result.message);
        return false;
      }
    }

    this.clearFieldError(field);
    return true;
  }

  validate() {
    let isValid = true;
    this.fields.forEach(field => {
      if (!this.validateField(field)) {
        isValid = false;
      }
    });
    return isValid;
  }

  showFieldError(field, message) {
    this.clearFieldError(field);
    
    field.classList.add('is-invalid');
    
    const errorDiv = DOMUtils.createElement('div', {
      className: 'invalid-feedback'
    });
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
  }

  clearFieldError(field) {
    field.classList.remove('is-invalid');
    const errorDiv = field.parentNode.querySelector('.invalid-feedback');
    if (errorDiv) {
      errorDiv.remove();
    }
  }

  addValidator(fieldName, validator) {
    if (!this.validators.has(fieldName)) {
      this.validators.set(fieldName, []);
    }
    this.validators.get(fieldName).push(validator);
  }

  getData() {
    const data = {};
    this.fields.forEach((field, name) => {
      if (field.type === 'checkbox') {
        data[name] = field.checked;
      } else if (field.type === 'radio') {
        if (field.checked) {
          data[name] = field.value;
        }
      } else {
        data[name] = field.value;
      }
    });
    return data;
  }

  setData(data) {
    Object.keys(data).forEach(key => {
      const field = this.fields.get(key);
      if (field) {
        if (field.type === 'checkbox') {
          field.checked = data[key];
        } else {
          field.value = data[key];
        }
      }
    });
  }

  reset() {
    this.element.reset();
    this.fields.forEach(field => {
      this.clearFieldError(field);
    });
  }

  async handleSubmit(e) {
    e.preventDefault();
    
    if (this.options.validation && !this.validate()) {
      return false;
    }

    const data = this.getData();
    
    if (this.options.onSubmit) {
      return await this.options.onSubmit(data);
    }
    
    return true;
  }

  autoSave() {
    const data = this.getData();
    StorageUtils.set('form_autosave', {
      formId: this.element.id,
      data: data,
      timestamp: new Date().toISOString()
    });
  }
}

// Table Component
class DataTable {
  constructor(element, options = {}) {
    this.element = element;
    this.options = {
      searchable: true,
      sortable: true,
      pagination: true,
      pageSize: 10,
      ...options
    };
    this.data = [];
    this.filteredData = [];
    this.currentPage = 1;
    this.sortColumn = null;
    this.sortDirection = 'asc';
    this.init();
  }

  init() {
    this.createTable();
    this.setupEventListeners();
  }

  createTable() {
    // Create table wrapper
    this.wrapper = DOMUtils.createElement('div', {
      className: 'data-table-wrapper'
    });

    // Create search box
    if (this.options.searchable) {
      this.searchBox = DOMUtils.createElement('input', {
        type: 'text',
        className: 'form-control mb-3',
        placeholder: 'Cari...'
      });
      this.wrapper.appendChild(this.searchBox);
    }

    // Create table
    this.table = DOMUtils.createElement('table', {
      className: 'table table-hover'
    });

    // Create table header
    this.thead = DOMUtils.createElement('thead');
    this.table.appendChild(this.thead);

    // Create table body
    this.tbody = DOMUtils.createElement('tbody');
    this.table.appendChild(this.tbody);

    this.wrapper.appendChild(this.table);

    // Create pagination
    if (this.options.pagination) {
      this.pagination = DOMUtils.createElement('div', {
        className: 'd-flex justify-content-between align-items-center mt-3'
      });
      this.wrapper.appendChild(this.pagination);
    }

    // Replace original element
    this.element.parentNode.replaceChild(this.wrapper, this.element);
  }

  setData(data, columns) {
    this.data = data;
    this.columns = columns;
    this.filteredData = [...data];
    this.render();
  }

  render() {
    this.renderHeader();
    this.renderBody();
    this.renderPagination();
  }

  renderHeader() {
    this.thead.innerHTML = '';
    const headerRow = DOMUtils.createElement('tr');

    this.columns.forEach(column => {
      const th = DOMUtils.createElement('th');
      
      if (this.options.sortable && column.sortable !== false) {
        th.style.cursor = 'pointer';
        th.addEventListener('click', () => this.sort(column.key));
      }

      const content = DOMUtils.createElement('div', {
        className: 'd-flex align-items-center'
      });

      const text = DOMUtils.createElement('span');
      text.textContent = column.title;
      content.appendChild(text);

      if (this.sortColumn === column.key) {
        const icon = DOMUtils.createElement('i', {
          className: `fas fa-sort-${this.sortDirection === 'asc' ? 'up' : 'down'} ms-2`
        });
        content.appendChild(icon);
      }

      th.appendChild(content);
      headerRow.appendChild(th);
    });

    this.thead.appendChild(headerRow);
  }

  renderBody() {
    this.tbody.innerHTML = '';
    
    const startIndex = (this.currentPage - 1) * this.options.pageSize;
    const endIndex = startIndex + this.options.pageSize;
    const pageData = this.filteredData.slice(startIndex, endIndex);

    pageData.forEach(row => {
      const tr = DOMUtils.createElement('tr');
      
      this.columns.forEach(column => {
        const td = DOMUtils.createElement('td');
        
        if (column.render) {
          td.innerHTML = column.render(row[column.key], row);
        } else {
          td.textContent = row[column.key] || '';
        }
        
        tr.appendChild(td);
      });

      this.tbody.appendChild(tr);
    });
  }

  renderPagination() {
    if (!this.options.pagination) return;

    this.pagination.innerHTML = '';

    const totalPages = Math.ceil(this.filteredData.length / this.options.pageSize);
    const info = DOMUtils.createElement('div', {
      className: 'text-muted'
    });
    info.textContent = `Menunjukkan ${(this.currentPage - 1) * this.options.pageSize + 1} hingga ${Math.min(this.currentPage * this.options.pageSize, this.filteredData.length)} daripada ${this.filteredData.length} rekod`;

    const controls = DOMUtils.createElement('div');

    // Previous button
    const prevBtn = DOMUtils.createElement('button', {
      className: 'btn btn-outline-primary btn-sm me-2',
      disabled: this.currentPage === 1
    });
    prevBtn.textContent = 'Sebelumnya';
    prevBtn.addEventListener('click', () => this.goToPage(this.currentPage - 1));

    // Next button
    const nextBtn = DOMUtils.createElement('button', {
      className: 'btn btn-outline-primary btn-sm',
      disabled: this.currentPage === totalPages
    });
    nextBtn.textContent = 'Seterusnya';
    nextBtn.addEventListener('click', () => this.goToPage(this.currentPage + 1));

    controls.appendChild(prevBtn);
    controls.appendChild(nextBtn);

    this.pagination.appendChild(info);
    this.pagination.appendChild(controls);
  }

  sort(columnKey) {
    if (this.sortColumn === columnKey) {
      this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortColumn = columnKey;
      this.sortDirection = 'asc';
    }

    this.filteredData.sort((a, b) => {
      const aVal = a[columnKey];
      const bVal = b[columnKey];

      if (aVal < bVal) return this.sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return this.sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    this.currentPage = 1;
    this.render();
  }

  search(query) {
    if (!query) {
      this.filteredData = [...this.data];
    } else {
      this.filteredData = this.data.filter(row => {
        return Object.values(row).some(value => 
          value && value.toString().toLowerCase().includes(query.toLowerCase())
        );
      });
    }

    this.currentPage = 1;
    this.render();
  }

  goToPage(page) {
    const totalPages = Math.ceil(this.filteredData.length / this.options.pageSize);
    if (page >= 1 && page <= totalPages) {
      this.currentPage = page;
      this.render();
    }
  }

  setupEventListeners() {
    if (this.searchBox) {
      this.searchBox.addEventListener('input', (e) => {
        this.search(e.target.value);
      });
    }
  }
}

// Export components
window.Modal = Modal;
window.Toast = Toast;
window.Loading = Loading;
window.Form = Form;
window.DataTable = DataTable;
