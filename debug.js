/**
 * Debug Utilities for eDaftar Surat SKRP GET
 */

// Debug configuration
const DEBUG = {
    enabled: true,
    logLevel: 'info', // 'error', 'warn', 'info', 'debug'
    showAlerts: true
};

// Debug logger
const DebugLogger = {
    error: function(message, data = null) {
        if (DEBUG.enabled) {
            console.error(`[ERROR] ${message}`, data);
            if (DEBUG.showAlerts) {
                alert(`ERROR: ${message}`);
            }
        }
    },
    
    warn: function(message, data = null) {
        if (DEBUG.enabled && ['warn', 'info', 'debug'].includes(DEBUG.logLevel)) {
            console.warn(`[WARN] ${message}`, data);
        }
    },
    
    info: function(message, data = null) {
        if (DEBUG.enabled && ['info', 'debug'].includes(DEBUG.logLevel)) {
            console.info(`[INFO] ${message}`, data);
        }
    },
    
    debug: function(message, data = null) {
        if (DEBUG.enabled && DEBUG.logLevel === 'debug') {
            console.debug(`[DEBUG] ${message}`, data);
        }
    }
};

// Form validation debug
const FormDebug = {
    validateForm: function(formId) {
        const form = document.getElementById(formId);
        if (!form) {
            DebugLogger.error(`Form with ID '${formId}' not found`);
            return false;
        }
        
        const isValid = form.checkValidity();
        DebugLogger.info(`Form validation result: ${isValid}`);
        
        if (!isValid) {
            const invalidElements = form.querySelectorAll(':invalid');
            DebugLogger.warn(`Invalid elements found:`, invalidElements);
            
            invalidElements.forEach(element => {
                DebugLogger.debug(`Invalid element:`, {
                    name: element.name,
                    type: element.type,
                    value: element.value,
                    validationMessage: element.validationMessage
                });
            });
        }
        
        return isValid;
    },
    
    logFormData: function(formId) {
        const form = document.getElementById(formId);
        if (!form) return;
        
        const formData = new FormData(form);
        const data = {};
        
        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }
        
        DebugLogger.info(`Form data for ${formId}:`, data);
        return data;
    }
};

// API debug
const APIDebug = {
    logRequest: function(method, url, data = null) {
        DebugLogger.info(`API Request:`, {
            method,
            url,
            data: data instanceof FormData ? 'FormData' : data
        });
    },
    
    logResponse: function(response, data = null) {
        DebugLogger.info(`API Response:`, {
            status: response.status,
            statusText: response.statusText,
            ok: response.ok,
            data
        });
    },
    
    logError: function(error, context = '') {
        DebugLogger.error(`API Error ${context}:`, {
            message: error.message,
            stack: error.stack,
            name: error.name
        });
    }
};

// DOM debug
const DOMDebug = {
    checkElement: function(selector, context = '') {
        const element = document.querySelector(selector);
        if (!element) {
            DebugLogger.error(`Element not found: ${selector}`, context);
            return false;
        }
        DebugLogger.debug(`Element found: ${selector}`, element);
        return true;
    },
    
    checkElements: function(selectors) {
        const results = {};
        selectors.forEach(selector => {
            results[selector] = this.checkElement(selector);
        });
        DebugLogger.info('Element check results:', results);
        return results;
    }
};

// Modal debug
const ModalDebug = {
    checkModal: function(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) {
            DebugLogger.error(`Modal not found: ${modalId}`);
            return false;
        }
        
        const bootstrapModal = bootstrap.Modal.getInstance(modal);
        if (!bootstrapModal) {
            DebugLogger.warn(`Bootstrap modal instance not found for: ${modalId}`);
        }
        
        DebugLogger.debug(`Modal check for ${modalId}:`, {
            exists: !!modal,
            hasBootstrapInstance: !!bootstrapModal,
            isVisible: modal.classList.contains('show')
        });
        
        return true;
    }
};

// Application state debug
const StateDebug = {
    logCurrentState: function() {
        const state = {
            currentSuratType: window.currentSuratType,
            currentSuratId: window.currentSuratId,
            suratMasukData: window.suratMasukData ? window.suratMasukData.length : 0,
            suratKeluarData: window.suratKeluarData ? window.suratKeluarData.length : 0,
            userRole: document.getElementById('currentUserRole')?.textContent
        };
        
        DebugLogger.info('Current application state:', state);
        return state;
    }
};

// Error handler
const ErrorHandler = {
    setup: function() {
        window.addEventListener('error', function(event) {
            DebugLogger.error('Global error:', {
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                error: event.error
            });
        });
        
        window.addEventListener('unhandledrejection', function(event) {
            DebugLogger.error('Unhandled promise rejection:', {
                reason: event.reason
            });
        });
        
        DebugLogger.info('Error handlers setup complete');
    }
};

// Debug panel
const DebugPanel = {
    create: function() {
        if (!DEBUG.enabled) return;
        
        const panel = document.createElement('div');
        panel.id = 'debug-panel';
        panel.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: rgba(0,0,0,0.8);
            color: white;
            padding: 10px;
            border-radius: 5px;
            font-size: 12px;
            z-index: 9999;
            max-width: 300px;
        `;
        
        panel.innerHTML = `
            <div style="margin-bottom: 10px;">
                <strong>Debug Panel</strong>
                <button onclick="DebugPanel.toggle()" style="float: right; background: none; border: none; color: white; cursor: pointer;">×</button>
            </div>
            <div id="debug-content">
                <button onclick="StateDebug.logCurrentState()" style="margin: 2px; padding: 2px 5px; font-size: 10px;">Log State</button>
                <button onclick="FormDebug.validateForm('suratForm')" style="margin: 2px; padding: 2px 5px; font-size: 10px;">Validate Form</button>
                <button onclick="ModalDebug.checkModal('suratModal')" style="margin: 2px; padding: 2px 5px; font-size: 10px;">Check Modal</button>
                <button onclick="DOMDebug.checkElements(['#suratForm', '#suratModal', '#toast'])" style="margin: 2px; padding: 2px 5px; font-size: 10px;">Check Elements</button>
            </div>
        `;
        
        document.body.appendChild(panel);
        DebugLogger.info('Debug panel created');
    },
    
    toggle: function() {
        const panel = document.getElementById('debug-panel');
        if (panel) {
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        }
    }
};

// Initialize debug
function initDebug() {
    if (DEBUG.enabled) {
        ErrorHandler.setup();
        DebugPanel.create();
        DebugLogger.info('Debug system initialized');
    }
}

// Export debug utilities
window.DebugLogger = DebugLogger;
window.FormDebug = FormDebug;
window.APIDebug = APIDebug;
window.DOMDebug = DOMDebug;
window.ModalDebug = ModalDebug;
window.StateDebug = StateDebug;
window.DebugPanel = DebugPanel;
window.initDebug = initDebug;

// Auto-initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDebug);
} else {
    initDebug();
}
