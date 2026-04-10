import { useCallback, useEffect, useState } from 'react';
import { ApiResponse } from '../interfaces';
import { parseApiError } from '../utils';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Generic hook for API calls
 */
export function useApi<T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = []
): UseApiState<T> & { refetch: () => Promise<void> } {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  const refetch = useCallback(async () => {
    setState({ data: null, loading: true, error: null });
    try {
      const result = await apiCall();
      setState({ data: result, loading: false, error: null });
    } catch (error) {
      setState({ data: null, loading: false, error: parseApiError(error) });
    }
  }, [apiCall]);

  useEffect(() => {
    refetch();
  }, dependencies);

  return { ...state, refetch };
}

/**
 * Hook for tracked API calls with loading/error states
 */
export function useApiMutation<TInput, TOutput>(
  apiCall: (input: TInput) => Promise<TOutput>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = useCallback(
    async (input: TInput): Promise<TOutput | null> => {
      setLoading(true);
      setError(null);
      try {
        const result = await apiCall(input);
        setLoading(false);
        return result;
      } catch (err) {
        const errorMessage = parseApiError(err);
        setError(errorMessage);
        setLoading(false);
        return null;
      }
    },
    [apiCall]
  );

  return { mutate, loading, error };
}

/**
 * Hook for authentication state
 */
export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const userData = localStorage.getItem('user_data');
    if (userData) {
      try {
        setUser(JSON.parse(userData));
        setIsAuthenticated(true);
      } catch {
        localStorage.removeItem('user_data');
        setIsAuthenticated(false);
      }
    }
  }, []);

  return { user, isAuthenticated };
}

/**
 * Hook for paginated API calls
 */
export function useApiPagination<T>(
  apiCall: (page: number, limit: number) => Promise<T[]>,
  limit: number = 10
) {
  const [page, setPage] = useState(1);
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const loadMore = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiCall(page, limit);
      setData((prev) => [...prev, ...result]);
      setHasMore(result.length === limit);
      setPage((prev) => prev + 1);
      setError(null);
    } catch (err) {
      setError(parseApiError(err));
    } finally {
      setLoading(false);
    }
  }, [page, limit, apiCall]);

  useEffect(() => {
    loadMore();
  }, []);

  return { data, loading, error, hasMore, loadMore };
}

/**
 * Hook for form submission with API call
 */
export function useApiForm<TFormData, TResponse>(
  onSubmit: (data: TFormData) => Promise<TResponse>,
  onSuccess?: (response: TResponse) => void,
  onError?: (error: string) => void
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (formData: TFormData) => {
      setLoading(true);
      setError(null);
      try {
        const response = await onSubmit(formData);
        setLoading(false);
        onSuccess?.(response);
        return response;
      } catch (err) {
        const errorMessage = parseApiError(err);
        setError(errorMessage);
        setLoading(false);
        onError?.(errorMessage);
        return null;
      }
    },
    [onSubmit, onSuccess, onError]
  );

  return { handleSubmit, loading, error };
}
