// The base URL of our Spring Boot backend
const API_BASE_URL = 'http://localhost:8080/api/v1';

/**
 * A helper function to handle fetch responses.
 * @param {Response} response The response from the fetch call.
 * @returns {Promise<any>} The JSON data from the response.
 * @throws {Error} If the response is not ok.
 */
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(errorData || `HTTP error! status: ${response.status}`);
  }
  const contentType = response.headers.get("content-type");
  if (contentType && contentType.indexOf("application/json") !== -1) {
    return response.json();
  } else {
    return response.text();
  }
};

// registerUser and loginUser functions remain the same...
export const registerUser = async (userData) => {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  if (!response.ok) {
    const errorData = await response.text();
    throw new Error(errorData || `HTTP error! status: ${response.status}`);
  }
  return response.text();
};

export const loginUser = async (credentials) => {
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  });
  return handleResponse(response);
};

export const generatePromptResponse = async (prompt, token) => {
  const response = await fetch(`${API_BASE_URL}/prompt`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}` 
    },
    body: JSON.stringify({ prompt }),
  });
  return handleResponse(response);
};

/**
 * --- NEW FUNCTION ---
 * Fetches the prompt history for the logged-in user.
 * @param {string} token The user's JWT authentication token.
 * @returns {Promise<any>} A list of past prompt responses.
 */
export const getHistory = async (token) => {
  const response = await fetch(`${API_BASE_URL}/history`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

export const toggleFavorite = async (responseId, token) => {
  const response = await fetch(`${API_BASE_URL}/favorite/${responseId}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};

export const getFavorites = async (token) => {
  const response = await fetch(`${API_BASE_URL}/favorites`, {
    method: 'GET',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  return handleResponse(response);
};