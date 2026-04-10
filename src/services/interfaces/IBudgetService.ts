import { BudgetEntry, ApiResponse } from './models';

export interface CreateBudgetEntryRequest {
  department: string;
  fiscal_year: string;
  category: string;
  allocated_amount: number;
}

export interface IBudgetService {
  createBudgetEntry(entry: CreateBudgetEntryRequest): Promise<BudgetEntry>;
  getBudgetEntries(filters?: { department?: string; fiscal_year?: string }): Promise<BudgetEntry[]>;
  getBudgetById(id: number): Promise<BudgetEntry>;
  updateSpentAmount(id: number, amount: number): Promise<BudgetEntry>;
  detectAnomalies(department?: string): Promise<ApiResponse<BudgetEntry[]>>;
  getBudgetByDepartmentAndYear(department: string, fiscal_year: string): Promise<BudgetEntry[]>;
  calculateBudgetUtilization(department: string, fiscal_year: string): Promise<ApiResponse<{ utilized: number; percentage: number }>>;
}
