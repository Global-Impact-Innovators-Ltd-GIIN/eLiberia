import apiClient from './client';
import { Service } from '@/types/service';

export const getServices = async (): Promise<Service[]> => {
  const response = await apiClient.get('/services/');
  return response.data;
};

export const getServiceById = async (id: string): Promise<Service> => {
  const response = await apiClient.get(`/services/${id}`);
  return response.data;
};

export const applyForService = async (data: any): Promise<any> => {
  const response = await apiClient.post('/applications/', data);
  return response.data;
};
