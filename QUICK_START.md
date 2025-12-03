# Quick Reference - EpidermAI Backend

## 🚀 Start Backend in 3 Steps

```bash
# Step 1: Setup environment
cd backend
python -m venv venv
venv\Scripts\activate

# Step 2: Install dependencies
pip install -r requirements.txt

# Step 3: Run
python app.py
```

**Backend running at:** `http://localhost:5000`

## 📱 Frontend Connection

```javascript
import { apiClient } from '../utils/api.js';

// Login
await apiClient.login('user@example.com', 'password');

// Upload image
await apiClient.uploadImage(file);

// Get dashboard
await apiClient.getDashboardStats();
```

## 🔑 API Endpoints (35+)

### Auth (6)
```
POST   /api/auth/register           - Create account
POST   /api/auth/login              - Login (get token)
POST   /api/auth/logout             - Logout
GET    /api/auth/profile            - Get user profile
PUT    /api/auth/profile            - Update profile
GET    /api/auth/verify-token       - Check token
```

### Analysis (6)
```
POST   /api/analysis/upload         - Upload & analyze image
GET    /api/analysis                - List analyses
GET    /api/analysis/<id>           - Get result
DELETE /api/analysis/<id>           - Delete analysis
GET    /api/analysis/<id>/similar   - Similar analyses
GET    /api/analysis/statistics     - Stats
```

### Dashboard (6)
```
GET    /api/dashboard/stats         - User statistics
GET    /api/dashboard/trends        - 7-day/30-day trends
GET    /api/dashboard/health-score  - Health score (0-100)
GET    /api/dashboard/recommendations - Personalized tips
GET    /api/dashboard/summary       - Complete summary
GET    /api/dashboard/disease-breakdown - Disease dist.
```

### Reports (7)
```
POST   /api/reports/generate        - Generate report
GET    /api/reports/download/<id>   - Download file
GET    /api/reports                 - List reports
GET    /api/reports/<id>            - Get report
DELETE /api/reports/<id>            - Delete report
POST   /api/reports/export          - Export user data
POST   /api/reports/share           - Share with provider
```

### AI Service (6)
```
POST   /api/ai/analyze              - ML analysis
GET    /api/ai/disease-info/<disease> - Disease info
GET    /api/ai/recommendations/<disease> - Recommendations
GET    /api/ai/model-info           - Model metrics
POST   /api/ai/batch-analyze        - Batch processing
POST   /api/ai/compare-trends       - Trend comparison
```

### Utility (2)
```
GET    /api/health                  - Server status
GET    /api/info                    - API documentation
```

## 🔐 Authentication

### Get Token
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user@example.com","password":"pass"}'
```

### Use Token
```bash
curl http://localhost:5000/api/dashboard/stats \
  -H "Authorization: <TOKEN>"
```

## 🧪 Test Suite

```bash
# Run all tests
python backend/test_api.py

# Tests:
# ✓ Health check
# ✓ API info
# ✓ Authentication
# ✓ Analysis
# ✓ Dashboard
# ✓ Reports
# ✓ AI Service
```

## 📁 File Structure

```
backend/
├── app.py                    # Main Flask app
├── config.py               # Configuration
├── requirements.txt        # Dependencies
├── .env                    # Config (ready to use)
├── .env.example           # Config template
├── README.md              # Full documentation
├── test_api.py            # Test suite
└── routes/
    ├── auth.py            # 180 lines, 6 endpoints
    ├── analysis.py        # 220 lines, 6 endpoints
    ├── dashboard.py       # 200 lines, 6 endpoints
    ├── reports.py         # 200 lines, 7 endpoints
    └── ai_service.py      # 200 lines, 6 endpoints
```

## ⚙️ Configuration

### .env File
```
FLASK_ENV=development
FLASK_DEBUG=True
PORT=5000
SECRET_KEY=epidermaihealth-dev-secret-key-2024
CORS_ORIGINS=http://localhost:5173
JWT_EXPIRATION_HOURS=24
```

## 🎨 Frontend API Client

### Methods (30+)

**Authentication**
```javascript
apiClient.register(username, email, password)
apiClient.login(username, password)
apiClient.logout()
apiClient.getProfile()
apiClient.updateProfile(data)
apiClient.verifyToken()
```

**Analysis**
```javascript
apiClient.uploadImage(file)
apiClient.getAnalysis(id)
apiClient.listAnalyses()
apiClient.deleteAnalysis(id)
apiClient.getSimilarAnalyses(id)
apiClient.getAnalysisStatistics()
```

**Dashboard**
```javascript
apiClient.getDashboardStats()
apiClient.getTrends()
apiClient.getHealthScore()
apiClient.getRecommendations(disease)
apiClient.getDashboardSummary()
apiClient.getDiseaseBreakdown()
```

**Reports**
```javascript
apiClient.generateReport(format)
apiClient.downloadReport(id, format)
apiClient.listReports()
apiClient.deleteReport(id)
apiClient.exportData(format)
apiClient.shareReport(id, email)
```

**AI Service**
```javascript
apiClient.analyzeImage(base64, options)
apiClient.getDiseaseInfo(disease)
apiClient.getDiseaseRecommendations(disease)
apiClient.getModelInfo()
apiClient.batchAnalyze(images)
apiClient.compareTrends(days)
```

## 📊 Response Format

### Success (200)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error (400/401/404/500)
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed info"
}
```

## 🛠️ Troubleshooting

| Issue | Solution |
|-------|----------|
| Port 5000 in use | `netstat -ano \| findstr :5000` then kill process |
| Module not found | `pip install -r requirements.txt` |
| Token expired | Login again to get new token |
| CORS error | Check `CORS_ORIGINS` in .env |
| Import error | Ensure in backend folder, venv activated |

## 📈 Status

- **Backend**: ✅ Complete (35+ endpoints)
- **Frontend**: ✅ Complete (9 components, 8 languages)
- **Integration**: ✅ Ready (API client included)
- **Documentation**: ✅ Complete (4 guides)
- **Testing**: ✅ Ready (test suite included)

## 📚 Documentation

- `backend/README.md` - Complete backend docs
- `BACKEND_SETUP.md` - Integration guide
- `BACKEND_COMPLETE.md` - Summary
- `BACKEND_CHECKLIST.md` - File checklist
- This file - Quick reference

## 🎯 Next Steps

1. Start backend: `python backend/app.py`
2. Test API: `python backend/test_api.py`
3. Connect frontend using `apiClient` from `src/utils/api.js`
4. Deploy: Use Gunicorn + production config

## 💡 Tips

- **Development**: Run frontend and backend in separate terminals
- **Testing**: Use test_api.py before connecting frontend
- **Debugging**: Check browser Network tab + backend terminal
- **Security**: Change SECRET_KEY before production

---

## 🚀 You're Ready!

Everything is set up and ready to run. Start the backend and connect your React frontend!

```
Happy coding! 💻✨
```
