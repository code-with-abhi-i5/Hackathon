import { ApiResponse } from './models';

export interface IBlockchainService {
  recordComplaintHash(complaintId: number, dataHash: string): Promise<ApiResponse<{ blockchainHash: string }>>;
  recordLandRecordHash(landRecordId: number, dataHash: string): Promise<ApiResponse<{ blockchainHash: string }>>;
  recordContractHash(contractId: number, dataHash: string): Promise<ApiResponse<{ blockchainHash: string }>>;
  recordBudgetHash(budgetId: number, dataHash: string): Promise<ApiResponse<{ blockchainHash: string }>>;
  verifyComplaintHash(complaintId: number, blockchainHash: string): Promise<ApiResponse<{ verified: boolean }>>;
  verifyLandRecordHash(landRecordId: number, blockchainHash: string): Promise<ApiResponse<{ verified: boolean }>>;
  mintNFT(landRecordId: number, tokenMetadata: any): Promise<ApiResponse<{ nftTokenId: string }>>;
  getTransactionStatus(hash: string): Promise<ApiResponse<{ status: 'pending' | 'confirmed' | 'failed' }>>;
}
