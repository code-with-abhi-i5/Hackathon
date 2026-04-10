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

/**
 * Central service container for dependency injection
 * Provides access to all services with a single import
 */
export class ServiceContainer {
  auth = authService;
  complaints = complaintService;
  landRecords = landRecordService;
  contracts = contractService;
  budget = budgetService;
  rti = rtiService;
  blockchain = blockchainService;
  chatbot = chatbotService;
  stateOverview = stateOverviewService;
  intelligence = projectIntelligenceService;

  // Singleton instance
  private static instance: ServiceContainer;

  private constructor() {}

  static getInstance(): ServiceContainer {
    if (!ServiceContainer.instance) {
      ServiceContainer.instance = new ServiceContainer();
    }
    return ServiceContainer.instance;
  }
}

export const services = ServiceContainer.getInstance();
