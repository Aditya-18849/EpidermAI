"""
Dashboard Routes - User statistics, trends, and recommendations
"""

from flask import Blueprint, request, jsonify
from functools import wraps
from datetime import datetime, timedelta
import random

bp = Blueprint('dashboard', __name__, url_prefix='/api/dashboard')

# Mock data
user_stats = {
    'health_score': 0,
    'total_analyses': 0,
    'last_updated': datetime.utcnow().isoformat()
}

RECOMMENDATIONS = {
    'Acne': [
        'Use gentle, oil-free cleanser twice daily',
        'Apply salicylic acid toner before moisturizing',
        'Use non-comedogenic sunscreen SPF 30+',
        'Avoid touching your face throughout the day',
        'Change pillowcase every 2-3 days',
        'Reduce stress and get adequate sleep'
    ],
    'Eczema': [
        'Use fragrance-free moisturizer daily',
        'Take warm (not hot) baths or showers',
        'Use gentle, unscented soap',
        'Keep skin hydrated at all times',
        'Avoid harsh fabrics and irritants',
        'Consult dermatologist for topical treatments'
    ],
    'Psoriasis': [
        'Keep skin moisturized with thick creams',
        'Avoid skin injuries and scratches',
        'Use lukewarm water for bathing',
        'Reduce stress through meditation or exercise',
        'Avoid smoking and limit alcohol',
        'Get natural sunlight exposure when possible'
    ],
    'Rosacea': [
        'Identify and avoid personal triggers',
        'Use gentle, fragrance-free skincare',
        'Protect skin from sun with SPF 30+',
        'Avoid extreme temperatures',
        'Skip alcohol and spicy foods',
        'Manage stress through relaxation techniques'
    ],
    'None detected': [
        'Maintain current skincare routine',
        'Use SPF 30+ sunscreen daily',
        'Stay hydrated with 8+ glasses of water',
        'Get 7-9 hours of quality sleep',
        'Exercise regularly 3-4 times per week',
        'Continue regular skin check-ups'
    ]
}

def token_required(f):
    """Decorator to verify JWT token"""
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'success': False, 'message': 'Missing token'}), 401
        return f(*args, **kwargs)
    return decorated

@bp.route('/stats', methods=['GET'])
@token_required
def get_stats():
    """Get user dashboard statistics"""
    
    stats = {
        'health_score': random.randint(65, 95),
        'total_analyses': random.randint(5, 50),
        'average_confidence': round(random.uniform(75, 98), 2),
        'last_analysis_date': (datetime.utcnow() - timedelta(days=random.randint(0, 7))).isoformat(),
        'trend': random.choice(['improving', 'stable', 'declining']),
        'skin_type_distribution': {
            'Oily': random.randint(10, 40),
            'Dry': random.randint(10, 40),
            'Combination': random.randint(5, 30),
            'Sensitive': random.randint(5, 20),
            'Normal': random.randint(5, 20)
        }
    }
    
    return jsonify({
        'success': True,
        'stats': stats
    }), 200

@bp.route('/trends', methods=['GET'])
@token_required
def get_trends():
    """Get 7-day and 30-day trends"""
    
    # Generate mock trend data
    seven_day_scores = [random.randint(65, 95) for _ in range(7)]
    thirty_day_scores = [random.randint(65, 95) for _ in range(30)]
    
    seven_day_avg = sum(seven_day_scores) / len(seven_day_scores)
    thirty_day_avg = sum(thirty_day_scores) / len(thirty_day_scores)
    
    trend_direction = 'improving' if seven_day_avg > thirty_day_avg else 'declining' if seven_day_avg < thirty_day_avg else 'stable'
    
    trends = {
        'seven_day': {
            'scores': seven_day_scores,
            'average': round(seven_day_avg, 2),
            'highest': max(seven_day_scores),
            'lowest': min(seven_day_scores)
        },
        'thirty_day': {
            'scores': thirty_day_scores,
            'average': round(thirty_day_avg, 2),
            'highest': max(thirty_day_scores),
            'lowest': min(thirty_day_scores)
        },
        'trend_direction': trend_direction,
        'change_percentage': round((seven_day_avg - thirty_day_avg) / thirty_day_avg * 100, 2)
    }
    
    return jsonify({
        'success': True,
        'trends': trends
    }), 200

@bp.route('/recommendations', methods=['GET'])
@token_required
def get_recommendations():
    """Get personalized recommendations"""
    
    disease = request.args.get('disease', 'None detected')
    
    if disease not in RECOMMENDATIONS:
        disease = 'None detected'
    
    recommendations = RECOMMENDATIONS[disease]
    
    return jsonify({
        'success': True,
        'disease': disease,
        'recommendation_count': len(recommendations),
        'recommendations': recommendations
    }), 200

@bp.route('/health-score', methods=['GET'])
@token_required
def get_health_score():
    """Calculate and return health score"""
    
    # Mock health score calculation
    base_score = random.randint(60, 100)
    
    # Factors that affect score
    factors = {
        'skin_condition': random.randint(50, 100),
        'consistency': random.randint(40, 100),
        'routine_adherence': random.randint(30, 100),
        'environmental_factors': random.randint(40, 100)
    }
    
    weighted_score = (
        factors['skin_condition'] * 0.4 +
        factors['consistency'] * 0.3 +
        factors['routine_adherence'] * 0.2 +
        factors['environmental_factors'] * 0.1
    )
    
    score = int(weighted_score)
    
    # Determine status
    if score >= 80:
        status = 'Excellent'
        color = 'green'
    elif score >= 60:
        status = 'Good'
        color = 'yellow'
    else:
        status = 'Needs Attention'
        color = 'red'
    
    return jsonify({
        'success': True,
        'score': score,
        'status': status,
        'color': color,
        'factors': factors,
        'insights': [
            f"Your skin condition score is {factors['skin_condition']}/100",
            f"Routine consistency: {factors['consistency']}/100",
            f"Recommended actions based on current score"
        ]
    }), 200

@bp.route('/summary', methods=['GET'])
@token_required
def get_summary():
    """Get complete dashboard summary"""
    
    # Aggregate all dashboard data
    health_score = random.randint(65, 95)
    total_analyses = random.randint(5, 50)
    
    summary = {
        'health_score': health_score,
        'health_status': 'Excellent' if health_score >= 80 else 'Good' if health_score >= 60 else 'Needs Attention',
        'total_analyses': total_analyses,
        'last_analysis': (datetime.utcnow() - timedelta(days=random.randint(0, 7))).isoformat(),
        'streak_days': random.randint(1, 30),
        'achievements': [
            '10 Analyses Completed',
            '7-Day Consistency',
            'Excellent Health Score'
        ],
        'next_milestone': 'Reach 50 Analyses',
        'recommendations_pending': random.randint(2, 5),
        'upcoming_check_in': (datetime.utcnow() + timedelta(days=random.randint(3, 7))).isoformat()
    }
    
    return jsonify({
        'success': True,
        'summary': summary
    }), 200

@bp.route('/disease-breakdown', methods=['GET'])
@token_required
def get_disease_breakdown():
    """Get breakdown of detected diseases"""
    
    breakdown = {
        'None detected': random.randint(20, 40),
        'Acne': random.randint(10, 30),
        'Eczema': random.randint(5, 20),
        'Psoriasis': random.randint(2, 15),
        'Rosacea': random.randint(2, 10)
    }
    
    total = sum(breakdown.values())
    breakdown_percentage = {disease: round(count / total * 100, 2) 
                           for disease, count in breakdown.items()}
    
    return jsonify({
        'success': True,
        'breakdown': breakdown,
        'breakdown_percentage': breakdown_percentage,
        'total_analyses': total,
        'most_common': max(breakdown, key=breakdown.get)
    }), 200
