import { RTIRequest, CreateRTIRequest, ApiResponse } from './models';

export interface IRTIService {
  submitRTIRequest(request: CreateRTIRequest, userId: number): Promise<RTIRequest>;
  getRTIRequests(userId?: number): Promise<RTIRequest[]>;
  getRTIRequestById(id: number): Promise<RTIRequest>;
  updateRTIStatus(id: number, status: 'submitted' | 'processing' | 'responded' | 'rejected'): Promise<RTIRequest>;
  respondToRTI(id: number, response: string): Promise<RTIRequest>;
  getRTIByDepartment(department: string): Promise<RTIRequest[]>;
  checkRTIDueDate(id: number): Promise<ApiResponse<{ overdue: boolean; daysRemaining: number }>>;
}
