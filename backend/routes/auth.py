"""
Authentication Routes - User login, registration, and token management
"""

from flask import Blueprint, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash
from functools import wraps
import jwt
import os
from datetime import datetime, timedelta

bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# Mock database (replace with real database in production)
users_db = {}
tokens_db = {}

SECRET_KEY = os.getenv('SECRET_KEY', 'your-secret-key-change-in-production')

def token_required(f):
    """Decorator to verify JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        
        if not token:
            return jsonify({
                'success': False,
                'message': 'Missing authentication token'
            }), 401
        
        try:
            # Remove 'Bearer ' prefix if present
            if token.startswith('Bearer '):
                token = token[7:]
            
            data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
            request.user_id = data.get('user_id')
            request.username = data.get('username')
        except jwt.ExpiredSignatureError:
            return jsonify({
                'success': False,
                'message': 'Token has expired'
            }), 401
        except jwt.InvalidTokenError:
            return jsonify({
                'success': False,
                'message': 'Invalid token'
            }), 401
        
        return f(*args, **kwargs)
    
    return decorated

@bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({
            'success': False,
            'message': 'Username and password required'
        }), 400
    
    username = data.get('username')
    password = data.get('password')
    email = data.get('email', '')
    
    # Check if user already exists
    if username in users_db:
        return jsonify({
            'success': False,
            'message': 'User already exists'
        }), 409
    
    # Hash password and store user
    hashed_password = generate_password_hash(password)
    users_db[username] = {
        'username': username,
        'password': hashed_password,
        'email': email,
        'created_at': datetime.utcnow().isoformat(),
        'analyses': [],
        'profile': {}
    }
    
    return jsonify({
        'success': True,
        'message': 'User registered successfully',
        'user': {
            'username': username,
            'email': email
        }
    }), 201

@bp.route('/login', methods=['POST'])
def login():
    """Login user and return JWT token"""
    data = request.get_json()
    
    if not data or not data.get('username') or not data.get('password'):
        return jsonify({
            'success': False,
            'message': 'Username and password required'
        }), 400
    
    username = data.get('username')
    password = data.get('password')
    
    # Check if user exists
    if username not in users_db:
        return jsonify({
            'success': False,
            'message': 'Invalid credentials'
        }), 401
    
    user = users_db[username]
    
    # Verify password
    if not check_password_hash(user['password'], password):
        return jsonify({
            'success': False,
            'message': 'Invalid credentials'
        }), 401
    
    # Generate JWT token
    token = jwt.encode({
        'user_id': username,
        'username': username,
        'exp': datetime.utcnow() + timedelta(hours=24)
    }, SECRET_KEY, algorithm='HS256')
    
    return jsonify({
        'success': True,
        'message': 'Login successful',
        'token': token,
        'user': {
            'username': username,
            'email': user.get('email', '')
        }
    }), 200

@bp.route('/logout', methods=['POST'])
@token_required
def logout():
    """Logout user (invalidate token)"""
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    tokens_db[token] = {'invalidated': True}
    
    return jsonify({
        'success': True,
        'message': 'Logout successful'
    }), 200

@bp.route('/profile', methods=['GET'])
@token_required
def get_profile():
    """Get user profile"""
    username = request.username
    
    if username not in users_db:
        return jsonify({
            'success': False,
            'message': 'User not found'
        }), 404
    
    user = users_db[username]
    
    return jsonify({
        'success': True,
        'user': {
            'username': user['username'],
            'email': user.get('email', ''),
            'created_at': user.get('created_at'),
            'profile': user.get('profile', {}),
            'analyses_count': len(user.get('analyses', []))
        }
    }), 200

@bp.route('/profile', methods=['PUT'])
@token_required
def update_profile():
    """Update user profile"""
    username = request.username
    data = request.get_json()
    
    if username not in users_db:
        return jsonify({
            'success': False,
            'message': 'User not found'
        }), 404
    
    user = users_db[username]
    
    # Update profile fields
    if 'email' in data:
        user['email'] = data['email']
    
    if 'profile' in data:
        user['profile'].update(data['profile'])
    
    return jsonify({
        'success': True,
        'message': 'Profile updated successfully',
        'user': {
            'username': user['username'],
            'email': user.get('email', ''),
            'profile': user.get('profile', {})
        }
    }), 200

@bp.route('/verify-token', methods=['GET'])
@token_required
def verify_token():
    """Verify if token is valid"""
    return jsonify({
        'success': True,
        'message': 'Token is valid',
        'user': request.username
    }), 200
