import { Complaint } from '../interfaces/models';
import { IGrievanceService } from '../interfaces/IGrievanceService';
import { apiClient } from '../apiClient';

export class GrievanceAdapter implements IGrievanceService {
  async submitComplaint(complaintData: Omit<Complaint, 'id' | 'status' | 'severity' | 'department' | 'blockchain_hash' | 'created_at' | 'updated_at'>): Promise<Complaint> {
    const response = await apiClient.post('/complaints', complaintData);
    return response.data;
  }

  async getComplaints(filters?: { status?: string; category?: string; district?: string }): Promise<Complaint[]> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.district) params.append('district', filters.district);

    const response = await apiClient.get(`/complaints?${params.toString()}`);
    return response.data;
  }

  async getComplaintById(id: number): Promise<Complaint> {
    const response = await apiClient.get(`/complaints/${id}`);
    return response.data;
  }

  async updateComplaintStatus(id: number, status: string, note?: string): Promise<Complaint> {
    const response = await apiClient.put(`/complaints/${id}/status`, { status, note });
    return response.data;
  }
}

// Export a singleton instance
export const grievanceService = new GrievanceAdapter();