# EpidermAI — Advanced Skin Analysis Platform

EpidermAI is a full-stack, mobile-first AI-powered skin analyzer built with React and Vite. The app works seamlessly as both a **website** and a **mobile app** (PWA) with offline support.

## 🎯 Features

- **🔐 Secure Login**: Client-side authentication with persistent sessions
- **📸 Camera & Upload**: Real-time camera capture or image file upload
- **🤖 AI Analysis**: Mock ML analyzer with skin type and condition detection (ready for real ML integration)
- **📊 User Dashboard**: Complete analysis history, severity trends, and health insights
- **💊 Health Recommendations**: Doctor-curated skincare tips and medical guidance
- **📱 PWA Support**: Install as a mobile app on iOS/Android
- **🔌 Offline Mode**: Service Worker caching for offline functionality
- **🎨 Futuristic UI**: Dark theme with glassmorphism and gradient accents

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
cd "C:\Users\ADITYA\OneDrive\Desktop\healtj"
npm install
npm run dev
```

### Access Points

| Device | URL | Notes |
|--------|-----|-------|
| **Laptop - Local** | `http://localhost:5173/` | Desktop view |
| **Laptop - Network** | `http://192.168.1.36:5173/` | Test on same WiFi |
| **Mobile Phone** | `http://192.168.1.36:5173/` | Full mobile UI |

> Replace `192.168.1.36` with your machine's actual local IP shown in terminal

## 📱 Installation on Mobile (PWA)

### Android
1. Open `http://192.168.1.36:5173/` in Chrome
2. Tap the ⋮ menu (three dots) → **"Install app"** or **"Add to Home Screen"**
3. App launches fullscreen with offline support

### iOS
1. Open `http://192.168.1.36:5173/` in Safari
2. Tap the Share icon (↗️) → **"Add to Home Screen"**
3. App launches fullscreen like a native app

## 🛠️ Project Structure

```
healtj/
├── public/
│   └── sw.js                 # Service Worker for offline caching
├── src/
│   ├── components/
│   │   ├── Login.jsx         # Authentication screen
│   │   ├── CameraUpload.jsx  # Camera & file upload
│   │   ├── Results.jsx       # Analysis results display
│   │   └── UserDashboard.jsx # History & recommendations
│   ├── api/
│   │   └── mockServer.js     # Mock ML analyzer
│   ├── utils/
│   │   └── storage.js        # localStorage management
│   ├── data/
│   │   └── recommendations.js # Doctor tips & content
│   ├── App.jsx               # Main app routing
│   ├── main.jsx              # React entry point
│   └── styles.css            # Futuristic dark theme
├── index.html                # HTML entry (PWA meta tags)
├── manifest.json             # PWA configuration
├── vite.config.js            # Vite build config
├── package.json              # Dependencies & scripts
└── README.md                 # This file
```

## 🎮 Usage

### 1. Login
- Enter any username or continue as guest
- Sessions persist via localStorage

### 2. Analyze Skin
- **Capture**: Use device camera for real-time skin image
- **Upload**: Select image from device gallery
- Mock analyzer returns: skin type, condition, confidence score

### 3. View Results
- See detailed analysis with severity prediction
- Add to dashboard history

### 4. Dashboard
- View all past analyses with timestamps
- Track severity trends over 7 days
- Expand health recommendations based on condition
- Copy analysis data as JSON

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start dev server with hot reload
npm run build    # Build for production (creates /dist)
npm run preview  # Preview production build locally
npm run serve    # Serve production build
```

### Hot Reload
Changes to React components, CSS, or assets automatically refresh the browser without page reload.

## 🤖 Integrating Real ML Model

The mock analyzer is in `src/api/mockServer.js`. To integrate a real model:

### Option 1: Backend API
```javascript
// Replace mockServer.js
export async function analyzeImage(file) {
  const formData = new FormData()
  formData.append('image', file)
  
  const res = await fetch('https://your-api.com/analyze', {
    method: 'POST',
    body: formData
  })
  return res.json()
}
```

### Option 2: In-Browser (TensorFlow.js)
```javascript
import * as tf from '@tensorflow/tfjs'
import * as mobilenet from '@tensorflow/tfjs-models/mobilenet'

export async function analyzeImage(file) {
  const model = await mobilenet.load()
  // Process image and run model
  // Return predictions
}
```

## 📦 Production Build

```bash
npm run build
```

Creates optimized `dist/` folder ready for deployment:
- Minified & tree-shaken code
- Asset optimization
- Service Worker bundled
- PWA fully functional

### Deploy to Vercel/Netlify
```bash
# Vercel
npm install -g vercel
vercel

# Netlify
npm install -g netlify-cli
netlify deploy --prod
```

## 🔒 Privacy & Security

- ✅ No user data sent to external servers (mock demo)
- ✅ LocalStorage used for session management
- ✅ Camera access only when explicitly requested
- ✅ No analytics or tracking
- ✅ Service Worker for offline-first architecture

## 📋 Clinical Disclaimer

**⚠️ Important**: This is a prototype for demonstration purposes only. Results are simulated and should **NOT** be used for clinical diagnosis. Always consult a qualified dermatologist for medical advice.

## 🎨 Customization

### Change App Name
Update in:
- `package.json`: `"name"`
- `manifest.json`: `"name"`, `"short_name"`
- `index.html`: `<title>`
- `src/App.jsx`: `<h1>` text

### Customize Colors
Edit `:root` in `src/styles.css`:
```css
:root {
  --accent: #00f0ff;      /* Primary cyan */
  --accent-2: #a100ff;    /* Secondary purple */
  --bg: #071024;          /* Dark background */
}
```

### Add Health Tips
Edit `src/data/recommendations.js` to add more doctor-curated content.

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Camera not working | Allow camera permissions in browser settings |
| Can't access from phone | Ensure both on same WiFi, check firewall |
| PWA won't install | Try different browser or clear cache |
| Service Worker issues | Check DevTools → Application → Service Workers |

## 📞 Support

For issues or feature requests, check the project structure or update the mock analyzer in `src/api/mockServer.js`.

## 📄 License

This project is provided as-is for educational and prototype purposes.

---

**Built with ❤️ using React, Vite, and modern web standards**
