# Service Layer - Complete Implementation Guide

## 📦 What Was Created

### 1. Core Axios Infrastructure
- **`axios.service.ts`** - Enhanced Axios instance with interceptors
  - Automatic JWT token management
  - Token refresh on 401
  - Centralized error handling
  - Request/Response interceptors

### 2. Configuration
- **`config.ts`** - API endpoints and constants
- **Environment variables** - Base URL configuration

### 3. Service Layer (10 Services)
1. **AuthService** - Authentication & user management
2. **ComplaintService** - Grievance handling
3. **LandRecordService** - Land records & verification
4. **ContractService** - Government contracts
5. **BudgetService** - Budget & anomaly detection
6. **RTIService** - Right to Information
7. **BlockchainService** - Blockchain & NFT operations
8. **ChatbotService** - AI chatbot interactions
9. **StateOverviewService** - Analytics & reporting
10. **ProjectIntelligenceService** - AI insights

### 4. TypeScript Interfaces (All Models)
- User, Complaint, LandRecord, GovernmentContract
- BudgetEntry, RTIRequest, ComplaintUpdate
- DTOs for create operations
- API Response wrapper

### 5. Access Patterns (Choose One)

#### Pattern A: Service Container (Recommended)
```typescript
import { services } from '@services/service-container';
await services.complaints.getComplaints();
```

#### Pattern B: Direct Import
```typescript
import { complaintService } from '@services';
await complaintService.getComplaints();
```

#### Pattern C: Service Factory
```typescript
import { serviceFactory } from '@services/factory';
const service = serviceFactory.getComplaintService();
```

#### Pattern D: React Hooks
```typescript
import { useApi } from '@services/hooks';
const { data, loading } = useApi(() => services.complaints.getComplaints());
```

### 6. React Hooks (For React Components)
- **useApi** - Fetch data with loading/error states
- **useApiMutation** - Send data (create, update, delete)
- **useAuth** - Get current user
- **useApiPagination** - Handle paginated data
- **useApiForm** - Form submission helper

### 7. Utility Functions
- Error parsing
- Retry with exponential backoff
- Debounce & throttle
- Date/time formatting
- Query string builders
- Token validation

### 8. Dependency Injection
- **ServiceFactory** - Factory pattern
- **ServiceContainer** - Single container instance
- Singleton pattern for all services

## 📁 File Structure

```
src/services/
├── Core Infrastructure
│   ├── axios.service.ts       ✅ Axios instance with interceptors
│   ├── config.ts               ✅ Config & endpoints
│   ├── index.ts                ✅ Main export
│   ├── factory.ts              ✅ Service factory
│   ├── service-container.ts    ✅ DI container
│   ├── utils.ts                ✅ Helper utilities
│   └── hooks.ts                ✅ React hooks (v1)
│
├── Service Implementations
│   └── implementations/
│       ├── auth.service.ts
│       ├── complaint.service.ts
│       ├── land-record.service.ts
│       ├── contract.service.ts
│       ├── budget.service.ts
│       ├── rti.service.ts
│       ├── blockchain.service.ts
│       ├── chatbot.service.ts
│       ├── state-overview.service.ts
│       ├── intelligence.service.ts
│       └── index.ts
│
├── TypeScript Interfaces
│   └── interfaces/
│       ├── models.ts           (All entities + DTOs)
│       ├── IAuthService.ts
│       ├── IComplaintService.ts
│       ├── ILandRecordService.ts
│       ├── IContractService.ts
│       ├── IBudgetService.ts
│       ├── IRTIService.ts
│       ├── IBlockchainService.ts
│       ├── IChatbotService.ts
│       ├── IStateOverviewService.ts
│       ├── IProjectIntelligenceService.ts
│       └── index.ts
│
├── React Hooks (Advanced)
│   └── hooks/
│       ├── useApi.ts           (Advanced hooks)
│       └── index.ts
│
├── Testing & Mocking
│   └── mock.service.ts         ✅ Mock data & test utilities
│
└── Documentation
    ├── README.md               ✅ Comprehensive guide
    ├── QUICK_START.md          ✅ Quick reference
    ├── USAGE_EXAMPLES.md       ✅ Code examples
    ├── SETUP_COMPLETE.md       ✅ Setup checklist
    └── SERVICE_INDEX.md        ✅ This file
```

## 🚀 Quick Start

### Step 1: Install
```bash
npm install axios
```

### Step 2: Configure
Add to `.env`:
```env
REACT_APP_API_BASE_URL=http://localhost:8000
```

### Step 3: Use
```typescript
import { services } from '@services/service-container';

// Authentication
const { token, user } = await services.auth.login('user@email.com', 'password');

// Complaints
const complaints = await services.complaints.getComplaints();
await services.complaints.submitComplaint({ /* data */ });

// Land Records
const records = await services.landRecords.getLandRecords();

// Budget
const budget = await services.budget.getBudgetEntries();

// Intelligence
const insights = await services.intelligence.generateInsights();
```

## 📚 API Reference

### AuthService
```typescript
login(email, password)                          // Returns { token, user }
register(request)                               // Returns user
logout(userId)                                  // Cleanup
validateToken(token)                            // Verify JWT
refreshToken(token)                             // Get new token
updateUserProfile(userId, updates)              // Update user
getUserById(id)                                 // Get user details
```

### ComplaintService
```typescript
submitComplaint(complaint, userId)              // Create complaint
getComplaints(filters)                          // List with filters
getComplaintById(id)                            // Get single
updateComplaintStatus(id, status, note)        // Update status
assignComplaintToOfficer(complaintId, officerId) // Assign
getComplaintStatistics(district)                // Stats
```

### LandRecordService
```typescript
createLandRecord(record)                        // Create record
getLandRecords(filters)                         // List records
getLandRecordById(id)                           // Get single
markAsDisputed(id, disputed)                    // Toggle disputed
verifyLandRecord(id)                            // Verify record
```

### BudgetService
```typescript
getBudgetEntries(filters)                       // List entries
detectAnomalies(department)                     // Find anomalies
calculateBudgetUtilization(dept, year)          // Get utilization %
```

### BlockchainService
```typescript
recordComplaintHash(complaintId, hash)          // Record hash
recordLandRecordHash(landRecordId, hash)        // Record hash
mintNFT(landRecordId, metadata)                 // Mint from record
verifyComplaintHash(complaintId, hash)          // Verify hash
getTransactionStatus(hash)                      // Check status
```

### ProjectIntelligenceService
```typescript
generateInsights(department, timeFrame)         // AI insights
detectAnomalies(type)                           // Find anomalies
predictTrends(metric, months)                   // Forecast
analyzeComplaintPatterns(district)              // Pattern analysis
```

## 🪝 React Hooks Examples

### Fetch Data
```typescript
const { data, loading, error } = useApi(() => services.complaints.getComplaints());
```

### Send Data
```typescript
const { mutate, loading } = useApiMutation(
  (data) => services.complaints.submitComplaint(data)
);
await mutate(complaintData);
```

### Paginated Data
```typescript
const { data, hasMore, loadMore } = useApiPagination(
  (page, limit) => services.complaints.getComplaints({ page, limit }),
  10
);
```

### Form Submission
```typescript
const { handleSubmit, loading, error } = useApiForm(
  (data) => services.complaints.submitComplaint(data),
  (response) => { /* success */ },
  (error) => { /* error */ }
);
```

## 🧪 Testing

### Mock Service
```typescript
import { MockService, TestExamples } from '@services/mock';

// Run all tests
await TestExamples.runAllTests();

// Test individual operations
await TestExamples.testLogin();
await TestExamples.testSubmitComplaint();
```

### Mock Data
```typescript
import { MOCK_DATA } from '@services/mock';

// Access mock data
console.log(MOCK_DATA.COMPLAINTS);
console.log(MOCK_DATA.LAND_RECORDS);
```

## 🔐 Authentication Flow

1. User logs in → `authService.login()`
2. Token stored in localStorage
3. Automatic JWT injection in all requests
4. On 401, token refresh triggered
5. New token stored, request retried
6. On logout, tokens cleared

## ⚙️ Error Handling

### Try-Catch
```typescript
try {
  const data = await services.complaints.getComplaints();
} catch (error) {
  console.error(parseApiError(error));
}
```

### Retry Logic
```typescript
const data = await retryWithBackoff(
  () => services.complaints.getComplaints(),
  3,    // retries
  1000  // delay ms
);
```

## 📊 Service Instances Available

```typescript
import { services } from '@services/service-container';

services.auth                    // AuthService
services.complaints              // ComplaintService
services.landRecords             // LandRecordService
services.contracts               // ContractService
services.budget                  // BudgetService
services.rti                     // RTIService
services.blockchain              // BlockchainService
services.chatbot                 // ChatbotService
services.stateOverview           // StateOverviewService
services.intelligence            // ProjectIntelligenceService
```

## 🔗 Type Safety

All services are fully typed with:
- Request interfaces (DTOs)
- Response interfaces
- Enum types for statuses
- Optional field handling
- Generic response wrapper

## 📝 Environment Configuration

```env
# API Configuration
REACT_APP_API_BASE_URL=http://localhost:8000

# Optional
REACT_APP_API_TIMEOUT=30000
REACT_APP_API_RETRIES=3
REACT_APP_LOG_API_CALLS=true
```

## 🎯 Next Steps

1. ✅ Update `REACT_APP_API_BASE_URL` in `.env`
2. ✅ Test authentication with backend
3. ✅ Test each service endpoint
4. ✅ Handle errors in UI
5. ✅ Implement loading states
6. ✅ Add retry logic where needed
7. ✅ Implement error boundaries
8. ✅ Add request logging for debugging

## 📖 Documentation Files

- **README.md** - Comprehensive documentation
- **QUICK_START.md** - Quick reference guide
- **USAGE_EXAMPLES.md** - Code examples
- **SETUP_COMPLETE.md** - Setup verification checklist
- **SERVICE_INDEX.md** - This reference (complete API docs)

## ✨ Features

✅ Automatic JWT token management
✅ Token refresh on 401
✅ Centralized error handling
✅ Type-safe API calls
✅ React hooks integration
✅ Retry with exponential backoff
✅ Service factory pattern
✅ Singleton instances
✅ Mock service for testing
✅ Complete TypeScript support
✅ Error parsing utilities
✅ Request/Response interceptors

---

**Total Files Created: 40+**

**Ready to use! Start coding! 🚀**
