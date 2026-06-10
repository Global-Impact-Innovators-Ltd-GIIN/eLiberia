export interface Service {
  id: number;
  service_name: string;
  category: string;
  description: string;
  fee: number;
  estimated_days: number;
  ministry_id: number;
  requirements: string[];
  is_active: boolean;
}
