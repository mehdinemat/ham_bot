// lib/uploadFile.js
import axios from 'axios';
import { getApi } from './api';

export async function uploadFile2(url, { arg }) {

  const api = getApi(); // getApi uses getConfig() safely

  const formData = new FormData();
  formData.append('vector_id', arg?.id);

  arg?.files.forEach((file) => {
    formData.append('file', file); // 👈 multiple 'files' keys
  });

  const response = await api.post(url, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
}
export default uploadFile2