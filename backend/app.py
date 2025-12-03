"""
EpidermAI Backend - Main Flask Application
Advanced AI-powered skin analysis and health tracking backend
"""

from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address
from dotenv import load_dotenv
import os
import logging
from datetime import datetime
import json

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)
CORS(app)

# Rate limiter
limiter = Limiter(
    app=app,
    key_func=get_remote_address,
    default_limits=["200 per day", "50 per hour"]
)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Import blueprints
from routes import auth, analysis, dashboard, reports, ai_service

# Register blueprints
app.register_blueprint(auth.bp)
app.register_blueprint(analysis.bp)
app.register_blueprint(dashboard.bp)
app.register_blueprint(reports.bp)
app.register_blueprint(ai_service.bp)

# Error handlers
@app.errorhandler(404)
def not_found(error):
    return jsonify({
        'success': False,
        'message': 'Endpoint not found',
        'error': str(error)
    }), 404

@app.errorhandler(500)
def internal_error(error):
    logger.error(f"Internal server error: {error}")
    return jsonify({
        'success': False,
        'message': 'Internal server error',
        'error': str(error)
    }), 500

@app.errorhandler(429)
def ratelimit_handler(e):
    return jsonify({
        'success': False,
        'message': 'Rate limit exceeded',
        'error': str(e.description)
    }), 429

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'success': True,
        'message': 'Backend is running',
        'timestamp': datetime.utcnow().isoformat(),
        'version': '1.0.0'
    }), 200

# Info endpoint
@app.route('/api/info', methods=['GET'])
def api_info():
    """API information endpoint"""
    return jsonify({
        'success': True,
        'name': 'EpidermAI Backend API',
        'version': '1.0.0',
        'description': 'Advanced AI-powered skin analysis and health tracking',
        'endpoints': {
            'auth': '/api/auth/*',
            'analysis': '/api/analysis/*',
            'dashboard': '/api/dashboard/*',
            'reports': '/api/reports/*',
            'ai': '/api/ai/*'
        }
    }), 200

# Root endpoint
@app.route('/', methods=['GET'])
def root():
    """Root endpoint"""
    return jsonify({
        'success': True,
        'message': 'Welcome to EpidermAI Backend API',
        'documentation': 'Visit /api/info for endpoint information'
    }), 200

if __name__ == '__main__':
    # Get configuration
    debug = os.getenv('FLASK_DEBUG', 'False') == 'True'
    host = os.getenv('FLASK_HOST', '0.0.0.0')
    port = int(os.getenv('FLASK_PORT', 5000))
    
    logger.info(f"Starting EpidermAI Backend on {host}:{port}")
    app.run(debug=debug, host=host, port=port)
