import { LandRecord, CreateLandRecordRequest, ApiResponse } from './models';

export interface ILandRecordService {
  createLandRecord(record: CreateLandRecordRequest): Promise<LandRecord>;
  getLandRecords(filters?: { district?: string; state?: string; disputed?: boolean }): Promise<LandRecord[]>;
  getLandRecordById(id: number): Promise<LandRecord>;
  getLandRecordBySurveyNumber(surveyNumber: string): Promise<LandRecord>;
  updateLandRecord(id: number, updates: Partial<LandRecord>): Promise<LandRecord>;
  markAsDisputed(id: number, disputed: boolean): Promise<LandRecord>;
  verifyLandRecord(id: number): Promise<ApiResponse<LandRecord>>;
}
