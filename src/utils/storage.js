// localStorage management for diagnosis history
const HISTORY_KEY = 'epidermai_history'

export function addToHistory(result) {
  const history = getHistory()
  const entry = {
    id: Date.now(),
    ...result,
    timestamp: new Date().toISOString()
  }
  history.unshift(entry)
  // Keep last 20 analyses
  if (history.length > 20) history.pop()
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
  return entry
}

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []
  } catch {
    return []
  }
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY)
}

// Calculate severity trend (0-100)
export function calculateSeverityTrend(history) {
  if (!history || history.length === 0) return { trend: 0, status: 'No data' }
  
  const severities = history.map(h => {
    if (h.disease === 'None detected') return 0
    if (h.disease === 'Acne') return 30
    if (h.disease === 'Eczema') return 50
    if (h.disease === 'Psoriasis') return 60
    if (h.disease === 'Suspicious lesion') return 80
    return 10
  })
  
  const avg = Math.round(severities.reduce((a, b) => a + b, 0) / severities.length)
  const status = avg < 20 ? 'Good' : avg < 40 ? 'Moderate' : avg < 60 ? 'Concern' : 'High Alert'
  
  return { trend: avg, status }
}

// Get latest 7 analyses for mini chart
export function getRecentTrend(history) {
  return history.slice(0, 7).reverse()
}
