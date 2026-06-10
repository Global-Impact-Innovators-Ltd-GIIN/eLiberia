export type ApplicationStatus =
  | 'draft' | 'submitted' | 'under_review'
  | 'pending_docs' | 'approved' | 'rejected' | 'completed';

export interface Application {
  id: number;
  reference_no: string;
  service_name: string;
  status: ApplicationStatus;
  submitted_at: string;
  updated_at: string;
  ministry_name: string;
  fee: number;
  estimated_days: number;
}
