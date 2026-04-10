import { ApiResponse } from './models';

export interface StateStatistics {
  totalComplaints: number;
  resolvedComplaints: number;
  pendingComplaints: number;
  averageResolutionTime: number;
  topCategories: { category: string; count: number }[];
  topDistricts: { district: string; count: number }[];
  complaintTrend: { date: string; count: number }[];
}

export interface DistrictOverview {
  district: string;
  state: string;
  totalComplaints: number;
  resolvedComplaints: number;
  pendingComplaints: number;
  resolutionRate: number;
  topIssues: string[];
}

export interface IStateOverviewService {
  getStateStatistics(state: string, year?: number): Promise<StateStatistics>;
  getDistrictOverview(district: string, state: string): Promise<DistrictOverview>;
  getComplianceMetrics(state: string): Promise<ApiResponse<{ complianceScore: number; trend: string }>>;
  getPerformanceReport(state: string, year?: number): Promise<ApiResponse<any>>;
  compareDistricts(state: string): Promise<ApiResponse<{ comparison: DistrictOverview[] }>>;
}
