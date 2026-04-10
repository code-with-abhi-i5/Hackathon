import { GovernmentContract, ApiResponse } from './models';

export interface CreateContractRequest {
  department: string;
  contractor: string;
  value: number;
  start_date: string;
  end_date?: string;
  tender_number: string;
}

export interface IContractService {
  createContract(contract: CreateContractRequest): Promise<GovernmentContract>;
  getContracts(filters?: { department?: string; status?: string }): Promise<GovernmentContract[]>;
  getContractById(id: number): Promise<GovernmentContract>;
  updateContractStatus(id: number, status: 'active' | 'completed' | 'cancelled'): Promise<GovernmentContract>;
  analyzeContractValue(id: number): Promise<ApiResponse<{ analysis: string; flagged: boolean }>>;
  getAllContractsByDepartment(department: string): Promise<GovernmentContract[]>;
}
