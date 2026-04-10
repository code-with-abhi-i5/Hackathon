// Environment and API configuration
// Vite exposes env vars via `import.meta.env` (only `VITE_*` are included in the client bundle).
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  API_VERSION: 'v1',
  TIMEOUT: 30000,
  ENDPOINTS: {
    // Auth
    AUTH: '/api/auth',
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    REFRESH: '/api/auth/refresh',
    LOGOUT: '/api/auth/logout',
    
    // Complaints/Grievances
    COMPLAINTS: '/api/complaints',
    COMPLAINTS_UPDATES: '/complaint-updates',
    
    // Land Records
    LAND_RECORDS: '/land-records',
    
    // Contracts
    CONTRACTS: '/contracts',
    
    // Budget
    BUDGET: '/budget',
    
    // RTI Requests
    RTI: '/rti',
    
    // Blockchain
    BLOCKCHAIN: '/blockchain',
    
    // Chatbot
    CHATBOT: '/chatbot',
    
    // Overview
    STATE_OVERVIEW: '/state-overview',
    
    // Intelligence
    INTELLIGENCE: '/intelligence',
  },
};

export const TOKEN_KEYS = {
  ACCESS: 'access_token',
  REFRESH: 'refresh_token',
  USER: 'user_data',
};

export const HTTP_METHODS = {
  GET: 'GET',
  POST: 'POST',
  PUT: 'PUT',
  PATCH: 'PATCH',
  DELETE: 'DELETE',
};
