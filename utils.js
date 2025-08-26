/**
 * Utility Functions for eDaftar Surat SKRP GET
 */

// Date formatting utilities
const DateUtils = {
  /**
   * Format date to Malaysian format
   */
  formatDate(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  /**
   * Format date to short format
   */
  formatDateShort(dateString) {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('ms-MY');
  },

  /**
   * Get current date in YYYY-MM-DD format
   */
  getCurrentDate() {
    return new Date().toISOString().split('T')[0];
  },

  /**
   * Check if date is valid
   */
  isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  },

  /**
   * Get relative time (e.g., "2 hours ago")
   */
  getRelativeTime(dateString) {
    if (!dateString) return '-';
    
    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);
    
    if (diffInSeconds < 60) return 'Baru sahaja';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minit yang lalu`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} jam yang lalu`;
    if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)} hari yang lalu`;
    
    return this.formatDateShort(dateString);
  }
};

// String utilities
const StringUtils = {
  /**
   * Capitalize first letter
   */
  capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  },

  /**
   * Truncate string with ellipsis
   */
  truncate(str, length = 50) {
    if (!str) return '';
    if (str.length <= length) return str;
    return str.substring(0, length) + '...';
  },

  /**
   * Generate random string
   */
  randomString(length = 8) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  },

  /**
   * Clean and sanitize string
   */
  sanitize(str) {
    if (!str) return '';
    return str.trim().replace(/[<>]/g, '');
  }
};

// File utilities
const FileUtils = {
  /**
   * Get file extension
   */
  getExtension(filename) {
    if (!filename) return '';
    return filename.split('.').pop().toLowerCase();
  },

  /**
   * Check if file is image
   */
  isImage(filename) {
    const ext = this.getExtension(filename);
    return ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp'].includes(ext);
  },

  /**
   * Check if file is document
   */
  isDocument(filename) {
    const ext = this.getExtension(filename);
    return ['pdf', 'doc', 'docx', 'txt', 'rtf'].includes(ext);
  },

  /**
   * Format file size
   */
  formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },

  /**
   * Validate file type
   */
  validateFileType(file, allowedTypes) {
    if (!file || !allowedTypes) return false;
    return allowedTypes.includes(file.type);
  },

  /**
   * Validate file size
   */
  validateFileSize(file, maxSize) {
    if (!file || !maxSize) return false;
    return file.size <= maxSize;
  }
};

// Validation utilities
const ValidationUtils = {
  /**
   * Validate email format
   */
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate phone number (Malaysian format)
   */
  isValidPhone(phone) {
    const phoneRegex = /^(\+?6?01)[0-46-9]-*[0-9]{7,8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  },

  /**
   * Validate IC number (Malaysian format)
   */
  isValidIC(ic) {
    const icRegex = /^\d{6}-\d{2}-\d{4}$/;
    return icRegex.test(ic);
  },

  /**
   * Validate required field
   */
  isRequired(value) {
    return value !== null && value !== undefined && value.toString().trim() !== '';
  },

  /**
   * Validate minimum length
   */
  minLength(value, min) {
    return value && value.toString().length >= min;
  },

  /**
   * Validate maximum length
   */
  maxLength(value, max) {
    return value && value.toString().length <= max;
  }
};

// Local Storage utilities
const StorageUtils = {
  /**
   * Set item in localStorage
   */
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error('Error saving to localStorage:', error);
      return false;
    }
  },

  /**
   * Get item from localStorage
   */
  get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Error reading from localStorage:', error);
      return defaultValue;
    }
  },

  /**
   * Remove item from localStorage
   */
  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Error removing from localStorage:', error);
      return false;
    }
  },

  /**
   * Clear all localStorage
   */
  clear() {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Error clearing localStorage:', error);
      return false;
    }
  }
};

// DOM utilities
const DOMUtils = {
  /**
   * Create element with attributes
   */
  createElement(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);
    
    // Set attributes
    Object.keys(attributes).forEach(key => {
      if (key === 'className') {
        element.className = attributes[key];
      } else if (key === 'textContent') {
        element.textContent = attributes[key];
      } else if (key === 'innerHTML') {
        element.innerHTML = attributes[key];
      } else {
        element.setAttribute(key, attributes[key]);
      }
    });
    
    // Add children
    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else {
        element.appendChild(child);
      }
    });
    
    return element;
  },

  /**
   * Add event listener with error handling
   */
  addEventListener(element, event, handler, options = {}) {
    if (!element) return;
    
    try {
      element.addEventListener(event, handler, options);
    } catch (error) {
      console.error(`Error adding event listener for ${event}:`, error);
    }
  },

  /**
   * Remove event listener
   */
  removeEventListener(element, event, handler, options = {}) {
    if (!element) return;
    
    try {
      element.removeEventListener(event, handler, options);
    } catch (error) {
      console.error(`Error removing event listener for ${event}:`, error);
    }
  },

  /**
   * Show element
   */
  show(element) {
    if (element) {
      element.style.display = '';
      element.classList.remove('d-none');
    }
  },

  /**
   * Hide element
   */
  hide(element) {
    if (element) {
      element.style.display = 'none';
      element.classList.add('d-none');
    }
  },

  /**
   * Toggle element visibility
   */
  toggle(element) {
    if (element) {
      if (element.style.display === 'none' || element.classList.contains('d-none')) {
        this.show(element);
      } else {
        this.hide(element);
      }
    }
  }
};

// API utilities
const APIUtils = {
  /**
   * Make API request with error handling
   */
  async request(url, options = {}) {
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers
        },
        ...options
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();
      return { success: true, data };
    } catch (error) {
      console.error('API request failed:', error);
      return { success: false, error: error.message };
    }
  },

  /**
   * GET request
   */
  async get(url, headers = {}) {
    return this.request(url, { method: 'GET', headers });
  },

  /**
   * POST request
   */
  async post(url, data = {}, headers = {}) {
    return this.request(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
  },

  /**
   * PUT request
   */
  async put(url, data = {}, headers = {}) {
    return this.request(url, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data)
    });
  },

  /**
   * DELETE request
   */
  async delete(url, headers = {}) {
    return this.request(url, { method: 'DELETE', headers });
  }
};

// Export utilities
window.DateUtils = DateUtils;
window.StringUtils = StringUtils;
window.FileUtils = FileUtils;
window.ValidationUtils = ValidationUtils;
window.StorageUtils = StorageUtils;
window.DOMUtils = DOMUtils;
window.APIUtils = APIUtils;
