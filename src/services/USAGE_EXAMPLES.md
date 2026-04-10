/**
 * Usage Examples - How to use the Axios Service Layer
 */

// ============ 1. IMPORT INDIVIDUAL SERVICES ============
import {
  authService,
  complaintService,
  landRecordService,
  budgetService,
} from '@services';

// ============ 2. OR USE SERVICE CONTAINER ============
import { services } from '@services/service-container';

// ============ 3. OR USE HOOKS (React) ============
import { useApi, useApiMutation, useAuth } from '@services/hooks';

// ============ AUTHENTICATION EXAMPLES ============

// Register a new user
async function registerUser() {
  try {
    const user = await authService.register({
      email: 'user@example.com',
      password: 'password123',
      role: 'citizen',
      preferred_language: 'en',
    });
    console.log('User registered:', user);
  } catch (error) {
    console.error('Registration failed:', error.message);
  }
}

// Login
async function loginUser() {
  try {
    const response = await authService.login('user@example.com', 'password123');
    console.log('Logged in:', response.user);
    // Token is automatically stored in localStorage
  } catch (error) {
    console.error('Login failed:', error.message);
  }
}

// ============ COMPLAINT EXAMPLES ============

// Submit a complaint
async function submitComplaint() {
  try {
    const complaint = await services.complaints.submitComplaint(
      {
        category: 'roads',
        description: 'Pothole on Main Street',
        latitude: 28.6139,
        longitude: 77.209,
        address: 'Main Street, Delhi',
        district: 'Central Delhi',
        state: 'Delhi',
        severity: 'medium',
      },
      123 // userId
    );
    console.log('Complaint submitted:', complaint);
  } catch (error) {
    console.error('Failed to submit complaint:', error.message);
  }
}

// Get complaints with filters
async function getComplaints() {
  try {
    const complaints = await complaintService.getComplaints({
      status: 'pending',
      district: 'Central Delhi',
    });
    console.log('Complaints:', complaints);
  } catch (error) {
    console.error('Failed to fetch complaints:', error.message);
  }
}

// Update complaint status
async function updateComplaint() {
  try {
    const updated = await complaintService.updateComplaintStatus(
      1, // complaintId
      'in_progress',
      'Officer assigned'
    );
    console.log('Complaint updated:', updated);
  } catch (error) {
    console.error('Failed to update complaint:', error.message);
  }
}

// ============ LAND RECORDS EXAMPLES ============

// Create land record
async function createLandRecord() {
  try {
    const record = await landRecordService.createLandRecord({
      survey_number: 'SN-12345',
      owner_name: 'John Doe',
      aadhaar_hash: 'hash_of_aadhaar',
      area: 5000,
      district: 'Delhi',
      state: 'Delhi',
      latitude: 28.6139,
      longitude: 77.209,
      document_hash: 'hash_of_document',
    });
    console.log('Land record created:', record);
  } catch (error) {
    console.error('Failed to create land record:', error.message);
  }
}

// Get land records with filters
async function getLandRecords() {
  try {
    const records = await landRecordService.getLandRecords({
      district: 'Delhi',
      disputed: false,
    });
    console.log('Land records:', records);
  } catch (error) {
    console.error('Failed to fetch land records:', error.message);
  }
}

// ============ BUDGET EXAMPLES ============

// Get budget utilization
async function getBudgetUtilization() {
  try {
    const result = await budgetService.calculateBudgetUtilization(
      'Education',
      '2025-2026'
    );
    console.log('Budget utilization:', result);
  } catch (error) {
    console.error('Failed to fetch budget utilization:', error.message);
  }
}

// Detect budget anomalies
async function detectBudgetAnomalies() {
  try {
    const result = await services.budget.detectAnomalies('Education');
    console.log('Anomalies detected:', result);
  } catch (error) {
    console.error('Failed to detect anomalies:', error.message);
  }
}

// ============ REACT HOOKS EXAMPLES ============

// Function component using hooks
function ComplaintsList() {
  // Fetch complaints on mount
  const { data: complaints, loading, error, refetch } = useApi(
    () => complaintService.getComplaints({ status: 'pending' })
  );

  // Mutation for updating complaint status
  const { mutate: updateStatus, loading: updating } = useApiMutation(
    (values) => complaintService.updateComplaintStatus(values.id, values.status)
  );

  // Check authentication
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>My Complaints</h1>
      <button onClick={refetch}>Refresh</button>
      {complaints?.map((complaint) => (
        <div key={complaint.id}>
          <h3>{complaint.category}</h3>
          <p>{complaint.description}</p>
          <button
            onClick={() => updateStatus({ id: complaint.id, status: 'in_progress' })}
            disabled={updating}
          >
            Mark as In Progress
          </button>
        </div>
      ))}
    </div>
  );
}

// ============ ERROR HANDLING ============

// Using utility functions
import { parseApiError, createSuccessResponse, retryWithBackoff } from '@services/utils';

async function robustApiCall() {
  try {
    // Retry with exponential backoff
    const result = await retryWithBackoff(
      () => services.complaints.getComplaints(),
      3,
      1000
    );
    console.log(createSuccessResponse(result, 'Fetched complaints successfully'));
  } catch (error) {
    console.error('Error:', parseApiError(error));
  }
}

// ============ BLOCKCHAIN EXAMPLES ============

// Record complaint on blockchain
async function recordComplaintBlockchain() {
  try {
    const result = await services.blockchain.recordComplaintHash(1, 'hash_of_complaint_data');
    console.log('Blockchain hash:', result.data?.blockchainHash);
  } catch (error) {
    console.error('Failed to record on blockchain:', error.message);
  }
}

// Mint NFT for land record
async function mintLandNFT() {
  try {
    const result = await services.blockchain.mintNFT(1, {
      metadata: {
        name: 'Land Plot',
        description: 'Land record NFT',
        properties: {
          area: 5000,
          location: 'Delhi',
        },
      },
    });
    console.log('NFT Token ID:', result.data?.nftTokenId);
  } catch (error) {
    console.error('Failed to mint NFT:', error.message);
  }
}

// ============ INTELLIGENCE EXAMPLES ============

// Generate insights
async function generateInsights() {
  try {
    const result = await services.intelligence.generateInsights('Education', 12);
    console.log('Insights:', result.data?.insights);
  } catch (error) {
    console.error('Failed to generate insights:', error.message);
  }
}

// Detect anomalies
async function detectAnomalies() {
  try {
    const result = await services.intelligence.detectAnomalies('budget');
    console.log('Anomalies:', result.data?.anomalies);
  } catch (error) {
    console.error('Failed to detect anomalies:', error.message);
  }
}

export {
  registerUser,
  loginUser,
  submitComplaint,
  getComplaints,
  updateComplaint,
  createLandRecord,
  getLandRecords,
  getBudgetUtilization,
  detectBudgetAnomalies,
  ComplaintsList,
  robustApiCall,
  recordComplaintBlockchain,
  mintLandNFT,
  generateInsights,
  detectAnomalies,
};
