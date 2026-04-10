// TypeScript interfaces for the Civic & Government Transparency Platform

// User interface
export interface User {
  id: number;
  email: string;
  role: 'citizen' | 'officer' | 'admin' | 'auditor';
  aadhaar_hash: string;
  preferred_language: string;
  token_balance: number;
  created_at: string;
  updated_at: string;
}

// Complaint interface
export interface Complaint {
  id: number;
  user_id?: number; // Optional for anonymous complaints
  category: string; // e.g., 'roads', 'water', 'electricity', etc.
  description: string;
  photo_url?: string;
  latitude: number;
  longitude: number;
  address: string;
  district: string;
  state: string;
  anonymous: boolean;
  language: string;
  status: 'pending' | 'verified' | 'assigned' | 'in_progress' | 'resolved' | 'rejected';
  severity: 'low' | 'medium' | 'high' | 'urgent';
  department: string;
  assigned_officer_id?: number;
  blockchain_hash: string;
  created_at: string;
  updated_at: string;
}

// Complaint Update interface
export interface ComplaintUpdate {
  id: number;
  complaint_id: number;
  officer_id: number;
  status: string;
  note: string;
  created_at: string;
}

// Land Record interface
export interface LandRecord {
  id: number;
  survey_number: string;
  owner_name: string;
  aadhaar_hash: string;
  area: number;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  document_hash: string;
  blockchain_hash: string;
  nft_token_id?: string;
  disputed: boolean;
  created_at: string;
}

// Government Contract interface
export interface GovernmentContract {
  id: number;
  department: string;
  contractor: string;
  value: number;
  start_date: string;
  end_date?: string;
  tender_number: string;
  status: 'active' | 'completed' | 'cancelled';
  document_hash: string;
  blockchain_hash: string;
  created_at: string;
}

// Budget Entry interface
export interface BudgetEntry {
  id: number;
  department: string;
  fiscal_year: string;
  category: string;
  allocated_amount: number;
  spent_amount: number;
  is_anomaly: boolean;
  blockchain_hash: string;
  created_at: string;
}

// RTI Request interface
export interface RTIRequest {
  id: number;
  user_id: number;
  department: string;
  subject: string;
  description: string;
  status: 'submitted' | 'processing' | 'responded' | 'rejected';
  due_date: string;
  response?: string;
  created_at: string;
  updated_at: string;
}

// Request/Response DTOs

// Complaint creation request DTO
export interface CreateComplaintRequest {
  category: string;
  description: string;
  photo_url?: string;
  latitude: number;
  longitude: number;
  address: string;
  district: string;
  state: string;
  anonymous?: boolean;
  language?: string;
  severity?: 'low' | 'medium' | 'high' | 'urgent';
}

// User registration request DTO
export interface CreateUserRequest {
  email: string;
  password: string;
  role?: 'citizen' | 'officer' | 'admin' | 'auditor';
  aadhaar_hash?: string;
  preferred_language?: string;
}

// RTI Request creation DTO
export interface CreateRTIRequest {
  department: string;
  subject: string;
  description: string;
}

// Land Record creation DTO
export interface CreateLandRecordRequest {
  survey_number: string;
  owner_name: string;
  aadhaar_hash: string;
  area: number;
  district: string;
  state: string;
  latitude: number;
  longitude: number;
  document_hash: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}