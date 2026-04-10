import axios, { AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { API_CONFIG } from './config';

const BASE_URL = API_CONFIG.BASE_URL;

class ApiClient {
  private axiosInstance: AxiosInstance;

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor to add JWT token
    this.axiosInstance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor to handle token refresh
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,
      async (error) => {
        const originalRequest = error.config;
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          try {
            const refreshToken = localStorage.getItem('refresh_token');
            if (refreshToken) {
              const response = await axios.post(`${BASE_URL}/auth/refresh`, {
                refresh_token: refreshToken,
              });
              const { access_token } = response.data;
              localStorage.setItem('access_token', access_token);
              originalRequest.headers.Authorization = `Bearer ${access_token}`;
              return this.axiosInstance(originalRequest);
            }
          } catch (refreshError) {
            // Refresh failed, logout user
            localStorage.removeItem('access_token');
            localStorage.removeItem('refresh_token');
            window.location.href = '/login'; // Redirect to login
          }
        }
        return Promise.reject(error);
      }
    );
  }

  // Auth methods
  async login(email: string, password: string): Promise<any> {
    const response = await this.axiosInstance.post('/auth/login', { email, password });
    const { access_token, refresh_token } = response.data;
    localStorage.setItem('access_token', access_token);
    localStorage.setItem('refresh_token', refresh_token);
    return response.data;
  }

  async register(userData: any): Promise<any> {
    const response = await this.axiosInstance.post('/auth/register', userData);
    return response.data;
  }

  logout(): void {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  }

  // Generic methods
  get(url: string, config?: any): Promise<AxiosResponse> {
    return this.axiosInstance.get(url, config);
  }

  post(url: string, data?: any, config?: any): Promise<AxiosResponse> {
    return this.axiosInstance.post(url, data, config);
  }

  put(url: string, data?: any, config?: any): Promise<AxiosResponse> {
    return this.axiosInstance.put(url, data, config);
  }

  delete(url: string, config?: any): Promise<AxiosResponse> {
    return this.axiosInstance.delete(url, config);
  }
}

export const apiClient = new ApiClient();