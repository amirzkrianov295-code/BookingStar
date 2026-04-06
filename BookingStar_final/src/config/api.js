// Central API configuration — change VITE_API_URL in .env for production
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const API_BASE = `${API_URL}/api`;

export default API_URL;
