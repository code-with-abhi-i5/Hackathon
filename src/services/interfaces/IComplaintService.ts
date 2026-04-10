import { Complaint, ComplaintUpdate, ApiResponse } from './models';

export interface IComplaintService {
  submitComplaint(complaint: any, userId?: number): Promise<Complaint>;
  getComplaints(filters?: { status?: string; category?: string; district?: string; severity?: string }): Promise<Complaint[]>;
  getComplaintById(id: number): Promise<Complaint>;
  getComplaintsByUserId(userId: number): Promise<Complaint[]>;
  updateComplaintStatus(id: number, status: string, note?: string): Promise<Complaint>;
  assignComplaintToOfficer(complaintId: number, officerId: number): Promise<Complaint>;
  resolveComplaint(id: number, resolution: string): Promise<Complaint>;
  getComplaintUpdates(complaintId: number): Promise<ComplaintUpdate[]>;
  addComplaintUpdate(complaintId: number, officerId: number, status: string, note: string): Promise<ComplaintUpdate>;
  getComplaintStatistics(district?: string): Promise<ApiResponse<{ pending: number; resolved: number; avgResolutionTime: number }>>;
}
