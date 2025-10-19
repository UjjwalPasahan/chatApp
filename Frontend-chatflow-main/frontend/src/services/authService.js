import axios from 'axios';

const AUTH_API = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5001';

axios.defaults.withCredentials = true;

export const login = async (username, password) => {
  const response = await axios.post(`${AUTH_API}/auth/login`, {
    username,
    password
  });
  return response.data;
};

export const signup = async (username, password) => {
  const response = await axios.post(`${AUTH_API}/auth/signup`, {
    username,
    password
  });
  return response.data;
};