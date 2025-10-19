import axios from 'axios';

const AUTH_API = import.meta.env.VITE_AUTH_API_URL || 'http://localhost:5001';
const CHAT_API = import.meta.env.VITE_CHAT_API_URL || 'http://localhost:5002';

console.log('🔧 API Configuration:', { AUTH_API, CHAT_API });

axios.defaults.withCredentials = true;

export const getUsers = async () => {
  try {
    console.log('📡 Requesting users from:', `${AUTH_API}/users`);
    const response = await axios.get(`${AUTH_API}/users`);
    console.log('✅ Users response:', response.data);
    return response.data;
  } catch (error) {
    console.error('❌ Error in getUsers:', error);
    throw error;
  }
};

export const getMessages = async (sender, receiver) => {
  try {
    const url = `${CHAT_API}/msgs`;
    console.log('📡 Requesting messages from:', url);
    console.log('📋 Query params:', { sender, receiver });
    
    const response = await axios.get(url, {
      params: { sender, receiver }
    });
    
    console.log('✅ Messages response status:', response.status);
    console.log('✅ Messages response data type:', typeof response.data);
    console.log('✅ Messages response is array:', Array.isArray(response.data));
    console.log('✅ Messages count:', response.data?.length);
    console.log('✅ First message:', response.data?.[0]);
    console.log('✅ Full response data:', response.data);
    
    // Return the array directly
    return response.data;
  } catch (error) {
    console.error('❌ Error in getMessages:', error);
    console.error('❌ Error response:', error.response?.data);
    console.error('❌ Error status:', error.response?.status);
    throw error;
  }
};