import { ApiResponse } from './models';

export interface IntelligenceInsight {
  type: 'anomaly' | 'trend' | 'prediction' | 'recommendation';
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  data: any;
  actionable: boolean;
}

export interface IProjectIntelligenceService {
  generateInsights(department?: string, timeFrame?: number): Promise<ApiResponse<{ insights: IntelligenceInsight[] }>>;
  detectAnomalies(type: 'budget' | 'complaints' | 'contracts'): Promise<ApiResponse<{ anomalies: any[] }>>;
  predictTrends(metric: string, months?: number): Promise<ApiResponse<{ forecast: any[] }>>;
  generateRecommendations(): Promise<ApiResponse<{ recommendations: string[] }>>;
  analyzeComplaintPatterns(district?: string): Promise<ApiResponse<{ patterns: any[] }>>;
}
