import axios from 'axios';
import { ConversionResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

export const convertImageToHTML = async (file: File): Promise<ConversionResponse> => {
  const formData = new FormData();
  formData.append('image', file);

  const response = await api.post<ConversionResponse>('/convert', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const refineHTML = async (
  file: File,
  html: string,
  css: string,
  feedback: string
): Promise<ConversionResponse> => {
  const formData = new FormData();
  formData.append('image', file);
  formData.append('html', html);
  formData.append('css', css);
  formData.append('feedback', feedback);

  const response = await api.post<ConversionResponse>('/refine', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const checkHealth = async (): Promise<{ status: string; message: string }> => {
  const response = await api.get('/health');
  return response.data;
};
