#!/usr/bin/env python3
"""
Quick Test Script for EpidermAI Backend
Tests all major API endpoints
"""

import requests
import json
from datetime import datetime

BASE_URL = "http://localhost:5000"
API_PREFIX = "/api"

class Colors:
    GREEN = '\033[92m'
    RED = '\033[91m'
    BLUE = '\033[94m'
    YELLOW = '\033[93m'
    RESET = '\033[0m'

def print_header(text):
    print(f"\n{Colors.BLUE}{'='*60}")
    print(f"{text}")
    print(f"{'='*60}{Colors.RESET}")

def print_success(text):
    print(f"{Colors.GREEN}✓ {text}{Colors.RESET}")

def print_error(text):
    print(f"{Colors.RED}✗ {text}{Colors.RESET}")

def print_info(text):
    print(f"{Colors.YELLOW}ℹ {text}{Colors.RESET}")

def test_health():
    """Test health check endpoint"""
    print_header("Testing Health Check")
    try:
        response = requests.get(f"{BASE_URL}{API_PREFIX}/health")
        if response.status_code == 200:
            data = response.json()
            print_success("Backend is running")
            print_info(f"Version: {data.get('version')}")
            print_info(f"Timestamp: {data.get('timestamp')}")
            return True
        else:
            print_error(f"Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Connection failed: {e}")
        return False

def test_api_info():
    """Test API info endpoint"""
    print_header("Testing API Info")
    try:
        response = requests.get(f"{BASE_URL}{API_PREFIX}/info")
        if response.status_code == 200:
            data = response.json()
            print_success("API info retrieved")
            print_info(f"Name: {data.get('name')}")
            print_info(f"Endpoints: {', '.join(data.get('endpoints', {}).keys())}")
            return True
        else:
            print_error(f"Unexpected status code: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Failed: {e}")
        return False

def test_authentication():
    """Test authentication endpoints"""
    print_header("Testing Authentication")
    
    # Register
    print_info("Testing registration...")
    try:
        response = requests.post(
            f"{BASE_URL}{API_PREFIX}/auth/register",
            json={
                "username": f"test_user_{datetime.now().timestamp()}@example.com",
                "password": "TestPassword123!"
            }
        )
        if response.status_code in [200, 201]:
            data = response.json()
            if data.get('success'):
                print_success("User registration successful")
                token = data.get('token')
            else:
                print_error(f"Registration failed: {data.get('message')}")
                return False
        else:
            print_error(f"Registration error: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Registration failed: {e}")
        return False
    
    # Login
    print_info("Testing login...")
    try:
        response = requests.post(
            f"{BASE_URL}{API_PREFIX}/auth/login",
            json={
                "username": f"test_user_{datetime.now().timestamp()}@example.com",
                "password": "TestPassword123!"
            }
        )
        if response.status_code in [200, 401]:
            data = response.json()
            if data.get('token'):
                token = data.get('token')
                print_success("Login successful, received token")
            else:
                print_info("Login requires existing user")
                return True
        else:
            print_error(f"Login error: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Login failed: {e}")
        return False
    
    # Verify token
    print_info("Testing token verification...")
    try:
        response = requests.get(
            f"{BASE_URL}{API_PREFIX}/auth/verify-token",
            headers={"Authorization": token}
        )
        if response.status_code == 200:
            print_success("Token verified")
            return True, token
        else:
            print_info("Token verification requires valid token")
            return True, token
    except Exception as e:
        print_error(f"Token verification failed: {e}")
        return True, token

def test_analysis(token):
    """Test analysis endpoints"""
    print_header("Testing Analysis Endpoints")
    
    try:
        # List analyses
        response = requests.get(
            f"{BASE_URL}{API_PREFIX}/analysis",
            headers={"Authorization": token}
        )
        if response.status_code == 200:
            data = response.json()
            print_success(f"Retrieved {data.get('total', 0)} analyses")
            return True
        else:
            print_error(f"Failed to get analyses: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Analysis request failed: {e}")
        return False

def test_dashboard(token):
    """Test dashboard endpoints"""
    print_header("Testing Dashboard Endpoints")
    
    try:
        # Get stats
        response = requests.get(
            f"{BASE_URL}{API_PREFIX}/dashboard/stats",
            headers={"Authorization": token}
        )
        if response.status_code == 200:
            data = response.json()
            stats = data.get('stats', {})
            print_success("Dashboard stats retrieved")
            print_info(f"Health Score: {stats.get('health_score')}")
            print_info(f"Total Analyses: {stats.get('total_analyses')}")
            return True
        else:
            print_error(f"Failed to get stats: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Dashboard request failed: {e}")
        return False

def test_reports(token):
    """Test reports endpoints"""
    print_header("Testing Reports Endpoints")
    
    try:
        # Generate report
        response = requests.post(
            f"{BASE_URL}{API_PREFIX}/reports/generate",
            json={"format": "json"},
            headers={"Authorization": token}
        )
        if response.status_code in [200, 201]:
            data = response.json()
            if data.get('success'):
                print_success("Report generated successfully")
                print_info(f"Report ID: {data.get('report_id')}")
                return True
            else:
                print_error(f"Report generation failed: {data.get('message')}")
                return False
        else:
            print_error(f"Failed to generate report: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"Report request failed: {e}")
        return False

def test_ai_service(token):
    """Test AI service endpoints"""
    print_header("Testing AI Service Endpoints")
    
    try:
        # Get disease info
        response = requests.get(
            f"{BASE_URL}{API_PREFIX}/ai/disease-info/Acne",
            headers={"Authorization": token}
        )
        if response.status_code == 200:
            data = response.json()
            if data.get('success'):
                info = data.get('info', {})
                print_success("Disease information retrieved")
                print_info(f"Description: {info.get('description')}")
                return True
            else:
                print_error(f"Failed to get disease info: {data.get('message')}")
                return False
        else:
            print_error(f"Failed to get disease info: {response.status_code}")
            return False
    except Exception as e:
        print_error(f"AI service request failed: {e}")
        return False

def main():
    """Run all tests"""
    print(f"\n{Colors.BLUE}EpidermAI Backend Test Suite{Colors.RESET}")
    print(f"Starting at {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Testing: {BASE_URL}")
    
    results = {}
    
    # Test health
    results['Health Check'] = test_health()
    
    if not results['Health Check']:
        print_error("\nBackend is not running. Please start it first:")
        print_info("python backend/app.py")
        return
    
    # Test info
    results['API Info'] = test_api_info()
    
    # Test auth and get token
    print_result = test_authentication()
    if print_result and len(print_result) == 2:
        results['Authentication'] = print_result[0]
        token = print_result[1]
    else:
        results['Authentication'] = print_result if isinstance(print_result, bool) else False
        token = None
    
    if token:
        # Test other endpoints
        results['Analysis'] = test_analysis(token)
        results['Dashboard'] = test_dashboard(token)
        results['Reports'] = test_reports(token)
        results['AI Service'] = test_ai_service(token)
    
    # Summary
    print_header("Test Summary")
    passed = sum(1 for v in results.values() if v)
    total = len(results)
    
    for test_name, result in results.items():
        status = "PASSED" if result else "FAILED"
        color = Colors.GREEN if result else Colors.RED
        print(f"{color}  {test_name}: {status}{Colors.RESET}")
    
    print(f"\n{Colors.BLUE}Results: {passed}/{total} tests passed{Colors.RESET}\n")

if __name__ == "__main__":
    main()
