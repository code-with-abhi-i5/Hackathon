import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IBlockchainService,
  ApiResponse,
} from '../interfaces';

export class BlockchainService implements IBlockchainService {
  /**
   * Record complaint hash on blockchain
   */
  async recordComplaintHash(
    complaintId: number,
    dataHash: string
  ): Promise<ApiResponse<{ blockchainHash: string }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ blockchainHash: string }>
      >(`${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/complaint/${complaintId}`, {
        data_hash: dataHash,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Record land record hash on blockchain
   */
  async recordLandRecordHash(
    landRecordId: number,
    dataHash: string
  ): Promise<ApiResponse<{ blockchainHash: string }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ blockchainHash: string }>
      >(`${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/land-record/${landRecordId}`, {
        data_hash: dataHash,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Record contract hash on blockchain
   */
  async recordContractHash(
    contractId: number,
    dataHash: string
  ): Promise<ApiResponse<{ blockchainHash: string }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ blockchainHash: string }>
      >(`${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/contract/${contractId}`, {
        data_hash: dataHash,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Record budget hash on blockchain
   */
  async recordBudgetHash(
    budgetId: number,
    dataHash: string
  ): Promise<ApiResponse<{ blockchainHash: string }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ blockchainHash: string }>
      >(`${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/budget/${budgetId}`, {
        data_hash: dataHash,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Verify complaint hash on blockchain
   */
  async verifyComplaintHash(
    complaintId: number,
    blockchainHash: string
  ): Promise<ApiResponse<{ verified: boolean }>> {
    try {
      const response = await axiosService.post<ApiResponse<{ verified: boolean }>>(
        `${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/verify/complaint/${complaintId}`,
        { blockchain_hash: blockchainHash }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Verify land record hash on blockchain
   */
  async verifyLandRecordHash(
    landRecordId: number,
    blockchainHash: string
  ): Promise<ApiResponse<{ verified: boolean }>> {
    try {
      const response = await axiosService.post<ApiResponse<{ verified: boolean }>>(
        `${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/verify/land-record/${landRecordId}`,
        { blockchain_hash: blockchainHash }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Mint NFT for land record
   */
  async mintNFT(
    landRecordId: number,
    tokenMetadata: any
  ): Promise<ApiResponse<{ nftTokenId: string }>> {
    try {
      const response = await axiosService.post<ApiResponse<{ nftTokenId: string }>>(
        `${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/nft/mint/${landRecordId}`,
        tokenMetadata
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get transaction status
   */
  async getTransactionStatus(
    hash: string
  ): Promise<ApiResponse<{ status: 'pending' | 'confirmed' | 'failed' }>> {
    try {
      const response = await axiosService.get<
        ApiResponse<{ status: 'pending' | 'confirmed' | 'failed' }>
      >(`${API_CONFIG.ENDPOINTS.BLOCKCHAIN}/transaction/${hash}`);
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Blockchain operation failed';
    return new Error(message);
  }
}

export const blockchainService = new BlockchainService();
