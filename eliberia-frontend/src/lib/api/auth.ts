import apiClient from './client';
import { AuthResponse, User } from '@/types/auth';

export const login = async (data: any): Promise<AuthResponse> => {
  const response = await apiClient.post('/auth/login', data);
  return response.data;
};

export const register = async (data: any): Promise<any> => {
  const response = await apiClient.post('/auth/register', data);
  return response.data;
};

export const logoutApi = async (): Promise<void> => {
  await apiClient.post('/auth/logout');
};
