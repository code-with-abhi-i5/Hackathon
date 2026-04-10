import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IStateOverviewService,
  StateStatistics,
  DistrictOverview,
  ApiResponse,
} from '../interfaces';

export class StateOverviewService implements IStateOverviewService {
  /**
   * Get state statistics
   */
  async getStateStatistics(
    state: string,
    year?: number
  ): Promise<StateStatistics> {
    try {
      const response = await axiosService.get<StateStatistics>(
        `${API_CONFIG.ENDPOINTS.STATE_OVERVIEW}/state/${state}`,
        { params: year ? { year } : undefined }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get district overview
   */
  async getDistrictOverview(
    district: string,
    state: string
  ): Promise<DistrictOverview> {
    try {
      const response = await axiosService.get<DistrictOverview>(
        `${API_CONFIG.ENDPOINTS.STATE_OVERVIEW}/district/${district}`,
        { params: { state } }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get compliance metrics
   */
  async getComplianceMetrics(
    state: string
  ): Promise<ApiResponse<{ complianceScore: number; trend: string }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ complianceScore: number; trend: string }>
      >(`${API_CONFIG.ENDPOINTS.STATE_OVERVIEW}/compliance/${state}`);
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get performance report
   */
  async getPerformanceReport(
    state: string,
    year?: number
  ): Promise<ApiResponse<any>> {
    try {
      const response = await axiosService.get<ApiResponse<any>>(
        `${API_CONFIG.ENDPOINTS.STATE_OVERVIEW}/report/${state}`,
        { params: year ? { year } : undefined }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Compare districts
   */
  async compareDistricts(
    state: string
  ): Promise<ApiResponse<{ comparison: DistrictOverview[] }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ comparison: DistrictOverview[] }>
      >(`${API_CONFIG.ENDPOINTS.STATE_OVERVIEW}/compare/${state}`);
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'State overview operation failed';
    return new Error(message);
  }
}

export const stateOverviewService = new StateOverviewService();
