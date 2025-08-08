// Global variables
let currentFile = null;
let analysisResults = null;

// DOM elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const previewSection = document.getElementById('previewSection');
const previewImage = document.getElementById('previewImage');
const analyzeBtn = document.getElementById('analyzeBtn');
const resultsSection = document.getElementById('resultsSection');
const loading = document.getElementById('loading');
const resultsContainer = document.getElementById('resultsContainer');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    checkServerHealth();
});

// Initialize all event listeners
function initializeEventListeners() {
    // File input change
    fileInput.addEventListener('change', handleFileSelect);
    
    // Drag and drop events
    uploadArea.addEventListener('dragover', handleDragOver);
    uploadArea.addEventListener('dragleave', handleDragLeave);
    uploadArea.addEventListener('drop', handleDrop);
    
    // Click to upload
    uploadArea.addEventListener('click', () => fileInput.click());
    
    // Analyze button
    analyzeBtn.addEventListener('click', analyzeImage);
}

// Check server health on load
async function checkServerHealth() {
    try {
        const response = await fetch('/api/health');
        const health = await response.json();
        
        if (!health.status === 'healthy') {
            showNotification('Server is not ready. Please try again later.', 'error');
        }
    } catch (error) {
        console.error('Health check failed:', error);
        showNotification('Cannot connect to server. Please check your connection.', 'error');
    }
}

// Handle file selection
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        processFile(file);
    }
}

// Handle drag over
function handleDragOver(event) {
    event.preventDefault();
    uploadArea.classList.add('dragover');
}

// Handle drag leave
function handleDragLeave(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
}

// Handle drop
function handleDrop(event) {
    event.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const files = event.dataTransfer.files;
    if (files.length > 0) {
        processFile(files[0]);
    }
}

// Process selected file
function processFile(file) {
    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/bmp', 'image/tiff'];
    if (!allowedTypes.includes(file.type)) {
        showNotification('Please select a valid image file (JPG, PNG, GIF, BMP, TIFF).', 'error');
        return;
    }
    
    // Validate file size (10MB limit)
    if (file.size > 10 * 1024 * 1024) {
        showNotification('File size must be less than 10MB.', 'error');
        return;
    }
    
    currentFile = file;
    displayPreview(file);
}

// Display image preview
function displayPreview(file) {
    const reader = new FileReader();
    reader.onload = function(e) {
        previewImage.src = e.target.result;
        previewSection.style.display = 'block';
        uploadArea.style.display = 'none';
        
        // Scroll to preview
        previewSection.scrollIntoView({ behavior: 'smooth' });
    };
    reader.readAsDataURL(file);
}

// Analyze the uploaded image
async function analyzeImage() {
    if (!currentFile) {
        showNotification('Please select an image first.', 'error');
        return;
    }
    
    // Show loading state
    showLoadingState();
    
    try {
        // Create FormData
        const formData = new FormData();
        formData.append('image', currentFile);
        
        // Check if text output is enabled
        const textOutputToggle = document.getElementById('textOutputToggle');
        const useTextOutput = textOutputToggle.checked;
        
        // Choose endpoint based on toggle
        const endpoint = useTextOutput ? '/api/analyze-text' : '/api/analyze';
        
        // Make API request
        const response = await fetch(endpoint, {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        if (useTextOutput) {
            // Handle text response
            const textResults = await response.text();
            displayTextResults(textResults);
        } else {
            // Handle JSON response
            const results = await response.json();
            analysisResults = results;
            displayResults(results);
        }
        
    } catch (error) {
        console.error('Analysis failed:', error);
        showNotification('Analysis failed. Please try again.', 'error');
        hideLoadingState();
    }
}

// Show loading state
function showLoadingState() {
    resultsSection.style.display = 'block';
    loading.style.display = 'block';
    resultsContainer.style.display = 'none';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth' });
    
    // Animate progress steps
    animateProgressSteps();
}

// Hide loading state
function hideLoadingState() {
    loading.style.display = 'none';
}

// Animate progress steps
function animateProgressSteps() {
    const steps = document.querySelectorAll('.step');
    let currentStep = 0;
    
    const interval = setInterval(() => {
        if (currentStep < steps.length) {
            steps[currentStep].classList.add('active');
            if (currentStep > 0) {
                steps[currentStep - 1].classList.remove('active');
                steps[currentStep - 1].classList.add('completed');
            }
            currentStep++;
        } else {
            clearInterval(interval);
        }
    }, 1000);
}

// Display analysis results
function displayResults(results) {
    hideLoadingState();
    resultsContainer.style.display = 'block';
    
    // Display OCR results
    displayOCRResults(results.ocr);
    
    // Display object detection results
    displayObjectDetectionResults(results.objectDetection);
    
    // Display image analysis results
    displayImageAnalysisResults(results.imageAnalysis);
    
    // Generate and display summary
    displaySummary(results);
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Display text results
function displayTextResults(textResults) {
    hideLoadingState();
    resultsContainer.style.display = 'block';
    
    // Create a simple text display
    resultsContainer.innerHTML = `
        <div class="text-results">
            <div class="text-results-header">
                <h3>Analysis Results (Text Format)</h3>
            </div>
            <div class="text-results-content">
                <pre>${textResults}</pre>
            </div>
        </div>
    `;
    
    // Scroll to results
    resultsContainer.scrollIntoView({ behavior: 'smooth' });
}

// Display OCR results
function displayOCRResults(ocrData) {
    const ocrStatus = document.getElementById('ocrStatus');
    const ocrText = document.getElementById('ocrText');
    
    if (ocrData.success) {
        ocrStatus.className = 'status-indicator success';
        ocrStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>Success</span>';
        
        if (ocrData.text && ocrData.text.trim()) {
            ocrText.textContent = ocrData.text;
        } else {
            ocrText.textContent = 'No text detected in the image.';
        }
    } else {
        ocrStatus.className = 'status-indicator error';
        ocrStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i><span>Failed</span>';
        ocrText.textContent = `Error: ${ocrData.error || 'Unknown error'}`;
    }
}

// Display object detection results
function displayObjectDetectionResults(objectData) {
    const objectStatus = document.getElementById('objectStatus');
    const objectsList = document.getElementById('objectsList');
    
    if (objectData.success) {
        objectStatus.className = 'status-indicator success';
        objectStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>Success</span>';
        
        if (objectData.objects && objectData.objects.length > 0) {
            objectsList.innerHTML = '';
            objectData.objects.forEach(obj => {
                const confidence = Math.round(obj.score * 100);
                const tag = document.createElement('div');
                tag.className = 'object-tag';
                tag.innerHTML = `
                    <span>${obj.class}</span>
                    <span class="confidence">${confidence}%</span>
                `;
                objectsList.appendChild(tag);
            });
        } else {
            objectsList.innerHTML = '<p>No objects detected in the image.</p>';
        }
    } else {
        objectStatus.className = 'status-indicator error';
        objectStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i><span>Failed</span>';
        objectsList.innerHTML = `<p>Error: ${objectData.error || 'Unknown error'}</p>`;
    }
}

// Display image analysis results
function displayImageAnalysisResults(analysisData) {
    const analysisStatus = document.getElementById('analysisStatus');
    const analysisContent = document.getElementById('analysisContent');
    
    if (analysisData.success) {
        analysisStatus.className = 'status-indicator success';
        analysisStatus.innerHTML = '<i class="fas fa-check-circle"></i><span>Success</span>';
        
        const analysis = analysisData.analysis;
        analysisContent.innerHTML = `
            <div class="analysis-item">
                <span class="analysis-label">Caption:</span>
                <span class="analysis-value">${analysis.caption}</span>
            </div>
            <div class="analysis-item">
                <span class="analysis-label">Format:</span>
                <span class="analysis-value">${analysis.format?.toUpperCase() || 'Unknown'}</span>
            </div>
            <div class="analysis-item">
                <span class="analysis-label">Dimensions:</span>
                <span class="analysis-value">${analysis.width || 'Unknown'} x ${analysis.height || 'Unknown'}</span>
            </div>
            <div class="analysis-item">
                <span class="analysis-label">File Size:</span>
                <span class="analysis-value">${formatFileSize(analysis.size)}</span>
            </div>
        `;
    } else {
        analysisStatus.className = 'status-indicator error';
        analysisStatus.innerHTML = '<i class="fas fa-exclamation-circle"></i><span>Failed</span>';
        analysisContent.innerHTML = `<p>Error: ${analysisData.error || 'Unknown error'}</p>`;
    }
}

// Display summary
function displaySummary(results) {
    const summaryGrid = document.getElementById('summaryGrid');
    
    const ocrWords = results.ocr.success && results.ocr.text ? 
        results.ocr.text.split(/\s+/).length : 0;
    
    const objectCount = results.objectDetection.success && results.objectDetection.objects ? 
        results.objectDetection.objects.length : 0;
    
    const analysisSuccess = results.imageAnalysis.success ? 1 : 0;
    
    summaryGrid.innerHTML = `
        <div class="summary-item">
            <div class="summary-number">${ocrWords}</div>
            <div class="summary-label">Words Detected</div>
        </div>
        <div class="summary-item">
            <div class="summary-number">${objectCount}</div>
            <div class="summary-label">Objects Found</div>
        </div>
        <div class="summary-item">
            <div class="summary-number">${analysisSuccess}</div>
            <div class="summary-label">Analysis Complete</div>
        </div>
    `;
}

// Format file size
function formatFileSize(bytes) {
    if (!bytes) return 'Unknown';
    
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
}

// Reset the application
function resetApp() {
    // Reset file input
    fileInput.value = '';
    currentFile = null;
    analysisResults = null;
    
    // Hide sections
    previewSection.style.display = 'none';
    resultsSection.style.display = 'none';
    
    // Show upload area
    uploadArea.style.display = 'block';
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Download results as JSON
function downloadResults() {
    if (!analysisResults) {
        showNotification('No results to download.', 'error');
        return;
    }
    
    const dataStr = JSON.stringify(analysisResults, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    
    const link = document.createElement('a');
    link.href = URL.createObjectURL(dataBlob);
    link.download = `analysis-results-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.json`;
    link.click();
    
    showNotification('Results downloaded successfully!', 'success');
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#e53e3e' : type === 'success' ? '#38a169' : '#667eea'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 400px;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        .notification-content {
            display: flex;
            align-items: center;
            gap: 10px;
            flex: 1;
        }
        .notification-close {
            background: none;
            border: none;
            color: white;
            cursor: pointer;
            padding: 5px;
            border-radius: 5px;
            transition: background 0.2s;
        }
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.2);
        }
    `;
    document.head.appendChild(style);
    
    // Add to page
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Get notification icon
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}

// Global functions for HTML onclick handlers
window.resetApp = resetApp;
window.downloadResults = downloadResults;
