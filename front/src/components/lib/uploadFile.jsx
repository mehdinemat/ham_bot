// lib/uploadFile.js
import axios from 'axios';
import { getApi } from './api';

export async function uploadFile(url, { arg }) {

  const api = getApi(); // getApi uses getConfig() safely

  const formData = new FormData();
  formData.append('city', arg?.province);
  formData.append('township', arg?.city);
  formData.append('name', arg?.name_1);
  formData.append('quality', arg?.quality);
  formData.append('latitude', arg?.clickedPosition?.lat);
  formData.append('longitude', arg?.clickedPosition?.lng);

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
export default uploadFile