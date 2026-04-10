import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IBudgetService,
  BudgetEntry,
  CreateBudgetEntryRequest,
  ApiResponse,
} from '../interfaces';

export class BudgetService implements IBudgetService {
  /**
   * Create a new budget entry
   */
  async createBudgetEntry(entry: CreateBudgetEntryRequest): Promise<BudgetEntry> {
    try {
      const response = await axiosService.post<BudgetEntry>(
        `${API_CONFIG.ENDPOINTS.BUDGET}`,
        entry
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get budget entries with optional filters
   */
  async getBudgetEntries(filters?: {
    department?: string;
    fiscal_year?: string;
  }): Promise<BudgetEntry[]> {
    try {
      const response = await axiosService.get<BudgetEntry[]>(
        `${API_CONFIG.ENDPOINTS.BUDGET}`,
        { params: filters }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get budget entry by ID
   */
  async getBudgetById(id: number): Promise<BudgetEntry> {
    try {
      const response = await axiosService.get<BudgetEntry>(
        `${API_CONFIG.ENDPOINTS.BUDGET}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update spent amount for a budget entry
   */
  async updateSpentAmount(id: number, amount: number): Promise<BudgetEntry> {
    try {
      const response = await axiosService.patch<BudgetEntry>(
        `${API_CONFIG.ENDPOINTS.BUDGET}/${id}/spent`,
        { spent_amount: amount }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Detect budget anomalies
   */
  async detectAnomalies(
    department?: string
  ): Promise<ApiResponse<BudgetEntry[]>> {
    try {
      const response = await axiosService.get<ApiResponse<BudgetEntry[]>>(
        `${API_CONFIG.ENDPOINTS.BUDGET}/anomalies`,
        { params: { department } }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get budget by department and fiscal year
   */
  async getBudgetByDepartmentAndYear(
    department: string,
    fiscal_year: string
  ): Promise<BudgetEntry[]> {
    try {
      const response = await axiosService.get<BudgetEntry[]>(
        `${API_CONFIG.ENDPOINTS.BUDGET}/department/${department}/year/${fiscal_year}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Calculate budget utilization
   */
  async calculateBudgetUtilization(
    department: string,
    fiscal_year: string
  ): Promise<ApiResponse<{ utilized: number; percentage: number }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ utilized: number; percentage: number }>
      >(
        `${API_CONFIG.ENDPOINTS.BUDGET}/utilization/${department}/${fiscal_year}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Budget operation failed';
    return new Error(message);
  }
}

export const budgetService = new BudgetService();
