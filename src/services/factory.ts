/**
 * Service Factory - Provides centralized access to all services
 */

import {
  authService,
  complaintService,
  landRecordService,
  contractService,
  budgetService,
  rtiService,
  blockchainService,
  chatbotService,
  stateOverviewService,
  projectIntelligenceService,
} from './implementations';

export class ServiceFactory {
  private static instance: ServiceFactory;

  private constructor() {}

  static getInstance(): ServiceFactory {
    if (!ServiceFactory.instance) {
      ServiceFactory.instance = new ServiceFactory();
    }
    return ServiceFactory.instance;
  }

  getAuthService() {
    return authService;
  }

  getComplaintService() {
    return complaintService;
  }

  getLandRecordService() {
    return landRecordService;
  }

  getContractService() {
    return contractService;
  }

  getBudgetService() {
    return budgetService;
  }

  getRTIService() {
    return rtiService;
  }

  getBlockchainService() {
    return blockchainService;
  }

  getChatbotService() {
    return chatbotService;
  }

  getStateOverviewService() {
    return stateOverviewService;
  }

  getProjectIntelligenceService() {
    return projectIntelligenceService;
  }

  /**
   * Get all services as object - useful for dependency injection
   */
  getAllServices() {
    return {
      auth: authService,
      complaint: complaintService,
      landRecord: landRecordService,
      contract: contractService,
      budget: budgetService,
      rti: rtiService,
      blockchain: blockchainService,
      chatbot: chatbotService,
      stateOverview: stateOverviewService,
      intelligence: projectIntelligenceService,
    };
  }
}

export const serviceFactory = ServiceFactory.getInstance();
