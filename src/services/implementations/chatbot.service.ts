import { axiosService } from '../axios.service';
import { API_CONFIG } from '../config';
import {
  IChatbotService,
  ApiResponse,
} from '../interfaces';

export class ChatbotService implements IChatbotService {
  /**
   * Send message to chatbot
   */
  async sendMessage(
    userId: number,
    message: string,
    language?: string
  ): Promise<ApiResponse<{ response: string; suggestions: string[] }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ response: string; suggestions: string[] }>
      >(`${API_CONFIG.ENDPOINTS.CHATBOT}/message`, {
        user_id: userId,
        message,
        language: language || 'en',
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get conversation history
   */
  async getConversationHistory(
    userId: number
  ): Promise<ApiResponse<{ messages: any[] }>> {
    try {
      const response = await axiosService.get<ApiResponse<{ messages: any[] }>>(
        `${API_CONFIG.ENDPOINTS.CHATBOT}/history/${userId}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Clear conversation
   */
  async clearConversation(
    userId: number
  ): Promise<ApiResponse<{ success: boolean }>> {
    try {
      const response = await axiosService.delete<ApiResponse<{ success: boolean }>>(
        `${API_CONFIG.ENDPOINTS.CHATBOT}/history/${userId}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Categorize complaint text
   */
  async categorizeComplaint(
    description: string
  ): Promise<ApiResponse<{ category: string; confidence: number }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ category: string; confidence: number }>
      >(`${API_CONFIG.ENDPOINTS.CHATBOT}/categorize`, {
        description,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Detect language
   */
  async detectLanguage(
    text: string
  ): Promise<ApiResponse<{ language: string; confidence: number }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ language: string; confidence: number }>
      >(`${API_CONFIG.ENDPOINTS.CHATBOT}/detect-language`, {
        text,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Translate text
   */
  async translateText(
    text: string,
    targetLanguage: string
  ): Promise<ApiResponse<{ translatedText: string }>> {
    try {
      const response = await axiosService.post<
        ApiResponse<{ translatedText: string }>
      >(`${API_CONFIG.ENDPOINTS.CHATBOT}/translate`, {
        text,
        target_language: targetLanguage,
      });
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Chatbot operation failed';
    return new Error(message);
  }
}

export const chatbotService = new ChatbotService();
