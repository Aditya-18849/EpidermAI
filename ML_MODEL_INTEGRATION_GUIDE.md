# EpidermAI Machine Learning Model Integration Guide

## Overview

This guide shows how to integrate the machine learning model with your web app for real-time skin condition analysis.

## Files Created

### 1. `backend/ml_model.py`
Core machine learning model for skin condition analysis. Contains:
- **SkinConditionModel**: Main class for predictions
- Image preprocessing and feature extraction
- Both deep learning (CNN) and rule-based analysis
- Support for multiple conditions: Acne, Eczema, Psoriasis, Melanoma, Dermatitis, Rosacea
- Real-time feature analysis and severity scoring

### 2. `backend/ml_integration.py`
Flask API integration layer. Provides:
- Image upload analysis endpoints
- Base64 image analysis
- Batch image processing
- Model information endpoints
- Real-time WebSocket support (framework included)

## Installation

### Step 1: Install Required Packages

```bash
cd backend
pip install tensorflow opencv-python scikit-learn pillow numpy pandas
```

### Step 2: Update Flask App

Add this to your `backend/app.py`:

```python
from ml_integration import register_ml_routes

# After creating Flask app
register_ml_routes(app)
```

Complete example:
```python
from flask import Flask
from ml_integration import register_ml_routes

app = Flask(__name__)

# Register ML API routes
register_ml_routes(app)

if __name__ == '__main__':
    app.run(debug=True)
```

## API Endpoints

### 1. Analyze Uploaded Image
```
POST /api/ml/analyze-upload
Content-Type: multipart/form-data

Body:
- image: <image_file>

Response:
{
    "success": true,
    "data": {
        "primary_condition": "Acne",
        "confidence": 0.85,
        "severity": 45,
        "all_predictions": [
            {
                "condition": "Acne",
                "confidence": 0.85,
                "severity": 45
            }
        ],
        "features": {
            "color_analysis": {...},
            "texture_analysis": {...},
            "edge_density": 0.15,
            "moisture_level": 65,
            "redness_index": 42
        },
        "recommendations": [
            "Use salicylic acid treatments",
            "Keep skin clean but avoid over-washing",
            ...
        ],
        "confidence_score": 85
    }
}
```

### 2. Analyze Base64 Image
```
POST /api/ml/analyze-base64
Content-Type: application/json

Body:
{
    "image": "iVBORw0KGgoAAAANSUhEUgAA..."
}

Response: Same as above
```

### 3. Batch Analyze Multiple Images
```
POST /api/ml/analyze-batch
Content-Type: multipart/form-data

Body:
- images: <image_file_1>
- images: <image_file_2>
- ...

Response:
{
    "success": true,
    "results": [
        {
            "filename": "image1.jpg",
            "success": true,
            "data": {...}
        },
        {
            "filename": "image2.jpg",
            "success": true,
            "data": {...}
        }
    ],
    "total": 2,
    "successful": 2
}
```

### 4. Get Model Information
```
GET /api/ml/model-info

Response:
{
    "success": true,
    "data": {
        "model_type": "Convolutional Neural Network (CNN)",
        "input_size": [224, 224],
        "num_classes": 7,
        "classes": ["Healthy Skin", "Acne", "Eczema", ...],
        "tensorflow_available": true,
        "model_loaded": true,
        "model_parameters": 1234567
    }
}
```

### 5. Health Check
```
GET /api/ml/health

Response:
{
    "success": true,
    "status": "ML model API is running",
    "model_loaded": true,
    "tensorflow_available": true
}
```

## Frontend Integration

### Example: React Component Using ML Model

```javascript
// src/components/MLAnalyzer.jsx
import React, { useState } from 'react'
import axios from 'axios'

export default function MLAnalyzer({ onAnalysisComplete }) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  const handleImageAnalysis = async (imageFile) => {
    setLoading(true)
    setError(null)

    try {
      // Create FormData for file upload
      const formData = new FormData()
      formData.append('image', imageFile)

      // Send to ML API
      const response = await axios.post(
        'http://localhost:5000/api/ml/analyze-upload',
        formData,
        {
          headers: { 'Content-Type': 'multipart/form-data' }
        }
      )

      if (response.data.success) {
        const analysis = response.data.data
        setResult(analysis)
        onAnalysisComplete(analysis)

        // Display results
        console.log('Condition:', analysis.primary_condition)
        console.log('Confidence:', analysis.confidence_score + '%')
        console.log('Severity:', analysis.severity)
        console.log('Recommendations:', analysis.recommendations)
      } else {
        setError(response.data.error)
      }
    } catch (err) {
      setError(err.message)
      console.error('Analysis error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageAnalysis(e.target.files[0])}
        disabled={loading}
      />
      {loading && <p>Analyzing image...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      {result && (
        <div>
          <h2>{result.primary_condition}</h2>
          <p>Confidence: {result.confidence_score.toFixed(2)}%</p>
          <p>Severity: {result.severity}/100</p>
          <h3>Recommendations:</h3>
          <ul>
            {result.recommendations.map((rec, i) => (
              <li key={i}>{rec}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
```

### Integration with CameraUpload Component

```javascript
// Modify your existing CameraUpload to use ML model

import MLAnalyzer from './MLAnalyzer'

export default function CameraUpload({ user, onAnalysisResult }) {
  const [analyzedData, setAnalyzedData] = useState(null)

  const handleMLAnalysisComplete = (mlResult) => {
    // Combine with your existing analysis
    const combinedResult = {
      ...mlResult,
      timestamp: new Date().toISOString(),
      userId: user.id
    }
    
    setAnalyzedData(combinedResult)
    onAnalysisResult(combinedResult)
  }

  return (
    <div>
      <MLAnalyzer onAnalysisComplete={handleMLAnalysisComplete} />
      {analyzedData && (
        <div>
          {/* Display analyzed data */}
        </div>
      )}
    </div>
  )
}
```

## Training Your Own Model

### Using Custom Dataset

```python
from ml_model import SkinConditionModel
import numpy as np

# Initialize model
model = SkinConditionModel()

# Prepare your data
training_images = np.array([...])  # Shape: (N, 224, 224, 3)
training_labels = np.array([...])  # Shape: (N, 7) - one-hot encoded

# Train
history = model.train(training_images, training_labels, epochs=50, batch_size=32)

# Save trained model
model.save_model('custom_skin_model.h5')

# Load for inference
trained_model = SkinConditionModel('custom_skin_model.h5')
result = trained_model.predict('image.jpg')
```

## Model Architecture

```
Input (224, 224, 3)
    ↓
Conv2D (32) + BatchNorm + Conv2D (32) + MaxPool + Dropout
    ↓
Conv2D (64) + BatchNorm + Conv2D (64) + MaxPool + Dropout
    ↓
Conv2D (128) + BatchNorm + Conv2D (128) + MaxPool + Dropout
    ↓
Flatten
    ↓
Dense (256) + Dropout
    ↓
Dense (128) + Dropout
    ↓
Dense (7) + Softmax
    ↓
Output (7 classes)
```

## Feature Extraction

The model extracts these features from images:

1. **Color Analysis**
   - Hue, Saturation, Value (HSV)
   - Redness Index

2. **Texture Properties**
   - Variance and roughness
   - Edge density

3. **Skin Conditions**
   - Moisture level
   - Redness index

## Production Deployment

### Requirements
- Add to `requirements.txt`:
```
tensorflow>=2.13.0
opencv-python>=4.8.0
scikit-learn>=1.3.0
pillow>=10.0.0
numpy>=1.24.0
pandas>=2.0.0
```

### Running in Production

```bash
# Use production WSGI server
pip install gunicorn

# Run with gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## Troubleshooting

### TensorFlow not found
```bash
pip install tensorflow
# or for GPU support
pip install tensorflow[and-cuda]
```

### Model taking too long
- The first prediction takes longer (model initialization)
- Subsequent predictions are faster
- Consider using GPU for faster inference

### Memory issues
- Reduce batch size in training
- Use model quantization for smaller file size
- Consider splitting large images

## Next Steps

1. **Train with your data**: Use your own dataset for better accuracy
2. **Real-time analysis**: Implement WebSocket for live video analysis
3. **Model optimization**: Quantize or compress model for mobile
4. **A/B testing**: Compare different model versions

## Support

For issues or questions:
- Check TensorFlow documentation: https://www.tensorflow.org
- Check OpenCV documentation: https://docs.opencv.org
- Review model code comments for implementation details
