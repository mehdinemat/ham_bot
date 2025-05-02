import axios from 'axios';
import history from './history';
import { getConfig } from '../../config';

let apiInstance: any = null;
console.log(getConfig())

export function getApi() {
  const config = getConfig();

  if (!config?.API_BASE_URL) {
    throw new Error('API base URL is not loaded. Ensure loadConfig() is awaited before using getApi().');
  }

  if (!apiInstance) {
    apiInstance = axios.create({
      baseURL: config.API_BASE_URL,
    });

    // Request interceptor to add token
    apiInstance.interceptors.request.use(
      (config: any) => {
        const token = localStorage.getItem('tokencameratracker');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: any) => Promise.reject(error)
    );

    // Response interceptor to handle 401 errors
    apiInstance.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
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

// Generic fetcher using the API instance
export const fetcher = async (url: string) => {
  const api = getApi(); // Assumes config has already been loaded
  const response = await api.get(url);
  return response.data;
};
