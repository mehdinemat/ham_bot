// lib/uploadFile.js
import axios from 'axios';
import { getApi } from './api';

export async function uploadIdentity(url, { arg }) {

  const api = getApi(); // getApi uses getConfig() safely

  const formData = new FormData();

  arg?.files.forEach((file) => {
    formData.append('files', file); // 👈 multiple 'files' keys
  });

  const response = await api.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}
export default uploadIdentity