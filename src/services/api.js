import axios from 'axios';

// URL base del backend - cambiar en producción
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Crear instancia de axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Servicio de registro de usuario
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/webapp/register/', userData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Error de conexión' };
  }
};

// Servicio de login
export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/webapp/login/', credentials);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Error de conexión' };
  }
};

// Servicio de bloqueo de bancos
export const blockBanks = async (blockData) => {
  try {
    const response = await api.post('/webapp/block/', blockData);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Error de conexión' };
  }
};

// Obtener bancos del usuario
export const getUserBanks = async (dni) => {
  try {
    const response = await api.get(`/users/${dni}/banks/`);
    return response.data;
  } catch (error) {
    throw error.response?.data || { error: 'Error de conexión' };
  }
};

export default api;