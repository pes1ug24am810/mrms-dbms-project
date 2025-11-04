import axios from 'axios';
import { getToken } from './authService';

// Create an 'instance' of axios
const apiClient = axios.create({
  // --- IMPORTANT ---
  // Set this to your backend's URL
  baseURL: 'http://localhost:3001/api' 
});

// This is an 'interceptor' - a piece of code that runs
// BEFORE any request is sent from your frontend.
apiClient.interceptors.request.use(
  (config) => {
    // Get the token from our authService
    const token = getToken();
    
    if (token) {
      // If the token exists, add it to the 'Authorization' header
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    
    return config; // Send the request on its way
  },
  (error) => {
    // Handle any request errors
    return Promise.reject(error);
  }
);

export default apiClient;