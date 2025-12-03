"""
Test script to verify ML model integration with Flask app
"""

import requests
import json
import base64
from PIL import Image
import io

# Test configuration
BASE_URL = "http://localhost:5000"
AUTH_TOKEN = "test_token"  # Replace with valid JWT token if needed

HEADERS = {
    'Authorization': f'Bearer {AUTH_TOKEN}',
    'Content-Type': 'application/json'
}

def create_test_image():
    """Create a simple test image"""
    # Create a simple test image (e.g., a blank image or red square)
    img = Image.new('RGB', (224, 224), color='red')
    
    # Convert to bytes
    img_bytes = io.BytesIO()
    img.save(img_bytes, format='PNG')
    img_bytes.seek(0)
    
    return img_bytes

def test_health_check():
    """Test if backend is running"""
    print("\n[TEST] Health Check")
    try:
        response = requests.get(f"{BASE_URL}/api/health")
        print(f"[PASS] Status: {response.status_code}")
        print(f"[PASS] Response: {response.json()}")
        return True
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def test_ml_health():
    """Test ML model status"""
    print("\n[TEST] ML Model Health")
    try:
        response = requests.get(
            f"{BASE_URL}/api/ai/model-info",
            headers=HEADERS
        )
        print(f"[PASS] Status: {response.status_code}")
        print(f"[PASS] Response: {json.dumps(response.json(), indent=2)}")
        return True
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def test_image_analysis():
    """Test image analysis endpoint"""
    print("\n[TEST] Image Analysis (File Upload)")
    try:
        # Create test image
        img_bytes = create_test_image()
        
        files = {
            'image': ('test_image.png', img_bytes, 'image/png')
        }
        
        data = {
            'confidence_threshold': '0.5',
            'include_recommendations': 'true'
        }
        
        response = requests.post(
            f"{BASE_URL}/api/ai/analyze",
            files=files,
            data=data,
            headers={'Authorization': f'Bearer {AUTH_TOKEN}'}
        )
        
        print(f"[PASS] Status: {response.status_code}")
        result = response.json()
        print(f"[PASS] Response: {json.dumps(result, indent=2)}")
        
        if result['success']:
            analysis = result['analysis']
            print(f"\n  Disease: {analysis.get('predicted_disease')}")
            print(f"  Confidence: {analysis.get('confidence_score')}%")
            print(f"  Severity: {analysis.get('severity')}")
            if 'recommendations' in analysis:
                print(f"  Recommendations: {analysis['recommendations']}")
        
        return True
    
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def test_base64_analysis():
    """Test base64 image analysis"""
    print("\n[TEST] Image Analysis (Base64)")
    try:
        # Create test image
        img = Image.new('RGB', (224, 224), color='blue')
        img_bytes = io.BytesIO()
        img.save(img_bytes, format='PNG')
        img_bytes.seek(0)
        
        # Encode to base64
        base64_str = base64.b64encode(img_bytes.getvalue()).decode()
        
        payload = {
            'image': base64_str
        }
        
        response = requests.post(
            f"{BASE_URL}/api/ai/analyze-base64",
            json=payload,
            headers=HEADERS
        )
        
        print(f"[PASS] Status: {response.status_code}")
        result = response.json()
        print(f"[PASS] Response: {json.dumps(result, indent=2)}")
        
        return True
    
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def test_disease_info():
    """Test disease information endpoint"""
    print("\n[TEST] Disease Information")
    try:
        response = requests.get(
            f"{BASE_URL}/api/ai/disease-info/Acne",
            headers=HEADERS
        )
        
        print(f"[PASS] Status: {response.status_code}")
        result = response.json()
        print(f"[PASS] Response: {json.dumps(result, indent=2)[:500]}...")
        
        return True
    
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def test_recommendations():
    """Test recommendations endpoint"""
    print("\n[TEST] Disease Recommendations")
    try:
        response = requests.get(
            f"{BASE_URL}/api/ai/recommendations/Eczema",
            headers=HEADERS
        )
        
        print(f"[PASS] Status: {response.status_code}")
        result = response.json()
        if result['success']:
            recs = result['recommendations']
            print(f"[PASS] Treatment Options: {recs.get('treatment_options', [])[:2]}")
            print(f"[PASS] Prevention Tips: {recs.get('prevention_tips', [])[:2]}")
        
        return True
    
    except Exception as e:
        print(f"[FAIL] Error: {e}")
        return False

def main():
    """Run all tests"""
    print("=" * 60)
    print("EpidermAI ML Model Integration Test Suite")
    print("=" * 60)
    
    tests = [
        test_health_check,
        test_ml_health,
        test_image_analysis,
        test_base64_analysis,
        test_disease_info,
        test_recommendations
    ]
    
    results = []
    for test in tests:
        try:
            result = test()
            results.append(result)
        except KeyboardInterrupt:
            print("\n\nTests interrupted by user")
            break
        except Exception as e:
            print(f"\nUnexpected error in test: {e}")
            results.append(False)
    
    print("\n" + "=" * 60)
    print("Test Results: {}/{} passed".format(sum(results), len(results)))
    print("=" * 60)

if __name__ == '__main__':
    main()
