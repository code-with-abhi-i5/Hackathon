import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IComplaintService,
  Complaint,
  ComplaintUpdate,
  ApiResponse,
} from '../interfaces';

export class ComplaintService implements IComplaintService {
  /**
   * Submit a new complaint
   */
  async submitComplaint(complaint: any, userId?: number): Promise<Complaint> {
    try {
      const payload = { ...complaint, user_id: userId };
      const response = await axiosService.post<Complaint>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}`,
        payload
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get complaints with optional filters
   */
  async getComplaints(filters?: {
    status?: string;
    category?: string;
    district?: string;
    severity?: string;
  }): Promise<Complaint[]> {
    try {
      const response = await axiosService.get<Complaint[]>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}`,
        { params: filters }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get complaint by ID
   */
  async getComplaintById(id: number): Promise<Complaint> {
    try {
      const response = await axiosService.get<Complaint>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get complaints by user ID
   */
  async getComplaintsByUserId(userId: number): Promise<Complaint[]> {
    try {
      const response = await axiosService.get<Complaint[]>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/user/${userId}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update complaint status
   */
  async updateComplaintStatus(
    id: number,
    status: string,
    note?: string
  ): Promise<Complaint> {
    try {
      const response = await axiosService.patch<Complaint>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${id}/status`,
        { status, note }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Assign complaint to officer
   */
  async assignComplaintToOfficer(
    complaintId: number,
    officerId: number
  ): Promise<Complaint> {
    try {
      const response = await axiosService.patch<Complaint>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${complaintId}/assign`,
        { officer_id: officerId }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Resolve complaint
   */
  async resolveComplaint(id: number, resolution: string): Promise<Complaint> {
    try {
      const response = await axiosService.patch<Complaint>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${id}/resolve`,
        { resolution }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get complaint updates/history
   */
  async getComplaintUpdates(complaintId: number): Promise<ComplaintUpdate[]> {
    try {
      const response = await axiosService.get<ComplaintUpdate[]>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${complaintId}/updates`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Add complaint update
   */
  async addComplaintUpdate(
    complaintId: number,
    officerId: number,
    status: string,
    note: string
  ): Promise<ComplaintUpdate> {
    try {
      const response = await axiosService.post<ComplaintUpdate>(
        `${API_CONFIG.ENDPOINTS.COMPLAINTS}/${complaintId}/updates`,
        { officer_id: officerId, status, note }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get complaint statistics
   */
  async getComplaintStatistics(
    district?: string
  ): Promise<ApiResponse<{ pending: number; resolved: number; avgResolutionTime: number }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ pending: number; resolved: number; avgResolutionTime: number }>
      >(`${API_CONFIG.ENDPOINTS.COMPLAINTS}/statistics`, {
        params: { district },
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Complaint operation failed';
    return new Error(message);
  }
}

export const complaintService = new ComplaintService();
