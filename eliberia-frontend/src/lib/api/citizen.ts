import apiClient from './client';

export interface PaymentRecord {
  id: string;
  service_name: string;
  amount: string;
  deposited_at: string;
  method: 'momo' | 'card' | 'bank';
  status: 'completed' | 'failed' | 'pending';
}

export interface NotificationRecord {
  id: number;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  created_at: string;
  is_read: boolean;
}

export const getMyPayments = async (): Promise<PaymentRecord[]> => {
  const response = await apiClient.get('/payments/me');
  return response.data;
};

export const getMyNotifications = async (): Promise<NotificationRecord[]> => {
  const response = await apiClient.get('/notifications/me');
  return response.data;
};

export const markNotificationRead = async (id: number): Promise<void> => {
  await apiClient.post(`/notifications/${id}/read`);
};
