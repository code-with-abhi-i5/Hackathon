import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IContractService,
  GovernmentContract,
  CreateContractRequest,
  ApiResponse,
} from '../interfaces';

export class ContractService implements IContractService {
  /**
   * Create a new government contract
   */
  async createContract(contract: CreateContractRequest): Promise<GovernmentContract> {
    try {
      const response = await axiosService.post<GovernmentContract>(
        `${API_CONFIG.ENDPOINTS.CONTRACTS}`,
        contract
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get contracts with optional filters
   */
  async getContracts(filters?: {
    department?: string;
    status?: string;
  }): Promise<GovernmentContract[]> {
    try {
      const response = await axiosService.get<GovernmentContract[]>(
        `${API_CONFIG.ENDPOINTS.CONTRACTS}`,
        { params: filters }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get contract by ID
   */
  async getContractById(id: number): Promise<GovernmentContract> {
    try {
      const response = await axiosService.get<GovernmentContract>(
        `${API_CONFIG.ENDPOINTS.CONTRACTS}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update contract status
   */
  async updateContractStatus(
    id: number,
    status: 'active' | 'completed' | 'cancelled'
  ): Promise<GovernmentContract> {
    try {
      const response = await axiosService.patch<GovernmentContract>(
        `${API_CONFIG.ENDPOINTS.CONTRACTS}/${id}/status`,
        { status }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Analyze contract value for anomalies
   */
  async analyzeContractValue(
    id: number
  ): Promise<ApiResponse<{ analysis: string; flagged: boolean }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ analysis: string; flagged: boolean }>
      >(`${API_CONFIG.ENDPOINTS.CONTRACTS}/${id}/analyze`, {});
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get all contracts by department
   */
  async getAllContractsByDepartment(department: string): Promise<GovernmentContract[]> {
    try {
      const response = await axiosService.get<GovernmentContract[]>(
        `${API_CONFIG.ENDPOINTS.CONTRACTS}/department/${department}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Contract operation failed';
    return new Error(message);
  }
}

export const contractService = new ContractService();
