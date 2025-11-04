import { jwtDecode } from 'jwt-decode'; // You installed this with npm

const TOKEN_KEY = 'token'; // The key we use to save the token in localStorage

// Gets the token from localStorage
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// Logs the user out
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  // Redirect to the public login page
  window.location.href = '/login'; 
};

// Gets the user data by decoding the token
export const getUser = () => {
  const token = getToken();
  if (!token) {
    return null; // No user is logged in
  }
  
  try {
    // Decodes the token to get the payload { userId, role }
    const decodedUser = jwtDecode(token); 
    return decodedUser;
  } catch (error) {
    // This can happen if the token is invalid or expired
    console.error('Failed to decode token:', error);
    logout(); // Log them out if the token is bad
    return null;
  }
};