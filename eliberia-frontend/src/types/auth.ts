export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  national_id: string;
  role: 'citizen' | 'officer' | 'ministry_admin' | 'super_admin';
}

export interface AuthResponse {
  user: User;
  access_token: string;
  refresh_token: string;
}
