"""
ML Model Integration for Flask Backend
Provides API endpoints for real-time skin analysis
"""

from flask import jsonify, request
from werkzeug.utils import secure_filename
import os
import base64
import io
from PIL import Image
import logging
from typing import Dict, Tuple
import traceback

from ml_model import SkinConditionModel, analyze_base64_image, analyze_uploaded_file

logger = logging.getLogger(__name__)

# Configuration
UPLOAD_FOLDER = 'uploads'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp', 'webp'}
MAX_FILE_SIZE = 50 * 1024 * 1024  # 50MB

# Ensure upload folder exists
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Initialize model
ml_model = SkinConditionModel()


def allowed_file(filename: str) -> bool:
    """Check if file extension is allowed"""
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS


def validate_image(image_path: str) -> Tuple[bool, str]:
    """Validate image file"""
    try:
        img = Image.open(image_path)
        img.verify()
        return True, "Valid image"
    except Exception as e:
        return False, f"Invalid image: {str(e)}"


class MLAnalysisAPI:
    """API Handler for ML Model Integration"""
    
    @staticmethod
    def analyze_uploaded_image(app) -> Dict:
        """
        Handle image upload and analysis
        
        Returns:
            JSON response with analysis results
        """
        try:
            # Check if file is in request
            if 'image' not in request.files:
                return {
                    'success': False,
                    'error': 'No image file provided',
                    'code': 'NO_FILE'
                }, 400
            
            file = request.files['image']
            
            # Check if file is selected
            if file.filename == '':
                return {
                    'success': False,
                    'error': 'No file selected',
                    'code': 'NO_SELECTION'
                }, 400
            
            # Validate file type
            if not allowed_file(file.filename):
                return {
                    'success': False,
                    'error': 'Invalid file type. Allowed: PNG, JPG, JPEG, GIF, BMP, WebP',
                    'code': 'INVALID_TYPE'
                }, 400
            
            # Save file temporarily
            filename = secure_filename(file.filename)
            filepath = os.path.join(UPLOAD_FOLDER, filename)
            file.save(filepath)
            
            # Validate image
            is_valid, validation_msg = validate_image(filepath)
            if not is_valid:
                os.remove(filepath)
                return {
                    'success': False,
                    'error': validation_msg,
                    'code': 'INVALID_IMAGE'
                }, 400
            
            # Analyze image
            logger.info(f"Analyzing uploaded image: {filename}")
            result = analyze_uploaded_file(filepath, ml_model)
            
            # Clean up
            os.remove(filepath)
            
            return {
                'success': True,
                'data': result,
                'timestamp': str(pd.Timestamp.now())
            }, 200
        
        except Exception as e:
            logger.error(f"Error in analyze_uploaded_image: {traceback.format_exc()}")
            return {
                'success': False,
                'error': 'Internal server error',
                'code': 'SERVER_ERROR',
                'details': str(e) if app.debug else None
            }, 500
    
    @staticmethod
    def analyze_base64_image(app) -> Dict:
        """
        Handle base64 encoded image analysis
        
        Expected JSON:
        {
            "image": "base64_encoded_image_string"
        }
        
        Returns:
            JSON response with analysis results
        """
        try:
            data = request.get_json()
            
            if not data or 'image' not in data:
                return {
                    'success': False,
                    'error': 'No image data provided',
                    'code': 'NO_DATA'
                }, 400
            
            image_data = data['image']
            
            # Validate base64
            if not isinstance(image_data, str) or len(image_data) == 0:
                return {
                    'success': False,
                    'error': 'Invalid image data format',
                    'code': 'INVALID_FORMAT'
                }, 400
            
            logger.info("Analyzing base64 encoded image")
            result = analyze_base64_image(image_data, ml_model)
            
            return {
                'success': True,
                'data': result,
                'timestamp': str(pd.Timestamp.now())
            }, 200
        
        except Exception as e:
            logger.error(f"Error in analyze_base64_image: {traceback.format_exc()}")
            return {
                'success': False,
                'error': 'Image analysis failed',
                'code': 'ANALYSIS_ERROR',
                'details': str(e) if app.debug else None
            }, 500
    
    @staticmethod
    def batch_analyze_images(app) -> Dict:
        """
        Handle batch analysis of multiple images
        
        Returns:
            JSON response with multiple analysis results
        """
        try:
            results = []
            
            if 'images' not in request.files:
                return {
                    'success': False,
                    'error': 'No images provided',
                    'code': 'NO_FILES'
                }, 400
            
            files = request.files.getlist('images')
            
            if len(files) == 0:
                return {
                    'success': False,
                    'error': 'No files selected',
                    'code': 'NO_SELECTION'
                }, 400
            
            for file in files:
                try:
                    if not allowed_file(file.filename):
                        results.append({
                            'filename': file.filename,
                            'success': False,
                            'error': 'Invalid file type'
                        })
                        continue
                    
                    filename = secure_filename(file.filename)
                    filepath = os.path.join(UPLOAD_FOLDER, filename)
                    file.save(filepath)
                    
                    # Validate and analyze
                    is_valid, _ = validate_image(filepath)
                    if not is_valid:
                        results.append({
                            'filename': file.filename,
                            'success': False,
                            'error': 'Invalid image file'
                        })
                    else:
                        analysis_result = analyze_uploaded_file(filepath, ml_model)
                        results.append({
                            'filename': file.filename,
                            'success': True,
                            'data': analysis_result
                        })
                    
                    os.remove(filepath)
                
                except Exception as e:
                    logger.error(f"Error processing file {file.filename}: {str(e)}")
                    results.append({
                        'filename': file.filename,
                        'success': False,
                        'error': str(e)
                    })
            
            return {
                'success': True,
                'results': results,
                'total': len(files),
                'successful': sum(1 for r in results if r.get('success')),
                'timestamp': str(pd.Timestamp.now())
            }, 200
        
        except Exception as e:
            logger.error(f"Error in batch_analyze_images: {traceback.format_exc()}")
            return {
                'success': False,
                'error': 'Batch analysis failed',
                'code': 'BATCH_ERROR',
                'details': str(e) if app.debug else None
            }, 500
    
    @staticmethod
    def get_model_info() -> Dict:
        """Get information about the ML model"""
        try:
            info = ml_model.get_model_info()
            return {
                'success': True,
                'data': info
            }, 200
        except Exception as e:
            logger.error(f"Error getting model info: {str(e)}")
            return {
                'success': False,
                'error': 'Failed to retrieve model information'
            }, 500
    
    @staticmethod
    def health_check() -> Dict:
        """Health check endpoint"""
        return {
            'success': True,
            'status': 'ML model API is running',
            'model_loaded': ml_model.model is not None,
            'tensorflow_available': ml_model.model is not None
        }, 200


def register_ml_routes(app):
    """Register ML API routes with Flask app"""
    
    @app.route('/api/ml/analyze-upload', methods=['POST'])
    def analyze_upload():
        """Analyze uploaded image"""
        result, status_code = MLAnalysisAPI.analyze_uploaded_image(app)
        return jsonify(result), status_code
    
    @app.route('/api/ml/analyze-base64', methods=['POST'])
    def analyze_base64():
        """Analyze base64 encoded image"""
        result, status_code = MLAnalysisAPI.analyze_base64_image(app)
        return jsonify(result), status_code
    
    @app.route('/api/ml/analyze-batch', methods=['POST'])
    def analyze_batch():
        """Analyze multiple images"""
        result, status_code = MLAnalysisAPI.batch_analyze_images(app)
        return jsonify(result), status_code
    
    @app.route('/api/ml/model-info', methods=['GET'])
    def model_info():
        """Get model information"""
        result, status_code = MLAnalysisAPI.get_model_info()
        return jsonify(result), status_code
    
    @app.route('/api/ml/health', methods=['GET'])
    def ml_health():
        """ML model health check"""
        result, status_code = MLAnalysisAPI.health_check()
        return jsonify(result), status_code
    
    logger.info("ML API routes registered successfully")


# Real-time Analysis WebSocket Support (Optional - for future enhancement)
class RealtimeAnalysisHandler:
    """Handler for real-time analysis via WebSocket"""
    
    @staticmethod
    def process_realtime_frame(frame_data: bytes) -> Dict:
        """
        Process video frame for real-time analysis
        
        Args:
            frame_data: Raw video frame data
            
        Returns:
            Analysis results for the frame
        """
        try:
            # Decode frame
            import numpy as np
            nparr = np.frombuffer(frame_data, np.uint8)
            import cv2
            frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            
            # Convert BGR to RGB
            frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            
            # Convert to PIL Image
            image = Image.fromarray(frame)
            
            # Analyze
            result = ml_model.predict(image)
            
            return result
        
        except Exception as e:
            logger.error(f"Error processing realtime frame: {str(e)}")
            raise


# Import pandas for timestamp (add to requirements.txt)
try:
    import pandas as pd
except ImportError:
    logger.warning("pandas not installed. Install with: pip install pandas")
    import datetime
    pd = type('pd', (), {'Timestamp': datetime.datetime})()
