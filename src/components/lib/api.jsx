import axios from 'axios';
import history from './history';
import { getConfig } from '../../config';

let apiInstance = null;

export function getApi() {
  const config = getConfig();
  if (!config?.API_BASE_URL) {
    throw new Error('API base URL is not loaded. Ensure loadConfig() is awaited before using getApi().');
  }

  console.log(config.API_BASE_URL)
  if (!apiInstance) {
    apiInstance = axios.create({
      baseURL: config.API_BASE_URL,
      // baseURL: "http://192.168.10.153:8003/camera_backend"
    });

    // Request interceptor to add token
    apiInstance.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('tokencameratracker');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle 401 errors
    apiInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response && error.response.status === 401) {
          localStorage.removeItem('tokencameratracker');
          history.push('/login');
          window.location.reload();
        }
        return Promise.reject(error);
      }
    );
  }

  return apiInstance;
}

export const fetcher = async (url) => {
  const api = getApi(); // Assumes config has already been loaded
  const response = await api.get(url);
  return response.data;
};
