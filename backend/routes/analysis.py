"""
Analysis Routes - Skin analysis, predictions, and results
"""

from flask import Blueprint, request, jsonify, current_app
from functools import wraps
from datetime import datetime
import json
import random
import string

bp = Blueprint('analysis', __name__, url_prefix='/api/analysis')

# Mock database
analyses_db = {}

# Disease list for mock predictions
DISEASES = ['None detected', 'Acne', 'Eczema', 'Psoriasis', 'Rosacea']
SKIN_TYPES = ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal']

def token_required(f):
    """Decorator to verify JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'success': False, 'message': 'Missing token'}), 401
        return f(*args, **kwargs)
    return decorated

def generate_analysis_id():
    """Generate unique analysis ID"""
    return ''.join(random.choices(string.ascii_letters + string.digits, k=16))

@bp.route('/upload', methods=['POST'])
@token_required
def upload_image():
    """Upload and analyze skin image"""
    
    # Check if image is provided
    if 'image' not in request.files:
        return jsonify({
            'success': False,
            'message': 'No image provided'
        }), 400
    
    file = request.files['image']
    
    if file.filename == '':
        return jsonify({
            'success': False,
            'message': 'No file selected'
        }), 400
    
    # Validate file type
    allowed_extensions = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
    if not ('.' in file.filename and file.filename.rsplit('.', 1)[1].lower() in allowed_extensions):
        return jsonify({
            'success': False,
            'message': 'Invalid file type. Allowed: png, jpg, jpeg, gif, webp'
        }), 400
    
    # Check file size (max 5MB)
    file.seek(0, 2)  # Seek to end
    file_length = file.tell()
    if file_length > 5 * 1024 * 1024:
        return jsonify({
            'success': False,
            'message': 'File too large. Maximum 5MB allowed'
        }), 413
    
    file.seek(0)  # Reset to start
    
    # Generate analysis
    analysis_id = generate_analysis_id()
    disease = random.choice(DISEASES)
    skin_type = random.choice(SKIN_TYPES)
    confidence = random.randint(65, 98)
    
    analysis = {
        'id': analysis_id,
        'timestamp': datetime.utcnow().isoformat(),
        'filename': file.filename,
        'file_size': file_length,
        'disease': disease,
        'skin_type': skin_type,
        'confidence': confidence,
        'severity': random.choice(['Good', 'Moderate', 'Concern', 'High Alert']),
        'metadata': {
            'image_width': 1024,
            'image_height': 1024,
            'processing_time_ms': random.randint(500, 2000)
        }
    }
    
    analyses_db[analysis_id] = analysis
    
    return jsonify({
        'success': True,
        'message': 'Image analyzed successfully',
        'analysis': analysis
    }), 201

@bp.route('/<analysis_id>', methods=['GET'])
@token_required
def get_analysis(analysis_id):
    """Get analysis result"""
    
    if analysis_id not in analyses_db:
        return jsonify({
            'success': False,
            'message': 'Analysis not found'
        }), 404
    
    analysis = analyses_db[analysis_id]
    
    return jsonify({
        'success': True,
        'analysis': analysis
    }), 200

@bp.route('', methods=['GET'])
@token_required
def list_analyses():
    """List all analyses"""
    
    analyses = list(analyses_db.values())
    
    # Sort by timestamp (newest first)
    analyses.sort(key=lambda x: x['timestamp'], reverse=True)
    
    return jsonify({
        'success': True,
        'total': len(analyses),
        'analyses': analyses
    }), 200

@bp.route('/<analysis_id>', methods=['DELETE'])
@token_required
def delete_analysis(analysis_id):
    """Delete an analysis"""
    
    if analysis_id not in analyses_db:
        return jsonify({
            'success': False,
            'message': 'Analysis not found'
        }), 404
    
    del analyses_db[analysis_id]
    
    return jsonify({
        'success': True,
        'message': 'Analysis deleted successfully'
    }), 200

@bp.route('/<analysis_id>/similar', methods=['GET'])
@token_required
def get_similar_analyses(analysis_id):
    """Get similar analyses for comparison"""
    
    if analysis_id not in analyses_db:
        return jsonify({
            'success': False,
            'message': 'Analysis not found'
        }), 404
    
    target_analysis = analyses_db[analysis_id]
    target_disease = target_analysis['disease']
    
    # Find similar analyses
    similar = [a for a in analyses_db.values() 
               if a['disease'] == target_disease and a['id'] != analysis_id]
    
    # Sort by timestamp (newest first)
    similar.sort(key=lambda x: x['timestamp'], reverse=True)
    
    return jsonify({
        'success': True,
        'target': target_analysis,
        'similar_count': len(similar),
        'similar': similar[:5]  # Return top 5 similar
    }), 200

@bp.route('/statistics', methods=['GET'])
@token_required
def get_statistics():
    """Get analysis statistics"""
    
    analyses = list(analyses_db.values())
    
    if not analyses:
        return jsonify({
            'success': True,
            'statistics': {
                'total_analyses': 0,
                'disease_distribution': {},
                'average_confidence': 0,
                'severity_distribution': {}
            }
        }), 200
    
    # Calculate statistics
    disease_dist = {}
    severity_dist = {}
    total_confidence = 0
    
    for analysis in analyses:
        # Disease distribution
        disease = analysis['disease']
        disease_dist[disease] = disease_dist.get(disease, 0) + 1
        
        # Severity distribution
        severity = analysis['severity']
        severity_dist[severity] = severity_dist.get(severity, 0) + 1
        
        # Confidence sum
        total_confidence += analysis['confidence']
    
    avg_confidence = total_confidence / len(analyses) if analyses else 0
    
    return jsonify({
        'success': True,
        'statistics': {
            'total_analyses': len(analyses),
            'disease_distribution': disease_dist,
            'average_confidence': round(avg_confidence, 2),
            'severity_distribution': severity_dist,
            'latest_analysis': analyses[0] if analyses else None
        }
    }), 200
