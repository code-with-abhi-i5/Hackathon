# Quick Start Guide - Service Layer

## 🚀 Installation

```bash
npm install axios
```

## ⚙️ Configuration

Add to `.env`:
```env
REACT_APP_API_BASE_URL=http://localhost:8000
```

## 📚 Basic Usage

### 1️⃣ Service Container (Recommended)

Most straightforward way to access all services:

```typescript
import { services } from '@services/service-container';

// Get complaints
const complaints = await services.complaints.getComplaints();

// Submit complaint
const complaint = await services.complaints.submitComplaint({
  category: 'roads',
  description: 'Pothole on Main Street',
  latitude: 28.6139,
  longitude: 77.209,
  address: 'Main Street, Delhi',
  district: 'Central Delhi',
  state: 'Delhi',
});

// Get budget
const budget = await services.budget.getBudgetEntries();

// Record on blockchain
const result = await services.blockchain.recordComplaintHash(1, 'hash_data');
```

### 2️⃣ Direct Service Import

Import only what you need:

```typescript
import { authService, complaintService } from '@services';

// Login
const response = await authService.login('user@example.com', 'password');

// Get complaints
const list = await complaintService.getComplaints();
```

### 3️⃣ React Hooks

Use in React components:

```typescript
import { useApi, useApiMutation } from '@services/hooks';
import { complaintService } from '@services';

function Complaints() {
  // Fetch data
  const { data: complaints, loading, error } = useApi(
    () => complaintService.getComplaints()
  );

  // Submit complaint
  const { mutate: submit, loading: submitting } = useApiMutation(
    (data) => complaintService.submitComplaint(data)
  );

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Complaints ({complaints?.length})</h1>
      {/* render complaints */}
    </div>
  );
}
```

## 🔐 Authentication

```typescript
import { authService } from '@services';

// Register
const user = await authService.register({
  email: 'new@user.com',
  password: 'securepassword',
  role: 'citizen',
});

// Login
const { token, user } = await authService.login('user@example.com', 'password');
// Token is automatically stored in localStorage

// Logout
await authService.logout(userId);
```

## 📋 Common Operations

### Complaints
```typescript
import { services } from '@services/service-container';

// Submit
const complaint = await services.complaints.submitComplaint({ /* ... */ });

// Get all
const list = await services.complaints.getComplaints({ status: 'pending' });

// Get one
const detail = await services.complaints.getComplaintById(1);

// Update status
const updated = await services.complaints.updateComplaintStatus(1, 'in_progress');

// Assign to officer
await services.complaints.assignComplaintToOfficer(complaintId, officerId);

// Get statistics
const stats = await services.complaints.getComplaintStatistics('Delhi');
```

### Land Records
```typescript
import { services } from '@services/service-container';

// Create
const record = await services.landRecords.createLandRecord({
  survey_number: 'SN-123',
  owner_name: 'John Doe',
  // ... other fields
});

// Get all
const records = await services.landRecords.getLandRecords({ district: 'Delhi' });

// Get one
const record = await services.landRecords.getLandRecordById(1);

// Mark as disputed
await services.landRecords.markAsDisputed(1, true);

// Verify
await services.landRecords.verifyLandRecord(1);
```

### Budget
```typescript
import { services } from '@services/service-container';

// Get entries
const entries = await services.budget.getBudgetEntries();

// Detect anomalies
const result = await services.budget.detectAnomalies('Education');

// Calculate utilization
const util = await services.budget.calculateBudgetUtilization('Education', '2025-2026');
```

### Blockchain
```typescript
import { services } from '@services/service-container';

// Record complaint hash
const result = await services.blockchain.recordComplaintHash(1, 'hash_data');

// Mint NFT
const nft = await services.blockchain.mintNFT(1, { metadata: { /* ... */ } });

// Verify hash
const verified = await services.blockchain.verifyComplaintHash(1, 'hash');

// Get transaction status
const status = await services.blockchain.getTransactionStatus('tx_hash');
```

### Intelligence
```typescript
import { services } from '@services/service-container';

// Generate insights
const insights = await services.intelligence.generateInsights('Education', 12);

// Detect anomalies
const anomalies = await services.intelligence.detectAnomalies('budget');

// Predict trends
const trends = await services.intelligence.predictTrends('complaints', 6);

// Analyze patterns
const patterns = await services.intelligence.analyzeComplaintPatterns('Delhi');
```

## ❌ Error Handling

```typescript
import { parseApiError } from '@services/utils';

try {
  const result = await services.complaints.getComplaints();
} catch (error) {
  const message = parseApiError(error);
  console.error('Error:', message);
}
```

## 🔄 Retry with Backoff

```typescript
import { retryWithBackoff } from '@services/utils';

const result = await retryWithBackoff(
  () => services.complaints.getComplaints(),
  3,    // max retries
  1000  // initial delay (ms)
);
```

## 🪝 React Hooks Reference

### useApi - Fetch data
```typescript
const { data, loading, error, refetch } = useApi(
  () => services.complaints.getComplaints(),
  [services.complaints] // dependencies
);
```

### useApiMutation - Send data
```typescript
const { mutate, loading, error } = useApiMutation(
  (data) => services.complaints.submitComplaint(data)
);

await mutate(complaintData);
```

### useAuth - Get current user
```typescript
const { user, isAuthenticated } = useAuth();
```

### useApiPagination - Paginated data
```typescript
const { data, loading, hasMore, loadMore } = useApiPagination(
  (page, limit) => services.complaints.getComplaints({ page, limit }),
  10 // items per page
);
```

### useApiForm - Form submission
```typescript
const { handleSubmit, loading, error } = useApiForm(
  (data) => services.complaints.submitComplaint(data),
  (response) => { /* success */ },
  (error) => { /* error */ }
);

<form onSubmit={(e) => {
  e.preventDefault();
  handleSubmit(formData);
}}>
  {/* form fields */}
</form>
```

## 📏 Token Management

Automatic - tokens are handled by the axios service.

```typescript
// Tokens stored in localStorage
localStorage.getItem('access_token')    // JWT token
localStorage.getItem('refresh_token')   // Refresh token
localStorage.getItem('user_data')       // User object
```

## 🏗️ Service Instances

### Service Container (Recommended)
```typescript
import { services } from '@services/service-container';

services.auth
services.complaints
services.landRecords
services.contracts
services.budget
services.rti
services.blockchain
services.chatbot
services.stateOverview
services.intelligence
```

### Service Factory
```typescript
import { serviceFactory } from '@services/factory';

const auth = serviceFactory.getAuthService();
const complaints = serviceFactory.getComplaintService();
```

### Direct Import
```typescript
import {
  authService,
  complaintService,
  landRecordService,
  // ... etc
} from '@services';
```

## 🎯 Complete Example Component

```typescript
import React, { useState } from 'react';
import { services } from '@services/service-container';
import { useApi, useApiMutation } from '@services/hooks';

export function ComplaintsPage() {
  // Fetch data
  const {
    data: complaints,
    loading,
    error,
    refetch
  } = useApi(
    () => services.complaints.getComplaints(),
    [services.complaints]
  );

  // Mutation for submission
  const {
    mutate: submitComplaint,
    loading: submitting
  } = useApiMutation(
    (data) => services.complaints.submitComplaint(data)
  );

  const [formData, setFormData] = useState({
    category: '',
    description: '',
    latitude: 0,
    longitude: 0,
    address: '',
    district: '',
    state: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await submitComplaint(formData);
    if (result) {
      setFormData(/* reset form */);
      refetch(); // Refresh list
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h1>Complaints</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Category"
          value={formData.category}
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
        {/* More form fields */}
        <button type="submit" disabled={submitting}>
          {submitting ? 'Submitting...' : 'Submit Complaint'}
        </button>
      </form>

      <div>
        <h2>Complaints ({complaints?.length})</h2>
        {complaints?.map((complaint) => (
          <div key={complaint.id}>
            <h3>{complaint.category}</h3>
            <p>{complaint.description}</p>
            <span>Status: {complaint.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## 📖 Full Documentation

See [README.md](./README.md) for comprehensive documentation.

## 💡 Tips

1. Use service container for less boilerplate
2. Use hooks in React components for automatic state management
3. Always handle errors with try-catch or .catch()
4. Use retry for unreliable networks
5. Check localStorage for tokens if needed

---

**Happy coding! 🎉**
