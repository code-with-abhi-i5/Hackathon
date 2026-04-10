import { Complaint } from './models';

export interface IGrievanceService {
  submitComplaint(complaint: Omit<Complaint, 'id' | 'status' | 'severity' | 'department' | 'blockchain_hash' | 'created_at' | 'updated_at'>): Promise<Complaint>;
  getComplaints(filters?: { status?: string; category?: string; district?: string }): Promise<Complaint[]>;
  getComplaintById(id: number): Promise<Complaint>;
  updateComplaintStatus(id: number, status: string, note?: string): Promise<Complaint>;
}