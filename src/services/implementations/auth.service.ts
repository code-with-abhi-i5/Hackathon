import { axiosService } from '../axios.service';
import { API_CONFIG, TOKEN_KEYS } from '../config';
import {
  IAuthService,
  User,
  CreateUserRequest,
  LoginRequest,
  LoginResponse,
  ApiResponse,
} from '../interfaces';

export class AuthService implements IAuthService {
  /**
   * Register a new user
   */
  async register(request: CreateUserRequest): Promise<User> {
    try {
      const response = await axiosService.post<User>(
        `${API_CONFIG.ENDPOINTS.REGISTER}`,
        request
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Login user and store tokens
   */
  async login(email: string, password: string): Promise<LoginResponse> {
    try {
      const response = await axiosService.post<LoginResponse>(
        `${API_CONFIG.ENDPOINTS.LOGIN}`,
        { email, password }
      );

      const { token, user } = response.data;
      localStorage.setItem(TOKEN_KEYS.ACCESS, token);
      localStorage.setItem(TOKEN_KEYS.USER, JSON.stringify(user));

      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Validate JWT token
   */
  async validateToken(token: string): Promise<ApiResponse<User>> {
    try {
      const response = await axiosService.post<ApiResponse<User>>(
        `${API_CONFIG.ENDPOINTS.AUTH}/validate`,
        { token }
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Logout user
   */
  async logout(userId: number): Promise<ApiResponse<{ success: boolean }>> {
    try {
      const response = await axiosService.post<ApiResponse<{ success: boolean }>>(
        `${API_CONFIG.ENDPOINTS.LOGOUT}`,
        { user_id: userId }
      );

      localStorage.removeItem(TOKEN_KEYS.ACCESS);
      localStorage.removeItem(TOKEN_KEYS.REFRESH);
      localStorage.removeItem(TOKEN_KEYS.USER);

      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Refresh access token
   */
  async refreshToken(token: string): Promise<ApiResponse<{ token: string }>> {
    try {
      const response = await axiosService.post<ApiResponse<{ token: string }>>(
        `${API_CONFIG.ENDPOINTS.REFRESH}`,
        { refresh_token: token }
      );

      if (response.data.data?.token) {
        localStorage.setItem(TOKEN_KEYS.ACCESS, response.data.data.token);
      }

      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Update user profile
   */
  async updateUserProfile(userId: number, updates: Partial<User>): Promise<User> {
    try {
      const response = await axiosService.put<User>(
        `${API_CONFIG.ENDPOINTS.AUTH}/${userId}`,
        updates
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  /**
   * Get user by ID
   */
  async getUserById(id: number): Promise<User> {
    try {
      const response = await axiosService.get<User>(
        `${API_CONFIG.ENDPOINTS.AUTH}/${id}`
      );
      return response.data;
    } catch (error: any) {
      throw this.handleError(error);
    }
  }

  private handleError(error: any): Error {
    const message = error.response?.data?.message || error.message || 'Authentication failed';
    return new Error(message);
  }
}

export const authService = new AuthService();
