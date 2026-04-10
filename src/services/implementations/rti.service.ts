import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IRTIService,
  RTIRequest,
  CreateRTIRequest,
  ApiResponse,
} from '../interfaces';

export class RTIService implements IRTIService {
  /**
   * Submit a new RTI request
   */
  async submitRTIRequest(request: CreateRTIRequest, userId: number): Promise<RTIRequest> {
    try {
      const payload = { ...request, user_id: userId };
      const response = await axiosService.post<RTIRequest>(
        `${API_CONFIG.ENDPOINTS.RTI}`,
        payload
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get RTI requests
   */
  async getRTIRequests(userId?: number): Promise<RTIRequest[]> {
    try {
      const response = await axiosService.get<RTIRequest[]>(
        `${API_CONFIG.ENDPOINTS.RTI}`,
        { params: userId ? { user_id: userId } : undefined }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get RTI request by ID
   */
  async getRTIRequestById(id: number): Promise<RTIRequest> {
    try {
      const response = await axiosService.get<RTIRequest>(
        `${API_CONFIG.ENDPOINTS.RTI}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update RTI request status
   */
  async updateRTIStatus(
    id: number,
    status: 'submitted' | 'processing' | 'responded' | 'rejected'
  ): Promise<RTIRequest> {
    try {
      const response = await axiosService.patch<RTIRequest>(
        `${API_CONFIG.ENDPOINTS.RTI}/${id}/status`,
        { status }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Respond to RTI request
   */
  async respondToRTI(id: number, response: string): Promise<RTIRequest> {
    try {
      const apiResponse = await axiosService.patch<RTIRequest>(
        `${API_CONFIG.ENDPOINTS.RTI}/${id}/respond`,
        { response }
      );
      return apiResponse.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get RTI requests by department
   */
  async getRTIByDepartment(department: string): Promise<RTIRequest[]> {
    try {
      const response = await axiosService.get<RTIRequest[]>(
        `${API_CONFIG.ENDPOINTS.RTI}/department/${department}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Check RTI due date
   */
  async checkRTIDueDate(
    id: number
  ): Promise<ApiResponse<{ overdue: boolean; daysRemaining: number }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ overdue: boolean; daysRemaining: number }>
      >(`${API_CONFIG.ENDPOINTS.RTI}/${id}/due-date`);
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'RTI operation failed';
    return new Error(message);
  }
}

export const rtiService = new RTIService();
