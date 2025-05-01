import axios from 'axios';
import history from './history';
import { getConfig } from '../../config';

let apiInstance = null;
  console.log(getConfig())
export const baseUrl = getConfig()?.API_BASE_URL

export function getApi() {
  if (!apiInstance) {
    const baseUrl = getConfig()?.API_BASE_URL

    apiInstance = axios.create({
      baseURL: baseUrl,
    });

    // Request interceptor to add token
    apiInstance.interceptors.request.use(
      config => {
        const token = localStorage.getItem('tokencameratracker');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      error => Promise.reject(error)
    );

    // Response interceptor to handle 401
    apiInstance.interceptors.response.use(
      response => response,
      error => {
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
  const api = getApi(); // Make sure config is already loaded
  const response = await api.get(url);
  return response.data;
};
