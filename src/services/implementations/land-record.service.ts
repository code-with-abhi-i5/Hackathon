import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  ILandRecordService,
  LandRecord,
  CreateLandRecordRequest,
  ApiResponse,
} from '../interfaces';

export class LandRecordService implements ILandRecordService {
  /**
   * Create a new land record
   */
  async createLandRecord(record: CreateLandRecordRequest): Promise<LandRecord> {
    try {
      const response = await axiosService.post<LandRecord>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}`,
        record
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get land records with optional filters
   */
  async getLandRecords(filters?: {
    district?: string;
    state?: string;
    disputed?: boolean;
  }): Promise<LandRecord[]> {
    try {
      const response = await axiosService.get<LandRecord[]>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}`,
        { params: filters }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get land record by ID
   */
  async getLandRecordById(id: number): Promise<LandRecord> {
    try {
      const response = await axiosService.get<LandRecord>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get land record by survey number
   */
  async getLandRecordBySurveyNumber(surveyNumber: string): Promise<LandRecord> {
    try {
      const response = await axiosService.get<LandRecord>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}/survey/${surveyNumber}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update land record
   */
  async updateLandRecord(id: number, updates: Partial<LandRecord>): Promise<LandRecord> {
    try {
      const response = await axiosService.put<LandRecord>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}/${id}`,
        updates
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Mark land record as disputed
   */
  async markAsDisputed(id: number, disputed: boolean): Promise<LandRecord> {
    try {
      const response = await axiosService.patch<LandRecord>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}/${id}/dispute`,
        { disputed }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Verify land record
   */
  async verifyLandRecord(id: number): Promise<ApiResponse<LandRecord>> {
    try {
      const response = await axiosService.post<ApiResponse<LandRecord>>(
        `${API_CONFIG.ENDPOINTS.LAND_RECORDS}/${id}/verify`,
        {}
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Land record operation failed';
    return new Error(message);
  }
}

export const landRecordService = new LandRecordService();
