import axios from 'axios';

const API_BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const runResearch = async (topic) => {
  try {
    const response = await api.post('/research', { topic });
    return response.data;
  } catch (error) {
    console.error("Error in runResearch API:", error);
    throw error;
  }
};

export default api;
