# EpidermAI Backend API

Advanced AI-powered skin analysis and health tracking backend built with Flask.

## Project Structure

```
backend/
├── app.py                 # Main Flask application
├── config.py             # Configuration management
├── requirements.txt      # Python dependencies
├── .env.example         # Environment variables template
├── routes/
│   ├── __init__.py
│   ├── auth.py          # Authentication & user management
│   ├── analysis.py      # Image analysis endpoints
│   ├── dashboard.py     # User statistics & trends
│   ├── reports.py       # Report generation & export
│   └── ai_service.py    # ML model integration
├── models/              # Database models (coming soon)
├── tests/               # Test suite (coming soon)
└── logs/                # Application logs
```

## Features

### Authentication Module
- User registration with email validation
- JWT-based authentication (24-hour tokens)
- Password hashing with Werkzeug security
- Profile management and updates
- Token verification and logout

### Analysis Module
- Image upload and processing
- Skin disease prediction (Acne, Eczema, Psoriasis, Rosacea)
- Confidence scoring and severity assessment
- Analysis history with pagination
- Similar analysis comparison

### Dashboard Module
- User health score calculation
- 7-day and 30-day trend analysis
- Disease distribution statistics
- Personalized recommendations
- Achievement tracking

### Reports Module
- Report generation (JSON, Text, PDF)
- Data export for healthcare providers
- Report sharing with secure access tokens
- Archive management

### AI Service Module
- Image analysis with ML model
- Disease information database
- Treatment recommendations
- Batch analysis support
- Model performance metrics

## Setup Instructions

### 1. Prerequisites
- Python 3.8 or higher
- pip (Python package manager)
- Virtual environment (recommended)

### 2. Create Virtual Environment

```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Environment Configuration

```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
# Change SECRET_KEY to a secure random string
# Update CORS_ORIGINS if needed
# Set DATABASE_URL if using production database
```

### 5. Run the Development Server

```bash
python app.py
```

The backend will start on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health` - Server health status
- **GET** `/api/info` - API information and endpoints

### Authentication (`/api/auth`)
- **POST** `/register` - User registration
- **POST** `/login` - User login (returns JWT token)
- **POST** `/logout` - Logout and invalidate token
- **GET** `/profile` - Get user profile
- **PUT** `/profile` - Update user profile
- **GET** `/verify-token` - Verify JWT token

### Analysis (`/api/analysis`)
- **POST** `/upload` - Upload and analyze image
- **GET** `/<analysis_id>` - Get specific analysis result
- **GET** `` - List all analyses
- **DELETE** `/<analysis_id>` - Delete analysis
- **GET** `/<analysis_id>/similar` - Get similar analyses
- **GET** `/statistics` - Get analysis statistics

### Dashboard (`/api/dashboard`)
- **GET** `/stats` - User statistics
- **GET** `/trends` - 7-day and 30-day trends
- **GET** `/recommendations` - Personalized recommendations
- **GET** `/health-score` - Calculate health score
- **GET** `/summary` - Complete dashboard summary
- **GET** `/disease-breakdown` - Disease distribution

### Reports (`/api/reports`)
- **POST** `/generate` - Generate new report
- **GET** `/download/<report_id>` - Download report
- **GET** `` - List all reports
- **GET** `/<report_id>` - Get report details
- **DELETE** `/<report_id>` - Delete report
- **POST** `/export` - Export user data
- **POST** `/share` - Share report with provider

### AI Service (`/api/ai`)
- **POST** `/analyze` - Analyze image with ML model
- **GET** `/disease-info/<disease>` - Get disease information
- **GET** `/recommendations/<disease>` - Get recommendations
- **GET** `/model-info` - Get model information
- **POST** `/batch-analyze` - Batch analyze multiple images
- **POST** `/compare-trends` - Compare disease trends

## Authentication

All endpoints (except `/api/health`, `/api/info`, `/api/auth/register`, `/api/auth/login`) require JWT authentication.

Include the token in the Authorization header:
```
Authorization: <JWT_TOKEN>
```

### Example Login Flow

1. **Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user@example.com","password":"password123"}'
```

2. **Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user@example.com","password":"password123"}'
```

3. **Use Token**
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: <JWT_TOKEN>"
```

## Rate Limiting

- **Daily limit**: 200 requests per day
- **Hourly limit**: 50 requests per hour

Rate limits are configurable via environment variables:
- `RATE_LIMIT_PER_DAY`
- `RATE_LIMIT_PER_HOUR`

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error information"
}
```

### Common Status Codes
- **200** - Success
- **201** - Created
- **400** - Bad Request
- **401** - Unauthorized
- **404** - Not Found
- **409** - Conflict (e.g., user already exists)
- **413** - Payload Too Large
- **429** - Rate Limit Exceeded
- **500** - Internal Server Error

## Development

### Running Tests
```bash
pytest tests/
```

### Code Quality
```bash
# Linting
flake8 .

# Formatting
black .
```

### Database Migration
For production deployment with SQLAlchemy:
```bash
# Create migrations
flask db init
flask db migrate -m "Initial migration"
flask db upgrade
```

## Deployment

### Using Gunicorn
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Using Docker
```bash
# Build image
docker build -t epidermaihealth-backend .

# Run container
docker run -p 5000:5000 epidermaihealth-backend
```

### Production Checklist
- [ ] Set `FLASK_ENV=production`
- [ ] Generate strong `SECRET_KEY`
- [ ] Configure production database
- [ ] Set up HTTPS/SSL
- [ ] Configure CORS origins properly
- [ ] Set up monitoring and logging
- [ ] Enable rate limiting
- [ ] Set up backup strategy
- [ ] Configure authentication tokens
- [ ] Set environment variables securely

## Security Considerations

1. **Never commit `.env` file** - Use `.env.example` template
2. **Use HTTPS in production** - Set `SESSION_COOKIE_SECURE=True`
3. **Rotate SECRET_KEY regularly**
4. **Validate all file uploads**
5. **Implement CSRF protection for production**
6. **Use strong password hashing**
7. **Keep dependencies updated**
8. **Regular security audits**

## Frontend Integration

The frontend (React app on localhost:5173) connects to this backend via API calls.

### Key Integration Points

1. **Authentication**: Frontend sends credentials and receives JWT token
2. **Image Upload**: Frontend sends image data to `/api/analysis/upload`
3. **Dashboard**: Frontend fetches statistics from `/api/dashboard/*`
4. **Reports**: Frontend downloads reports from `/api/reports/download/*`

## Troubleshooting

### Port Already in Use
```bash
# Find process using port 5000
netstat -ano | findstr :5000  # Windows
lsof -i :5000                  # macOS/Linux

# Kill process or change PORT in .env
```

### CORS Issues
- Verify `CORS_ORIGINS` in `.env` matches frontend URL
- Check browser console for CORS error details
- Ensure credentials are properly configured

### JWT Token Errors
- Verify token hasn't expired (24-hour expiration)
- Check `SECRET_KEY` matches across requests
- Ensure token is in Authorization header correctly

## Contributing

1. Create feature branch: `git checkout -b feature/new-feature`
2. Make changes and test
3. Submit pull request with description

## License

MIT License - See LICENSE file for details

## Support

For issues and questions:
- Create an issue on GitHub
- Contact: support@epidermaihealth.com

## Changelog

### Version 1.0.0 (Initial Release)
- Core Flask application setup
- Authentication system with JWT
- Image analysis endpoints
- Dashboard statistics
- Report generation
- AI service integration
- Rate limiting
- CORS support
- Error handling
- Environment-based configuration
