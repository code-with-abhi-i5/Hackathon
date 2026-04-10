# Axios Service Layer Documentation

## Overview

This is a comprehensive, type-safe service layer built with Axios and TypeScript. It provides structured access to all backend APIs with automatic token management, error handling, and retry logic.

## Architecture

```
src/services/
├── axios.service.ts          # Core Axios instance with interceptors
├── config.ts                 # API configuration and constants
├── index.ts                  # Main export file
├── factory.ts                # Service factory for centralized access
├── service-container.ts      # Alternative DI container
├── utils.ts                  # Utility functions
├── USAGE_EXAMPLES.md        # Examples and patterns
├── interfaces/               # TypeScript interfaces
│   ├── models.ts            # Entity interfaces
│   ├── IAuthService.ts
│   ├── IComplaintService.ts
│   ├── ILandRecordService.ts
│   ├── IContractService.ts
│   ├── IBudgetService.ts
│   ├── IRTIService.ts
│   ├── IBlockchainService.ts
│   ├── IChatbotService.ts
│   ├── IStateOverviewService.ts
│   ├── IProjectIntelligenceService.ts
│   └── index.ts
├── implementations/          # Service implementations
│   ├── auth.service.ts
│   ├── complaint.service.ts
│   ├── land-record.service.ts
│   ├── contract.service.ts
│   ├── budget.service.ts
│   ├── rti.service.ts
│   ├── blockchain.service.ts
│   ├── chatbot.service.ts
│   ├── state-overview.service.ts
│   ├── intelligence.service.ts
│   └── index.ts
└── hooks/                    # React hooks
    ├── useApi.ts
    └── index.ts
```

## Features

### ✅ Authentication & Token Management
- Automatic JWT token attachment to requests
- Automatic token refresh on 401 responses
- Token persistence in localStorage
- Logout with cleanup

### ✅ Error Handling
- Centralized error handling
- Formatted error messages
- Error responses with consistent structure

### ✅ Request/Response Interceptors
- Request: Adds authorization header
- Response: Handles token refresh and errors

### ✅ Type Safety
- Full TypeScript support
- Interfaces for all entities and services
- Generic response wrapper

### ✅ Utilities
- Error parsing
- Retry with exponential backoff
- Debounce/Throttle helpers
- Date formatters
- Query string builders

## Installation

Make sure you have the required dependencies:

```bash
npm install axios
```

## Configuration

Update environment variables in `.env`:

```env
REACT_APP_API_BASE_URL=http://localhost:8000
```

## Usage Patterns

### Pattern 1: Direct Service Import

```typescript
import { authService, complaintService } from '@services';

// Login
const response = await authService.login('user@example.com', 'password');

// Get complaints
const complaints = await complaintService.getComplaints({ status: 'pending' });
```

### Pattern 2: Service Container

```typescript
import { services } from '@services/service-container';

const complaints = await services.complaints.getComplaints();
const budget = await services.budget.getBudgetEntries();
```

### Pattern 3: Service Factory

```typescript
import { serviceFactory } from '@services/factory';

const authService = serviceFactory.getAuthService();
const complaintService = serviceFactory.getComplaintService();
```

### Pattern 4: React Hooks

```typescript
import { useApi, useApiMutation, useAuth } from '@services/hooks';

function MyComponent() {
  // Fetch data
  const { data, loading, error } = useApi(
    () => complaintService.getComplaints()
  );

  // Mutation
  const { mutate, loading: updating } = useApiMutation(
    (complaint) => complaintService.submitComplaint(complaint)
  );

  return (
    // JSX...
  );
}
```

## Service List

### 1. AuthService
- `register(request)` - Register new user
- `login(email, password)` - Login user
- `logout(userId)` - Logout user
- `validateToken(token)` - Validate JWT token
- `refreshToken(token)` - Refresh access token
- `updateUserProfile(userId, updates)` - Update user profile
- `getUserById(id)` - Get user by ID

### 2. ComplaintService
- `submitComplaint(complaint, userId)` - Submit new complaint
- `getComplaints(filters)` - Get complaints with filters
- `getComplaintById(id)` - Get single complaint
- `getComplaintsByUserId(userId)` - Get user's complaints
- `updateComplaintStatus(id, status, note)` - Update status
- `assignComplaintToOfficer(complaintId, officerId)` - Assign to officer
- `resolveComplaint(id, resolution)` - Resolve complaint
- `getComplaintUpdates(complaintId)` - Get status updates
- `addComplaintUpdate(...)` - Add update
- `getComplaintStatistics(district)` - Get statistics

### 3. LandRecordService
- `createLandRecord(record)` - Create record
- `getLandRecords(filters)` - Get records
- `getLandRecordById(id)` - Get single record
- `getLandRecordBySurveyNumber(surveyNumber)` - Get by survey number
- `updateLandRecord(id, updates)` - Update record
- `markAsDisputed(id, disputed)` - Mark as disputed
- `verifyLandRecord(id)` - Verify record

### 4. ContractService
- `createContract(contract)` - Create contract
- `getContracts(filters)` - Get contracts
- `getContractById(id)` - Get single contract
- `updateContractStatus(id, status)` - Update status
- `analyzeContractValue(id)` - Analyze value
- `getAllContractsByDepartment(department)` - Get by department

### 5. BudgetService
- `createBudgetEntry(entry)` - Create entry
- `getBudgetEntries(filters)` - Get entries
- `getBudgetById(id)` - Get single entry
- `updateSpentAmount(id, amount)` - Update spent
- `detectAnomalies(department)` - Detect anomalies
- `getBudgetByDepartmentAndYear(department, year)` - Get by dept/year
- `calculateBudgetUtilization(department, year)` - Calculate utilization

### 6. RTIService
- `submitRTIRequest(request, userId)` - Submit RTI request
- `getRTIRequests(userId)` - Get requests
- `getRTIRequestById(id)` - Get single request
- `updateRTIStatus(id, status)` - Update status
- `respondToRTI(id, response)` - Add response
- `getRTIByDepartment(department)` - Get by department
- `checkRTIDueDate(id)` - Check due date

### 7. BlockchainService
- `recordComplaintHash(complaintId, dataHash)` - Record hash
- `recordLandRecordHash(landRecordId, dataHash)` - Record hash
- `recordContractHash(contractId, dataHash)` - Record hash
- `recordBudgetHash(budgetId, dataHash)` - Record hash
- `verifyComplaintHash(complaintId, hash)` - Verify hash
- `verifyLandRecordHash(landRecordId, hash)` - Verify hash
- `mintNFT(landRecordId, metadata)` - Mint NFT
- `getTransactionStatus(hash)` - Get transaction status

### 8. ChatbotService
- `sendMessage(userId, message, language)` - Send message
- `getConversationHistory(userId)` - Get history
- `clearConversation(userId)` - Clear history
- `categorizeComplaint(description)` - Categorize text
- `detectLanguage(text)` - Detect language
- `translateText(text, targetLanguage)` - Translate text

### 9. StateOverviewService
- `getStateStatistics(state, year)` - Get statistics
- `getDistrictOverview(district, state)` - Get overview
- `getComplianceMetrics(state)` - Get metrics
- `getPerformanceReport(state, year)` - Get report
- `compareDistricts(state)` - Compare districts

### 10. ProjectIntelligenceService
- `generateInsights(department, timeFrame)` - Generate insights
- `detectAnomalies(type)` - Detect anomalies
- `predictTrends(metric, months)` - Predict trends
- `generateRecommendations()` - Get recommendations
- `analyzeComplaintPatterns(district)` - Analyze patterns

## Error Handling

### Try-Catch Pattern

```typescript
try {
  const complaint = await complaintService.getComplaintById(1);
} catch (error) {
  console.error(error.message);
}
```

### Using Utility Functions

```typescript
import { parseApiError, createErrorResponse } from '@services/utils';

try {
  // API call
} catch (error) {
  const message = parseApiError(error);
  const response = createErrorResponse(error);
}
```

### Retry with Backoff

```typescript
import { retryWithBackoff } from '@services/utils';

const result = await retryWithBackoff(
  () => complaintService.getComplaints(),
  3, // max retries
  1000 // initial delay in ms
);
```

## React Hooks

### useApi Hook

```typescript
const { data, loading, error, refetch } = useApi(
  () => complaintService.getComplaints(),
  [complaintService] // dependencies
);
```

### useApiMutation Hook

```typescript
const { mutate, loading, error } = useApiMutation(
  (data) => complaintService.submitComplaint(data)
);

// Usage
await mutate({ category: 'roads', description: '...' });
```

### useAuth Hook

```typescript
const { user, isAuthenticated } = useAuth();
```

### useApiForm Hook

```typescript
const { handleSubmit, loading, error } = useApiForm(
  (formData) => complaintService.submitComplaint(formData),
  (response) => { /* success */ },
  (error) => { /* error */ }
);
```

## Token Management

Tokens are automatically stored and managed:

```typescript
// After login, token is stored in localStorage
localStorage.getItem('access_token'); // JWT token
localStorage.getItem('refresh_token'); // Refresh token
localStorage.getItem('user_data'); // User object
```

## API Response Format

All responses follow this format:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
```

## Best Practices

1. **Use the service container** for centralized access
2. **Error handling** in try-catch blocks
3. **Type safety** with interfaces
4. **React hooks** for component integration
5. **Retry logic** for unreliable connections
6. **Token validation** before sensitive operations

## Troubleshooting

### 401 Unauthorized
- Token has expired
- Token refresh mechanism will trigger automatically
- Check localStorage for valid tokens

### Network Errors
- Check API base URL in config
- Verify backend is running
- Use retry with backoff for reliability

### Type Errors
- Import from correct namespace: `@services`
- Check interface definitions
- Use TypeScript strict mode

## Contributing

When adding new services:

1. Create interface in `interfaces/`
2. Create implementation in `implementations/`
3. Export in `index.ts`
4. Add to `ServiceContainer`
5. Update documentation

---

For detailed examples, see [USAGE_EXAMPLES.md](./USAGE_EXAMPLES.md)
