// API base URL - adjust this if your server runs on a different port
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to make API calls
async function apiCall(endpoint, method = 'GET', data = null) {
  const url = `${API_BASE_URL}${endpoint}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  };

  // Add token to headers if available
  const token = localStorage.getItem('token');
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
  }

  // Add body for POST/PUT requests
  if (data && (method === 'POST' || method === 'PUT')) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    
    // Check if response is JSON
    const contentType = response.headers.get('content-type');
    let result;
    
    if (contentType && contentType.includes('application/json')) {
      result = await response.json();
    } else {
      const text = await response.text();
      throw new Error(`Server returned non-JSON response: ${text}`);
    }
    
    if (!response.ok) {
      throw new Error(result.message || 'Request failed');
    }
    
    return result;
  } catch (error) {
    console.error('API Error:', error);
    
    // Provide more helpful error messages
    if (error.message === 'Failed to fetch' || error.name === 'TypeError') {
      throw new Error('Cannot connect to server. Make sure the server is running on http://localhost:5000');
    }
    
    throw error;
  }
}

// User API functions
export const userAPI = {
  // Register new user
  register: async (name, email, password) => {
    return apiCall('/users/register', 'POST', { name, email, password });
  },

  // Login user
  login: async (email, password) => {
    return apiCall('/users/login', 'POST', { email, password });
  },

  // Get all users (admin)
  getAllUsers: async () => {
    return apiCall('/users/all', 'GET');
  },

  // Get user by ID
  getUserById: async (id) => {
    return apiCall(`/users/${id}`, 'GET');
  },
};

// Event API functions
export const eventAPI = {
  // Create new event
  createEvent: async (userId, eventName, eventDate, eventTime, contactInfo) => {
    return apiCall('/events/create', 'POST', {
      userId,
      eventName,
      eventDate,
      eventTime,
      contactInfo
    });
  },

  // Get all events (admin)
  getAllEvents: async () => {
    return apiCall('/events/all', 'GET');
  },

  // Get events by user ID
  getUserEvents: async (userId) => {
    return apiCall(`/events/user/${userId}`, 'GET');
  },

  // Get approved events (for calendar)
  getApprovedEvents: async () => {
    return apiCall('/events/approved', 'GET');
  },

  // Update event status
  updateEventStatus: async (eventId, status) => {
    return apiCall(`/events/${eventId}/status`, 'PUT', { status });
  },

  // Update event
  updateEvent: async (eventId, eventName, eventDate, eventTime, contactInfo) => {
    return apiCall(`/events/${eventId}`, 'PUT', {
      eventName,
      eventDate,
      eventTime,
      contactInfo
    });
  },

  // Get event by ID
  getEventById: async (eventId) => {
    return apiCall(`/events/${eventId}`, 'GET');
  },
};

export default { userAPI, eventAPI };

