import { User, CreateUserRequest, ApiResponse } from './models';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface IAuthService {
  register(request: CreateUserRequest): Promise<User>;
  login(email: string, password: string): Promise<LoginResponse>;
  validateToken(token: string): Promise<ApiResponse<User>>;
  logout(userId: number): Promise<ApiResponse<{ success: boolean }>>;
  refreshToken(token: string): Promise<ApiResponse<{ token: string }>>;
  updateUserProfile(userId: number, updates: Partial<User>): Promise<User>;
  getUserById(id: number): Promise<User>;
}
