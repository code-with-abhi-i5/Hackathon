import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IProjectIntelligenceService,
  IntelligenceInsight,
  ApiResponse,
} from '../interfaces';

export class ProjectIntelligenceService implements IProjectIntelligenceService {
  /**
   * Generate insights
   */
  async generateInsights(
    department?: string,
    timeFrame?: number
  ): Promise<ApiResponse<{ insights: IntelligenceInsight[] }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ insights: IntelligenceInsight[] }>
      >(`${API_CONFIG.ENDPOINTS.INTELLIGENCE}/insights`, {
        params: { department, time_frame: timeFrame },
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Detect anomalies
   */
  async detectAnomalies(
    type: 'budget' | 'complaints' | 'contracts'
  ): Promise<ApiResponse<{ anomalies: any[] }>> {
    try {
      const response = await axiosService.get<ApiResponse<{ anomalies: any[] }>>(
        `${API_CONFIG.ENDPOINTS.INTELLIGENCE}/anomalies`,
        { params: { type } }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Predict trends
   */
  async predictTrends(
    metric: string,
    months?: number
  ): Promise<ApiResponse<{ forecast: any[] }>> {
    try {
      const response = await axiosService.get<ApiResponse<{ forecast: any[] }>>(
        `${API_CONFIG.ENDPOINTS.INTELLIGENCE}/trends`,
        { params: { metric, months: months || 6 } }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Generate recommendations
   */
  async generateRecommendations(): Promise<ApiResponse<{ recommendations: string[] }>> {
    try {
      const response = await axiosService.get<ApiResponse<{ recommendations: string[] }>>(
        `${API_CONFIG.ENDPOINTS.INTELLIGENCE}/recommendations`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Analyze complaint patterns
   */
  async analyzeComplaintPatterns(
    district?: string
  ): Promise<ApiResponse<{ patterns: any[] }>> {
    try {
      const response = await axiosService.get<ApiResponse<{ patterns: any[] }>>(
        `${API_CONFIG.ENDPOINTS.INTELLIGENCE}/patterns`,
        { params: { district } }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Intelligence operation failed';
    return new Error(message);
  }
}

export const projectIntelligenceService = new ProjectIntelligenceService();
