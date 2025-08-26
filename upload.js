/**
 * File Upload Module for eDaftar Surat SKRP GET
 */

class FileUploader {
    constructor(options = {}) {
        this.options = {
            maxFileSize: 10 * 1024 * 1024, // 10MB
            allowedTypes: [
                'application/pdf',
                'application/msword',
                'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'image/jpeg',
                'image/jpg',
                'image/png',
                'image/gif'
            ],
            allowedExtensions: ['.pdf', '.doc', '.docx', '.jpg', '.jpeg', '.png', '.gif'],
            ...options
        };
        
        this.currentFile = null;
        this.uploadArea = null;
        this.fileInput = null;
        this.onFileSelect = null;
        this.onFileRemove = null;
        this.onUploadProgress = null;
        
        this.init();
    }
    
    init() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('file');
        
        if (!this.uploadArea || !this.fileInput) {
            console.error('Upload elements not found');
            return;
        }
        
        this.setupEventListeners();
        this.setupDragAndDrop();
    }
    
    setupEventListeners() {
        // File input change event
        this.fileInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                this.handleFileSelect(file);
            }
        });
        
        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            this.uploadArea.addEventListener(eventName, this.preventDefaults, false);
            document.body.addEventListener(eventName, this.preventDefaults, false);
        });
    }
    
    setupDragAndDrop() {
        // Highlight drop area when item is dragged over it
        ['dragenter', 'dragover'].forEach(eventName => {
            this.uploadArea.addEventListener(eventName, () => {
                this.uploadArea.classList.add('dragover');
            }, false);
        });
        
        ['dragleave', 'drop'].forEach(eventName => {
            this.uploadArea.addEventListener(eventName, () => {
                this.uploadArea.classList.remove('dragover');
            }, false);
        });
        
        // Handle dropped files
        this.uploadArea.addEventListener('drop', (e) => {
            const dt = e.dataTransfer;
            const files = dt.files;
            
            if (files.length > 0) {
                this.handleFileSelect(files[0]);
            }
        }, false);
    }
    
    preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }
    
    handleFileSelect(file) {
        // Validate file
        const validation = this.validateFile(file);
        
        if (!validation.isValid) {
            this.showError(validation.message);
            return;
        }
        
        // Store current file
        this.currentFile = file;
        
        // Update UI
        this.showFilePreview(file);
        
        // Trigger callback
        if (this.onFileSelect) {
            this.onFileSelect(file);
        }
        
        // Log for debug
        DebugLogger.info('File selected:', {
            name: file.name,
            size: FileUtils.formatFileSize(file.size),
            type: file.type
        });
    }
    
    validateFile(file) {
        // Check file size
        if (file.size > this.options.maxFileSize) {
            return {
                isValid: false,
                message: `Fail terlalu besar. Maksimum ${FileUtils.formatFileSize(this.options.maxFileSize)}`
            };
        }
        
        // Check file type
        const isValidType = this.options.allowedTypes.includes(file.type) ||
                           this.options.allowedExtensions.some(ext => 
                               file.name.toLowerCase().endsWith(ext)
                           );
        
        if (!isValidType) {
            return {
                isValid: false,
                message: `Format fail tidak dibenarkan. Format yang dibenarkan: ${this.options.allowedExtensions.join(', ')}`
            };
        }
        
        return { isValid: true };
    }
    
    showFilePreview(file) {
        const uploadContent = document.getElementById('uploadContent');
        const uploadPreview = document.getElementById('uploadPreview');
        const fileName = document.getElementById('fileName');
        
        if (!uploadContent || !uploadPreview || !fileName) {
            console.error('Upload preview elements not found');
            return;
        }
        
        // Hide upload content, show preview
        uploadContent.style.display = 'none';
        uploadPreview.style.display = 'block';
        
        // Update file name
        fileName.textContent = `${file.name} (${FileUtils.formatFileSize(file.size)})`;
        
        // Add file icon based on type
        const fileIcon = this.getFileIcon(file);
        fileName.innerHTML = `<i class="${fileIcon}"></i> ${file.name} <span class="file-size">(${FileUtils.formatFileSize(file.size)})</span>`;
        
        // Add has-file class to upload area
        this.uploadArea.classList.add('has-file');
    }
    
    getFileIcon(file) {
        const extension = FileUtils.getExtension(file.name).toLowerCase();
        
        switch (extension) {
            case 'pdf':
                return 'fas fa-file-pdf file-icon pdf';
            case 'doc':
            case 'docx':
                return 'fas fa-file-word file-icon doc';
            case 'jpg':
            case 'jpeg':
            case 'png':
            case 'gif':
                return 'fas fa-file-image file-icon image';
            default:
                return 'fas fa-file-alt file-icon';
        }
    }
    
    removeFile() {
        // Clear file input
        this.fileInput.value = '';
        
        // Clear current file
        this.currentFile = null;
        
        // Reset UI
        this.resetUploadArea();
        
        // Trigger callback
        if (this.onFileRemove) {
            this.onFileRemove();
        }
        
        DebugLogger.info('File removed');
    }
    
    resetUploadArea() {
        const uploadContent = document.getElementById('uploadContent');
        const uploadPreview = document.getElementById('uploadPreview');
        
        if (uploadContent && uploadPreview) {
            uploadContent.style.display = 'block';
            uploadPreview.style.display = 'none';
        }
        
        // Remove has-file class
        this.uploadArea.classList.remove('has-file');
    }
    
    showError(message) {
        showToast(message, 'error');
        DebugLogger.error('File validation error:', message);
    }
    
    showProgress(progress) {
        const progressBar = document.getElementById('uploadProgress');
        const progressElement = progressBar?.querySelector('.progress-bar');
        
        if (progressBar && progressElement) {
            progressBar.style.display = 'block';
            progressElement.style.width = `${progress}%`;
            progressElement.textContent = `${progress}%`;
        }
    }
    
    hideProgress() {
        const progressBar = document.getElementById('uploadProgress');
        if (progressBar) {
            progressBar.style.display = 'none';
        }
    }
    
    getCurrentFile() {
        return this.currentFile;
    }
    
    hasFile() {
        return this.currentFile !== null;
    }
    
    // Upload file with progress tracking
    async uploadFile(uploadUrl, additionalData = {}) {
        if (!this.currentFile) {
            throw new Error('No file selected');
        }
        
        const formData = new FormData();
        formData.append('file', this.currentFile);
        
        // Add additional data
        Object.keys(additionalData).forEach(key => {
            formData.append(key, additionalData[key]);
        });
        
        try {
            // Show progress
            this.showProgress(0);
            this.uploadArea.classList.add('uploading');
            
            const xhr = new XMLHttpRequest();
            
            // Track upload progress
            xhr.upload.addEventListener('progress', (e) => {
                if (e.lengthComputable) {
                    const progress = Math.round((e.loaded / e.total) * 100);
                    this.showProgress(progress);
                    
                    if (this.onUploadProgress) {
                        this.onUploadProgress(progress);
                    }
                }
            });
            
            // Handle response
            xhr.addEventListener('load', () => {
                this.hideProgress();
                this.uploadArea.classList.remove('uploading');
                
                if (xhr.status === 200) {
                    try {
                        const response = JSON.parse(xhr.responseText);
                        DebugLogger.info('Upload successful:', response);
                        return response;
                    } catch (error) {
                        throw new Error('Invalid response format');
                    }
                } else {
                    throw new Error(`Upload failed: ${xhr.status} ${xhr.statusText}`);
                }
            });
            
            // Handle errors
            xhr.addEventListener('error', () => {
                this.hideProgress();
                this.uploadArea.classList.remove('uploading');
                throw new Error('Network error during upload');
            });
            
            // Send request
            xhr.open('POST', uploadUrl);
            xhr.send(formData);
            
        } catch (error) {
            this.hideProgress();
            this.uploadArea.classList.remove('uploading');
            throw error;
        }
    }
}

// Global file uploader instance
let fileUploader = null;

// Initialize file uploader when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    fileUploader = new FileUploader({
        onFileSelect: function(file) {
            console.log('File selected:', file.name);
        },
        onFileRemove: function() {
            console.log('File removed');
        },
        onUploadProgress: function(progress) {
            console.log('Upload progress:', progress + '%');
        }
    });
});

// Global functions for HTML onclick handlers
function removeFile() {
    if (fileUploader) {
        fileUploader.removeFile();
    }
}

function uploadFile(uploadUrl, additionalData) {
    if (fileUploader) {
        return fileUploader.uploadFile(uploadUrl, additionalData);
    }
    throw new Error('File uploader not initialized');
}

// Export for global access
window.FileUploader = FileUploader;
window.fileUploader = fileUploader;
window.removeFile = removeFile;
window.uploadFile = uploadFile;
