/**
 * API Client for Love Letters backend
 * All API calls use relative paths - Vite proxy handles /api → localhost:3001
 */

const API_BASE = '/api';

/**
 * Generic fetch wrapper with error handling
 */
async function apiRequest(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const json = await response.json();
    
    if (!json.success) {
      const error = new Error(json.error || 'An error occurred');
      error.locked = Boolean(json.locked);
      error.scheduled_date = json.scheduled_date;
      throw error;
    }
    
    return json.data;
  } catch (error) {
    if (error.name === 'TypeError') {
      throw new Error('Unable to connect to the server. Please check your connection.');
    }
    throw error;
  }
}

/**
 * Create a new love letter
 * @param {Object} letterData - { content, recipient_name?, scheduled_date? }
 * @returns {Promise<{id, share_url, qr_code}>}
 */
export async function createLetter(letterData) {
  return apiRequest('/letters', {
    method: 'POST',
    body: JSON.stringify(letterData),
  });
}

/**
 * Get a letter by ID
 * @param {string} id - Letter ID
 * @returns {Promise<{id, content, recipient_name, scheduled_date, created_at, is_locked}>}
 */
export async function getLetter(id) {
  return apiRequest(`/letters/${id}`);
}

export default { createLetter, getLetter };
