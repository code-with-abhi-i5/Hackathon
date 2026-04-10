// Mock Service for Development and Testing
// Use this when your backend is not ready yet

import { axiosService } from './axios.service';

/**
 * Mock Data - Replace with real API responses
 */
export const MOCK_DATA = {
  USERS: [
    {
      id: 1,
      email: 'citizen@example.com',
      role: 'citizen',
      aadhaar_hash: 'hash_123',
      preferred_language: 'en',
      token_balance: 100,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
  COMPLAINTS: [
    {
      id: 1,
      user_id: 1,
      category: 'roads',
      description: 'Pothole on Main Street',
      photo_url: 'https://example.com/image.jpg',
      latitude: 28.6139,
      longitude: 77.209,
      address: 'Main Street, Delhi',
      district: 'Central Delhi',
      state: 'Delhi',
      anonymous: false,
      language: 'en',
      status: 'pending',
      severity: 'high',
      department: 'Public Works',
      assigned_officer_id: null,
      blockchain_hash: 'hash_abc123',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
  ],
  LAND_RECORDS: [
    {
      id: 1,
      survey_number: 'SN-12345',
      owner_name: 'John Doe',
      aadhaar_hash: 'hash_456',
      area: 5000,
      district: 'Delhi',
      state: 'Delhi',
      latitude: 28.6139,
      longitude: 77.209,
      document_hash: 'hash_doc',
      blockchain_hash: 'hash_bc123',
      nft_token_id: null,
      disputed: false,
      created_at: new Date().toISOString(),
    },
  ],
  BUDGET_ENTRIES: [
    {
      id: 1,
      department: 'Education',
      fiscal_year: '2025-2026',
      category: 'Salaries',
      allocated_amount: 1000000,
      spent_amount: 500000,
      is_anomaly: false,
      blockchain_hash: 'hash_budget',
      created_at: new Date().toISOString(),
    },
  ],
  CONTRACTS: [
    {
      id: 1,
      department: 'Public Works',
      contractor: 'ABC Construction',
      value: 5000000,
      start_date: new Date().toISOString(),
      end_date: null,
      tender_number: 'TENDER-2025-001',
      status: 'active',
      document_hash: 'hash_contract_doc',
      blockchain_hash: 'hash_contract_bc',
      created_at: new Date().toISOString(),
    },
  ],
};

/**
 * Mock Service Implementation
 */
export class MockService {
  /**
   * Add delay to simulate network latency
   */
  static delay(ms: number = 500) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Mock login
   */
  static async mockLogin(email: string, password: string) {
    await this.delay();
    if (email === 'test@example.com' && password === 'password') {
      const token = 'mock_jwt_token_' + Date.now();
      localStorage.setItem('access_token', token);
      localStorage.setItem('user_data', JSON.stringify(MOCK_DATA.USERS[0]));
      return {
        token,
        user: MOCK_DATA.USERS[0],
      };
    }
    throw new Error('Invalid credentials');
  }

  /**
   * Mock get complaints
   */
  static async mockGetComplaints() {
    await this.delay();
    return MOCK_DATA.COMPLAINTS;
  }

  /**
   * Mock submit complaint
   */
  static async mockSubmitComplaint(complaint: any) {
    await this.delay();
    const newComplaint = {
      id: Date.now(),
      ...complaint,
      blockchain_hash: 'mock_hash_' + Date.now(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    MOCK_DATA.COMPLAINTS.push(newComplaint);
    return newComplaint;
  }

  /**
   * Mock get land records
   */
  static async mockGetLandRecords() {
    await this.delay();
    return MOCK_DATA.LAND_RECORDS;
  }

  /**
   * Mock get budget entries
   */
  static async mockGetBudgetEntries() {
    await this.delay();
    return MOCK_DATA.BUDGET_ENTRIES;
  }

  /**
   * Mock detect anomalies
   */
  static async mockDetectAnomalies() {
    await this.delay();
    return {
      success: true,
      data: {
        anomalies: [
          {
            id: 1,
            type: 'budget',
            severity: 'high',
            description: 'Budget overspent by 20%',
          },
        ],
      },
    };
  }

  /**
   * Mock generate insights
   */
  static async mockGenerateInsights() {
    await this.delay();
    return {
      success: true,
      data: {
        insights: [
          {
            type: 'trend',
            title: 'Increasing Complaints',
            description: 'Complaint volume increased 15% this month',
            severity: 'medium',
            actionable: true,
            data: { trend: 'up', percentage: 15 },
          },
          {
            type: 'anomaly',
            title: 'Budget Anomaly Detected',
            description: 'Department X spending 50% more than allocated',
            severity: 'high',
            actionable: true,
            data: { department: 'X', percentage: 50 },
          },
        ],
      },
    };
  }
}

/**
 * Mock Interceptor - Enable to use mock data
 * Usage: enableMockInterceptor()
 */
export function enableMockInterceptor() {
  const instance = axiosService.getInstance();

  instance.interceptors.request.use((config) => {
    // Add mock flag to config
    (config as any).mock = true;
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    async (error) => {
      const config = error.config as any;

      // Handle mocked requests
      if (config?.url?.includes('/complaints/submit') && config.mock) {
        return {
          data: await MockService.mockSubmitComplaint(config.data),
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        };
      }

      if (config?.url?.includes('/complaints') && config.mock && config.method === 'get') {
        return {
          data: await MockService.mockGetComplaints(),
          status: 200,
          statusText: 'OK',
          headers: {},
          config,
        };
      }

      // ... Add more mock routes as needed

      return Promise.reject(error);
    }
  );
}

/**
 * Testing Utilities
 */
export const TestUtils = {
  /**
   * Clear all mock data
   */
  clearMockData() {
    Object.keys(MOCK_DATA).forEach((key) => {
      (MOCK_DATA as any)[key] = [];
    });
  },

  /**
   * Reset mock data to initial state
   */
  resetMockData() {
    // Re-initialize with default data
    location.reload();
  },

  /**
   * Get mock data
   */
  getMockData() {
    return MOCK_DATA;
  },

  /**
   * Add mock complaint
   */
  addMockComplaint(complaint: any) {
    const newComplaint = {
      id: MOCK_DATA.COMPLAINTS.length + 1,
      ...complaint,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    MOCK_DATA.COMPLAINTS.push(newComplaint);
    return newComplaint;
  },

  /**
   * Simulate error response
   */
  simulateError(message: string) {
    throw new Error(message);
  },

  /**
   * Simulate network timeout
   */
  async simulateTimeout(ms: number = 5000) {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Network timeout')), ms)
    );
  },

  /**
   * Verify API call was made
   */
  verifyApiCall(method: string, url: string) {
    // Implementation depends on your http client
    console.log(`Verified ${method} call to ${url}`);
  },
};

/**
 * Testing Examples
 */
export const TestExamples = {
  /**
   * Test complaint submission
   */
  async testSubmitComplaint() {
    try {
      const mockComplaint = {
        category: 'roads',
        description: 'Test complaint',
        latitude: 28.6139,
        longitude: 77.209,
        address: 'Test Address',
        district: 'Test District',
        state: 'Test State',
      };
      const result = await MockService.mockSubmitComplaint(mockComplaint);
      console.log('✓ Submit complaint test passed:', result);
      return result;
    } catch (error) {
      console.error('✗ Submit complaint test failed:', error);
    }
  },

  /**
   * Test login
   */
  async testLogin() {
    try {
      const result = await MockService.mockLogin('test@example.com', 'password');
      console.log('✓ Login test passed:', result);
      return result;
    } catch (error) {
      console.error('✗ Login test failed:', error);
    }
  },

  /**
   * Test error handling
   */
  async testErrorHandling() {
    try {
      const result = await MockService.mockLogin('wrong@email.com', 'wrong');
      console.log('✗ Error handling test failed: Should have thrown error');
    } catch (error) {
      console.log('✓ Error handling test passed:', (error as Error).message);
    }
  },

  /**
   * Test data retrieval
   */
  async testDataRetrieval() {
    try {
      const complaints = await MockService.mockGetComplaints();
      const landRecords = await MockService.mockGetLandRecords();
      const budget = await MockService.mockGetBudgetEntries();

      console.log('✓ Data retrieval test passed');
      console.log(`  - Complaints: ${complaints.length}`);
      console.log(`  - Land Records: ${landRecords.length}`);
      console.log(`  - Budget Entries: ${budget.length}`);
    } catch (error) {
      console.error('✗ Data retrieval test failed:', error);
    }
  },

  /**
   * Run all tests
   */
  async runAllTests() {
    console.log('Running mock service tests...\n');
    await this.testLogin();
    await this.testErrorHandling();
    await this.testSubmitComplaint();
    await this.testDataRetrieval();
    console.log('\nTests complete!');
  },
};

/**
 * Usage in main.ts or during development:
 *
 * import { MockService, enableMockInterceptor, TestExamples } from '@services/mock';
 *
 * // Run tests
 * TestExamples.runAllTests();
 *
 * // Enable mock mode (optional, use interceptor approach above instead)
 * MockService.mockLogin('test@example.com', 'password');
 */
