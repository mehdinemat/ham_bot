import axios from 'axios';


import history from './history'; // Import the custom history object
import { useEffect } from 'react';

export const baseUrl = 'https://api.d.aiengines.ir/camera_backend';

axios.interceptors.request.use(function (config) {
  const token = localStorage.getItem("tokencameratracker");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, function (error) {
  return Promise.reject(error);
});

const api = axios.create({
  // Your Axios configuration
});

api.interceptors.response.use(response => {
  // Response handling
  return response;
}, error => {
  if (error.response && error.response.status === 401) {
    // Redirect to login page
    localStorage.removeItem('tokencameratracker')
    history.push('/login');
    window.location.reload()
  }
  return Promise.reject(error);
});

export default api;

export const fetcher = async (url) => {



  console.log('Fetcher is called');
  try {
    const response = await axios.get(baseUrl + url);
    return response.data;
  } catch (err) {
    const error = new Error('An error occurred while fetching the data.');
    // Ensure error handling accounts for possibility of err.response being undefined
    error.info = err.response ? await err.response.data : 'No response received';
    error.status = err.response ? err.response.status : 'No response';
    throw error;
  }
};