// API Client for backend communication
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8001';

/**
 * Make API request
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(url, config);
    
    if (response.status === 204 || response.status === 304) {
      return null;
    }

    const contentType = response.headers.get('content-type');
    const text = await response.text();
    
    if (!text || text.trim() === '') {
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status} ${response.statusText}`);
      }
      return null;
    }
    
    let data;
    if (contentType && contentType.includes('application/json')) {
      try {
        data = JSON.parse(text);
      } catch (parseError) {
        if (response.ok) {
          return { message: text };
        }
        throw new Error(`Invalid JSON response: ${text.substring(0, 100)}`);
      }
    } else {
      try {
        data = JSON.parse(text);
      } catch {
        if (response.ok) {
          return { message: text };
        }
        data = { message: text || 'Unknown error' };
      }
    }

    if (!response.ok) {
      if (response.status === 422 && data.error?.details) {
        const errorMessages = data.error.details.map(err => 
          `${err.field}: ${err.message}`
        ).join(', ');
        throw new Error(errorMessages || data.error?.message || 'Validation error');
      }
      
      throw new Error(
        data.error?.message || 
        data.message || 
        data.detail ||
        `Request failed: ${response.status} ${response.statusText}`
      );
    }

    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error('Network error: Could not connect to server. Make sure the backend is running on http://localhost:8001');
    }
    if (error.message && (error.message.includes('Failed to fetch') || error.message.includes('NetworkError'))) {
      throw new Error('Network error: Could not connect to server. Make sure the backend is running on http://localhost:8001');
    }
    throw error;
  }
}

export const api = {
  get(endpoint, params = {}) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        searchParams.append(key, value);
      }
    });
    const queryString = searchParams.toString();
    const url = queryString ? `${endpoint}?${queryString}` : endpoint;
    return apiRequest(url, { method: 'GET' });
  },

  post(endpoint, data) {
    return apiRequest(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  put(endpoint, data) {
    return apiRequest(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },

  delete(endpoint) {
    return apiRequest(endpoint, { method: 'DELETE' });
  },
};

export default api;
