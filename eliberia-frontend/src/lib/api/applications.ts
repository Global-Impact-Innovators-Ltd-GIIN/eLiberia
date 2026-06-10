import apiClient from './client';
import { Application } from '@/types/application';

export const getMyApplications = async (): Promise<Application[]> => {
  const response = await apiClient.get('/applications/me');
  return response.data;
};

export const getApplicationById = async (id: number): Promise<Application> => {
  const response = await apiClient.get(`/applications/${id}`);
  return response.data;
};

export const trackApplication = async (referenceNo: string): Promise<Application> => {
  const response = await apiClient.get(`/track/${referenceNo}`);
  return response.data;
};
