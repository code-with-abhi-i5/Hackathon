/**
 * React Hooks for Service Layer - Provides easy access to services from React components
 * NOTE: Only use these if you're building a React frontend
 */

import { useState, useCallback, useEffect } from 'react';
import { serviceFactory } from './factory';
import { ApiResponse } from './interfaces';

/**
 * Generic hook for async operations
 */
export function useAsync<T>(
  asyncFunction: () => Promise<T>,
  immediate = true
) {
  const [status, setStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async () => {
    setStatus('pending');
    setData(null);
    setError(null);
    try {
      const response = await asyncFunction();
      setData(response);
      setStatus('success');
    } catch (error) {
      setError(error instanceof Error ? error : new Error(String(error)));
      setStatus('error');
    }
  }, [asyncFunction]);

  useEffect(() => {
    if (immediate) {
      execute();
    }
  }, [execute, immediate]);

  return { execute, status, data, error };
}

/**
 * Hook for authentication
 */
export function useAuth() {
  const authService = serviceFactory.getAuthService();

  const login = useCallback(
    async (email: string, password: string) => {
      return authService.login(email, password);
    },
    [authService]
  );

  const register = useCallback(
    async (email: string, password: string, role?: string) => {
      return authService.register({
        email,
        password,
        role: role as any,
      });
    },
    [authService]
  );

  const logout = useCallback(
    async (userId: number) => {
      return authService.logout(userId);
    },
    [authService]
  );

  return { login, register, logout };
}

/**
 * Hook for complaints
 */
export function useComplaints() {
  const complaintService = serviceFactory.getComplaintService();

  const submitComplaint = useCallback(
    async (complaint: any, userId?: number) => {
      return complaintService.submitComplaint(complaint, userId);
    },
    [complaintService]
  );

  const getComplaints = useCallback(
    async (filters?: any) => {
      return complaintService.getComplaints(filters);
    },
    [complaintService]
  );

  const getComplaintById = useCallback(
    async (id: number) => {
      return complaintService.getComplaintById(id);
    },
    [complaintService]
  );

  return { submitComplaint, getComplaints, getComplaintById };
}

/**
 * Hook for land records
 */
export function useLandRecords() {
  const landRecordService = serviceFactory.getLandRecordService();

  const createLandRecord = useCallback(
    async (record: any) => {
      return landRecordService.createLandRecord(record);
    },
    [landRecordService]
  );

  const getLandRecords = useCallback(
    async (filters?: any) => {
      return landRecordService.getLandRecords(filters);
    },
    [landRecordService]
  );

  return { createLandRecord, getLandRecords };
}

/**
 * Hook for budget
 */
export function useBudget() {
  const budgetService = serviceFactory.getBudgetService();

  const getBudgetEntries = useCallback(
    async (filters?: any) => {
      return budgetService.getBudgetEntries(filters);
    },
    [budgetService]
  );

  const detectAnomalies = useCallback(
    async (department?: string) => {
      return budgetService.detectAnomalies(department);
    },
    [budgetService]
  );

  return { getBudgetEntries, detectAnomalies };
}

/**
 * Hook for intelligence/analytics
 */
export function useIntelligence() {
  const intelligenceService = serviceFactory.getProjectIntelligenceService();

  const generateInsights = useCallback(
    async (department?: string) => {
      return intelligenceService.generateInsights(department);
    },
    [intelligenceService]
  );

  const detectAnomalies = useCallback(
    async (type: 'budget' | 'complaints' | 'contracts') => {
      return intelligenceService.detectAnomalies(type);
    },
    [intelligenceService]
  );

  return { generateInsights, detectAnomalies };
}

/**
 * Hook for state overview
 */
export function useStateOverview() {
  const stateOverviewService = serviceFactory.getStateOverviewService();

  const getStateStatistics = useCallback(
    async (state: string, year?: number) => {
      return stateOverviewService.getStateStatistics(state, year);
    },
    [stateOverviewService]
  );

  const getDistrictOverview = useCallback(
    async (district: string, state: string) => {
      return stateOverviewService.getDistrictOverview(district, state);
    },
    [stateOverviewService]
  );

  return { getStateStatistics, getDistrictOverview };
}
