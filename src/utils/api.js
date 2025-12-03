/**
 * API Client for EpidermAI Backend
 * Handles all HTTP requests to the backend API
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const API_PREFIX = '/api';

// Store token in localStorage
const TOKEN_KEY = 'epidermaihealth_token';

class APIClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL;
    this.token = this.getStoredToken();
  }

  /**
   * Get stored authentication token
   */
  getStoredToken() {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch (error) {
      console.warn('Error accessing localStorage:', error);
      return null;
    }
  }

  /**
   * Store authentication token
   */
  setStoredToken(token) {
    try {
      if (token) {
        localStorage.setItem(TOKEN_KEY, token);
        this.token = token;
      } else {
        localStorage.removeItem(TOKEN_KEY);
        this.token = null;
      }
    } catch (error) {
      console.warn('Error accessing localStorage:', error);
    }
  }

  /**
   * Build full API URL
   */
  buildURL(endpoint) {
    return `${this.baseURL}${API_PREFIX}${endpoint}`;
  }

  /**
   * Build headers with authentication
   */
  buildHeaders(options = {}) {
    const headers = {
      'Content-Type': 'application/json',
      ...options,
    };

    if (this.token) {
      headers['Authorization'] = this.token;
    }

    return headers;
  }

  /**
   * Generic fetch wrapper
   */
  async request(endpoint, method = 'GET', body = null, options = {}) {
    try {
      const url = this.buildURL(endpoint);
      const config = {
        method,
        headers: this.buildHeaders(options.headers),
        ...options,
      };

      if (body) {
        config.body = JSON.stringify(body);
      }

      const response = await fetch(url, config);

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          success: false,
          message: `HTTP ${response.status}`,
        }));
        throw new Error(error.message || `API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error [${method} ${endpoint}]:`, error);
      throw error;
    }
  }

  // ==================== AUTHENTICATION ====================

  /**
   * Register new user
   */
  async register(username, email, password) {
    const response = await this.request('/auth/register', 'POST', {
      username,
      email,
      password,
    });

    if (response.success && response.token) {
      this.setStoredToken(response.token);
    }

    return response;
  }

  /**
   * Login user
   */
  async login(username, password) {
    const response = await this.request('/auth/login', 'POST', {
      username,
      password,
    });

    if (response.success && response.token) {
      this.setStoredToken(response.token);
    }

    return response;
  }

  /**
   * Logout user
   */
  async logout() {
    await this.request('/auth/logout', 'POST');
    this.setStoredToken(null);
  }

  /**
   * Get user profile
   */
  async getProfile() {
    return this.request('/auth/profile', 'GET');
  }

  /**
   * Update user profile
   */
  async updateProfile(profileData) {
    return this.request('/auth/profile', 'PUT', profileData);
  }

  /**
   * Verify token
   */
  async verifyToken() {
    return this.request('/auth/verify-token', 'GET');
  }

  // ==================== ANALYSIS ====================

  /**
   * Upload and analyze image
   */
  async uploadImage(file) {
    const formData = new FormData();
    formData.append('image', file);

    const url = this.buildURL('/analysis/upload');
    const config = {
      method: 'POST',
      headers: {
        Authorization: this.token ? this.token : undefined,
      },
    };

    if (this.token) {
      config.headers.Authorization = this.token;
    }

    config.body = formData;

    const response = await fetch(url, config);

    if (!response.ok) {
      throw new Error(`Upload failed: ${response.status}`);
    }

    return response.json();
  }

  /**
   * Get analysis result
   */
  async getAnalysis(analysisId) {
    return this.request(`/analysis/${analysisId}`, 'GET');
  }

  /**
   * List all analyses
   */
  async listAnalyses() {
    return this.request('/analysis', 'GET');
  }

  /**
   * Delete analysis
   */
  async deleteAnalysis(analysisId) {
    return this.request(`/analysis/${analysisId}`, 'DELETE');
  }

  /**
   * Get similar analyses
   */
  async getSimilarAnalyses(analysisId) {
    return this.request(`/analysis/${analysisId}/similar`, 'GET');
  }

  /**
   * Get analysis statistics
   */
  async getAnalysisStatistics() {
    return this.request('/analysis/statistics', 'GET');
  }

  // ==================== DASHBOARD ====================

  /**
   * Get user statistics
   */
  async getDashboardStats() {
    return this.request('/dashboard/stats', 'GET');
  }

  /**
   * Get trends
   */
  async getTrends() {
    return this.request('/dashboard/trends', 'GET');
  }

  /**
   * Get recommendations
   */
  async getRecommendations(disease = null) {
    const endpoint = disease 
      ? `/dashboard/recommendations?disease=${encodeURIComponent(disease)}`
      : '/dashboard/recommendations';
    return this.request(endpoint, 'GET');
  }

  /**
   * Get health score
   */
  async getHealthScore() {
    return this.request('/dashboard/health-score', 'GET');
  }

  /**
   * Get dashboard summary
   */
  async getDashboardSummary() {
    return this.request('/dashboard/summary', 'GET');
  }

  /**
   * Get disease breakdown
   */
  async getDiseaseBreakdown() {
    return this.request('/dashboard/disease-breakdown', 'GET');
  }

  // ==================== REPORTS ====================

  /**
   * Generate report
   */
  async generateReport(format = 'json') {
    return this.request('/reports/generate', 'POST', { format });
  }

  /**
   * Download report
   */
  async downloadReport(reportId, format = 'json') {
    // Return URL for direct download
    return `${this.buildURL(`/reports/download/${reportId}`)}?format=${format}`;
  }

  /**
   * List reports
   */
  async listReports() {
    return this.request('/reports', 'GET');
  }

  /**
   * Get report details
   */
  async getReport(reportId) {
    return this.request(`/reports/${reportId}`, 'GET');
  }

  /**
   * Delete report
   */
  async deleteReport(reportId) {
    return this.request(`/reports/${reportId}`, 'DELETE');
  }

  /**
   * Export data
   */
  async exportData(format = 'json', includeAnalyses = true, includeReports = true) {
    return this.request('/reports/export', 'POST', {
      format,
      include_analyses: includeAnalyses,
      include_reports: includeReports,
    });
  }

  /**
   * Share report with provider
   */
  async shareReport(reportId, providerEmail) {
    return this.request('/reports/share', 'POST', {
      report_id: reportId,
      provider_email: providerEmail,
    });
  }

  // ==================== AI SERVICE ====================

  /**
   * Analyze image with ML model
   */
  async analyzeImage(imageBase64, options = {}) {
    return this.request('/ai/analyze', 'POST', {
      image_base64: imageBase64,
      confidence_threshold: options.confidenceThreshold || 0.5,
      include_recommendations: options.includeRecommendations !== false,
    });
  }

  /**
   * Get disease information
   */
  async getDiseaseInfo(disease) {
    return this.request(`/ai/disease-info/${encodeURIComponent(disease)}`, 'GET');
  }

  /**
   * Get disease recommendations
   */
  async getDiseaseRecommendations(disease) {
    return this.request(`/ai/recommendations/${encodeURIComponent(disease)}`, 'GET');
  }

  /**
   * Get model information
   */
  async getModelInfo() {
    return this.request('/ai/model-info', 'GET');
  }

  /**
   * Batch analyze images
   */
  async batchAnalyze(images) {
    if (images.length > 10) {
      throw new Error('Maximum 10 images per batch');
    }

    return this.request('/ai/batch-analyze', 'POST', { images });
  }

  /**
   * Compare disease trends
   */
  async compareTrends(timePeriod = 30) {
    return this.request('/ai/compare-trends', 'POST', {
      time_period: timePeriod,
    });
  }

  // ==================== HEALTH & INFO ====================

  /**
   * Health check
   */
  async healthCheck() {
    return this.request('/health', 'GET');
  }

  /**
   * Get API info
   */
  async getAPIInfo() {
    return this.request('/info', 'GET');
  }

  /**
   * Check authentication status
   */
  isAuthenticated() {
    return !!this.token;
  }

  /**
   * Clear stored token
   */
  clearToken() {
    this.setStoredToken(null);
  }
}

// Export singleton instance
export const apiClient = new APIClient();

// Export class for testing/custom initialization
export default APIClient;
