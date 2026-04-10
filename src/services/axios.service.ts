import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig, AxiosError } from 'axios';
import { API_CONFIG, TOKEN_KEYS } from './config';
import { ApiResponse } from './interfaces';

/**
 * Enhanced Axios instance with interceptors for authentication and error handling
 */
class AxiosService {
  private axiosInstance: AxiosInstance;
  private refreshTokenRequest: Promise<string> | null = null;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupRequestInterceptor();
    this.setupResponseInterceptor();
  }

  /**
   * Request interceptor to add JWT token to headers
   */
  private setupRequestInterceptor(): void {
    this.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = this.getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error: AxiosError) => {
        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Response interceptor to handle token refresh and errors
   */
  private setupResponseInterceptor(): void {
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Handle 401 Unauthorized - attempt token refresh
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            const newToken = await this.refreshAccessToken();
            if (newToken) {
              originalRequest.headers.Authorization = `Bearer ${newToken}`;
              return this.axiosInstance(originalRequest);
            }
          } catch (refreshError) {
            this.logout();
            window.location.href = '/login';
            return Promise.reject(refreshError);
          }
        }

        return Promise.reject(this.handleError(error));
      }
    );
  }

  /**
   * Refresh access token using refresh token
   */
  private async refreshAccessToken(): Promise<string | null> {
    // Prevent multiple refresh requests
    if (this.refreshTokenRequest) {
      return this.refreshTokenRequest;
    }

    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      return null;
    }

    this.refreshTokenRequest = new Promise(async (resolve, reject) => {
      try {
        const response = await axios.post(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.REFRESH}`, {
          refresh_token: refreshToken,
        });

        const { access_token } = response.data;
        this.setToken(access_token);
        this.refreshTokenRequest = null;
        resolve(access_token);
      } catch (error) {
        this.refreshTokenRequest = null;
        reject(error);
      }
    });

    return this.refreshTokenRequest;
  }

  /**
   * Handle errors and return formatted error response
   */
  private handleError(error: AxiosError): ApiResponse<any> {
    const response = error.response;

    if (response) {
      return {
        success: false,
        error: response.data?.error || error.message,
        message: response.data?.message || `HTTP ${response.status}`,
      };
    }

    return {
      success: false,
      error: error.message || 'Network error',
      message: 'An error occurred while processing your request',
    };
  }

  // Token management
  private getToken(): string | null {
    return localStorage.getItem(TOKEN_KEYS.ACCESS);
  }

  private getRefreshToken(): string | null {
    return localStorage.getItem(TOKEN_KEYS.REFRESH);
  }

  private setToken(token: string): void {
    localStorage.setItem(TOKEN_KEYS.ACCESS, token);
  }

  private logout(): void {
    localStorage.removeItem(TOKEN_KEYS.ACCESS);
    localStorage.removeItem(TOKEN_KEYS.REFRESH);
    localStorage.removeItem(TOKEN_KEYS.USER);
  }

  // HTTP Methods
  public get<T = any>(url: string, config?: any): Promise<AxiosResponse<T>> {
    return this.axiosInstance.get<T>(url, config);
  }

  public post<T = any>(url: string, data?: any, config?: any): Promise<AxiosResponse<T>> {
    return this.axiosInstance.post<T>(url, data, config);
  }

  public put<T = any>(url: string, data?: any, config?: any): Promise<AxiosResponse<T>> {
    return this.axiosInstance.put<T>(url, data, config);
  }

  public patch<T = any>(url: string, data?: any, config?: any): Promise<AxiosResponse<T>> {
    return this.axiosInstance.patch<T>(url, data, config);
  }

  public delete<T = any>(url: string, config?: any): Promise<AxiosResponse<T>> {
    return this.axiosInstance.delete<T>(url, config);
  }

  public getInstance(): AxiosInstance {
    return this.axiosInstance;
  }
}

export const axiosService = new AxiosService();
