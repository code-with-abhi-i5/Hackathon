import { ApiResponse } from './models';

export interface IChatbotService {
  sendMessage(userId: number, message: string, language?: string): Promise<ApiResponse<{ response: string; suggestions: string[] }>>;
  getConversationHistory(userId: number): Promise<ApiResponse<{ messages: any[] }>>;
  clearConversation(userId: number): Promise<ApiResponse<{ success: boolean }>>;
  categorizeComplaint(description: string): Promise<ApiResponse<{ category: string; confidence: number }>>;
  detectLanguage(text: string): Promise<ApiResponse<{ language: string; confidence: number }>>;
  translateText(text: string, targetLanguage: string): Promise<ApiResponse<{ translatedText: string }>>;
}
