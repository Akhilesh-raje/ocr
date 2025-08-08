# AI Image Analysis & OCR Web Application

A comprehensive web application that combines **OCR (Optical Character Recognition)**, **Object Detection**, and **Image Analysis** using modern AI technologies. Built with Node.js, Tesseract.js, TensorFlow.js, and a beautiful responsive UI.

## 🚀 Features

### ✨ Core Capabilities
- **📝 Text Recognition (OCR)** - Extract text from images using Tesseract.js
- **👁️ Object Detection** - Identify objects using TensorFlow.js COCO-SSD model
- **🧠 Image Analysis** - Analyze image properties and generate descriptions
- **📊 Real-time Results** - Live progress tracking and detailed analysis reports
- **💾 Export Results** - Download analysis results as JSON files

### 🎨 User Experience
- **Modern UI/UX** - Beautiful, responsive design with smooth animations
- **Drag & Drop** - Easy file upload with drag and drop support
- **Progress Tracking** - Visual progress indicators for each analysis step
- **Error Handling** - Comprehensive error handling with user-friendly notifications
- **Mobile Responsive** - Works perfectly on desktop, tablet, and mobile devices

### 🔧 Technical Features
- **Fully Offline** - All processing happens locally, no external API dependencies
- **Multi-format Support** - JPG, PNG, GIF, BMP, TIFF image formats
- **File Size Validation** - 10MB file size limit with proper validation
- **Parallel Processing** - OCR, object detection, and analysis run simultaneously
- **Memory Efficient** - Automatic cleanup of temporary files and resources

## 🛠️ Technology Stack

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Multer** - File upload handling
- **Tesseract.js** - OCR engine
- **TensorFlow.js** - Machine learning framework
- **COCO-SSD** - Object detection model
- **Sharp** - Image processing

### Frontend
- **Vanilla JavaScript** - No framework dependencies
- **CSS3** - Modern styling with gradients and animations
- **Font Awesome** - Icon library
- **Google Fonts** - Typography

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ocr-image-analysis-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Production Build

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start production server**
   ```bash
   npm start
   ```

## 🎯 Usage Guide

### Step 1: Upload Image
- Drag and drop an image file onto the upload area
- Or click "Choose File" to browse and select an image
- Supported formats: JPG, PNG, GIF, BMP, TIFF (max 10MB)

### Step 2: Preview & Analyze
- Review the uploaded image preview
- Click "Analyze Image" to start the analysis process
- Watch the progress indicators as each step completes

### Step 3: View Results
- **OCR Results**: Extracted text from the image
- **Object Detection**: List of detected objects with confidence scores
- **Image Analysis**: Image properties and metadata
- **Summary**: Quick statistics and overview

### Step 4: Export (Optional)
- Click "Download Results" to save analysis as JSON file
- Use "Analyze Another Image" to process more files

## 📁 Project Structure

```
ocr-image-analysis-app/
├── public/                 # Frontend files
│   ├── index.html         # Main HTML page
│   ├── styles.css         # CSS styles
│   └── script.js          # Frontend JavaScript
├── uploads/               # Temporary file storage
├── server.js              # Express server
├── package.json           # Dependencies and scripts
└── README.md             # Documentation
```

## 🔌 API Endpoints

### POST `/api/analyze`
Upload and analyze an image file.

**Request:**
- Content-Type: `multipart/form-data`
- Body: `image` (file)

**Response:**
```json
{
  "success": true,
  "filename": "example.jpg",
  "timestamp": "2024-01-01T12:00:00.000Z",
  "ocr": {
    "success": true,
    "text": "Extracted text content...",
    "error": null
  },
  "objectDetection": {
    "success": true,
    "objects": [
      {
        "class": "person",
        "score": 0.95,
        "bbox": [x, y, width, height]
      }
    ],
    "error": null
  },
  "imageAnalysis": {
    "success": true,
    "analysis": {
      "caption": "Image description...",
      "format": "jpeg",
      "width": 1920,
      "height": 1080,
      "size": 1024000
    },
    "error": null
  }
}
```

### GET `/api/health`
Check server health and model status.

**Response:**
```json
{
  "status": "healthy",
  "models": {
    "cocoSsd": true
  }
}
```

## ⚙️ Configuration

### Environment Variables
- `PORT` - Server port (default: 3000)
- `NODE_ENV` - Environment mode (development/production)

### File Upload Settings
- Maximum file size: 10MB
- Allowed formats: JPG, PNG, GIF, BMP, TIFF
- Temporary storage: `./uploads/` directory

## 🚀 Performance Optimization

### Model Loading
- COCO-SSD model is loaded once at server startup
- Tesseract.js workers are created per request and cleaned up
- TensorFlow.js tensors are properly disposed to prevent memory leaks

### File Handling
- Automatic cleanup of uploaded files after processing
- Image preprocessing with Sharp for optimal performance
- Parallel processing of different analysis types

## 🔧 Customization

### Adding New Analysis Types
1. Create a new analysis function in `server.js`
2. Add the function to the parallel processing array
3. Update the frontend to display new results
4. Modify the response structure as needed

### Styling Customization
- Modify `public/styles.css` for visual changes
- Update color schemes, fonts, and layouts
- Add new animations and transitions

### Model Configuration
- Tesseract.js: Change language packs or OCR settings
- COCO-SSD: Adjust confidence thresholds
- Add new TensorFlow.js models for different tasks

## 🐛 Troubleshooting

### Common Issues

**1. Model Loading Fails**
- Ensure stable internet connection for initial model download
- Check available disk space for model storage
- Verify Node.js version compatibility

**2. File Upload Errors**
- Check file format and size limits
- Ensure uploads directory has write permissions
- Verify CORS settings if accessing from different domain

**3. Performance Issues**
- Reduce image resolution for faster processing
- Close other applications to free up memory
- Consider upgrading hardware for large-scale usage

### Debug Mode
Enable debug logging by setting `NODE_ENV=development` and check console output for detailed error information.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Tesseract.js](https://github.com/naptha/tesseract.js) - OCR engine
- [TensorFlow.js](https://tensorflow.org/js) - Machine learning framework
- [COCO-SSD](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd) - Object detection model
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Typography

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Check the troubleshooting section
- Review the API documentation

---

**Built with ❤️ using modern web technologies**
