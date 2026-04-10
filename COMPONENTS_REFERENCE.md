# Login Page - Component Reference

## 📝 Pages

### LoginPage
**Location:** `src/pages/LoginPage.tsx`

Main login page with gradient background and branding.

**Features:**
- Hero section with logo
- Centered login form
- Platform description
- Terms & privacy footer

**Usage:**
```typescript
import LoginPage from '@/pages/LoginPage';

<Route path="/login" element={<LoginPage />} />
```

**Props:** None

---

### RegisterPage
**Location:** `src/pages/RegisterPage.tsx`

Main register page similar to login page.

**Features:**
- Hero section with logo
- Centered register form
- Platform description
- Terms & privacy footer

**Usage:**
```typescript
import RegisterPage from '@/pages/RegisterPage';

<Route path="/register" element={<RegisterPage />} />
```

**Props:** None

---

## 🧩 Components

### LoginForm
**Location:** `src/components/auth/LoginForm.tsx`

Handles email/password login with validation.

**Features:**
- Email validation
- Password input with show/hide toggle
- Remember me checkbox
- Form validation
- Error handling
- Loading state
- Demo credentials display

**Props:**
```typescript
interface LoginFormProps {
  onLoginSuccess?: () => void;  // Callback after successful login
}
```

**Usage:**
```typescript
import { LoginForm } from '@/components/auth';

<LoginForm onLoginSuccess={() => navigate('/dashboard')} />
```

**Internal State:**
- `email` - Email input value
- `password` - Password input value
- `showPassword` - Password visibility toggle
- `rememberMe` - Remember me checkbox
- `loading` - Loading state
- `error` - Error message
- `errors` - Field-level errors

**Methods:**
- `validateForm()` - Validate email and password
- `handleSubmit()` - Handle form submission
- `useEffect()` - Load remembered email on mount

---

### RegisterForm
**Location:** `src/components/auth/RegisterForm.tsx`

Handles user registration with password strength validation.

**Features:**
- Email validation
- Strong password requirements
- Password confirmation
- Email and password strength indicators
- Form validation
- Error handling
- Success state
- Loading state

**Props:**
```typescript
interface RegisterFormProps {
  onRegisterSuccess?: () => void;  // Callback after successful registration
}
```

**Usage:**
```typescript
import { RegisterForm } from '@/components/auth';

<RegisterForm onRegisterSuccess={() => navigate('/login')} />
```

**Internal State:**
- `formData` - Form data object
  - `email`
  - `password`
  - `confirmPassword`
- `showPassword` - Password visibility toggle
- `showConfirmPassword` - Confirm password visibility toggle
- `loading` - Loading state
- `success` - Success state
- `error` - Error message
- `errors` - Field-level errors

**Validation Rules:**
- Email: Valid format required
- Password:
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
- Confirm Password: Must match password

**Methods:**
- `validateForm()` - Validate all fields
- `handleSubmit()` - Handle form submission

---

## 🎨 UI Components (shadcn/ui)

### Button
**Location:** `src/components/ui/button.tsx`

Versatile button component with variants.

**Variants:**
- `default` - Primary button (blue)
- `outline` - Outline button
- `secondary` - Secondary button (gray)
- `ghost` - Ghost button
- `destructive` - Destructive button (red)
- `link` - Link button

**Sizes:**
- `default` - Default size
- `sm` - Small size
- `lg` - Large size
- `icon` - Icon button

**Usage:**
```typescript
<Button onClick={handleClick}>
  Click me
</Button>

<Button variant="outline" size="lg">
  Large outline button
</Button>
```

---

### Input
**Location:** `src/components/ui/input.tsx`

Text input component.

**Props:**
- All standard HTML input props
- `type` - Input type (text, email, password, etc.)
- `placeholder` - Placeholder text
- `disabled` - Disabled state
- `className` - Additional classes

**Usage:**
```typescript
<Input
  type="email"
  placeholder="your@email.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

---

### Label
**Location:** `src/components/ui/label.tsx`

Label component for form inputs.

**Props:**
- `htmlFor` - Associated input ID
- `children` - Label text
- `className` - Additional classes

**Usage:**
```typescript
<Label htmlFor="email">Email Address</Label>
<Input id="email" type="email" />
```

---

### Card
**Location:** `src/components/ui/card.tsx`

Card container component with sections.

**Sub-components:**
- `Card` - Main card container
- `CardHeader` - Header section
- `CardTitle` - Title
- `CardDescription` - Description
- `CardContent` - Content area
- `CardFooter` - Footer section

**Usage:**
```typescript
<Card>
  <CardHeader>
    <CardTitle>Login</CardTitle>
    <CardDescription>Sign in to your account</CardDescription>
  </CardHeader>
  <CardContent>
    {/* Form content */}
  </CardContent>
  <CardFooter>
    {/* Footer content */}
  </CardFooter>
</Card>
```

---

### Checkbox
**Location:** `src/components/ui/checkbox.tsx`

Checkbox component.

**Props:**
- `checked` - Checked state
- `onCheckedChange` - Change handler
- `disabled` - Disabled state

**Usage:**
```typescript
<Checkbox
  id="remember"
  checked={rememberMe}
  onCheckedChange={(checked) => setRememberMe(checked as boolean)}
/>
<Label htmlFor="remember">Remember me</Label>
```

---

### Alert
**Location:** `src/components/ui/alert.tsx`

Alert notification component.

**Sub-components:**
- `Alert` - Main alert container
- `AlertTitle` - Alert title
- `AlertDescription` - Alert description

**Usage:**
```typescript
<Alert className="border-red-500/50 bg-red-500/10">
  <AlertCircle className="h-4 w-4 text-red-500" />
  <AlertDescription className="text-red-400 ml-2">
    Error message
  </AlertDescription>
</Alert>
```

---

## 🔐 Context & Hooks

### AuthContext
**Location:** `src/contexts/AuthContext.tsx`

Provides authentication state management.

**Functions:**

#### `useAuth()`
Hook to access auth context.

**Returns:**
```typescript
{
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  setUser: (user: User | null) => void;
}
```

**Usage:**
```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  if (isAuthenticated) {
    return <div>Welcome, {user?.email}!</div>;
  }
}
```

#### `AuthProvider`
Provider component wrapping app.

**Usage:**
```typescript
<AuthProvider>
  <App />
</AuthProvider>
```

---

### ProtectedRoute
**Location:** `src/components/ProtectedRoute.tsx`

Route wrapper that requires authentication.

**Features:**
- Redirects to login if not authenticated
- Shows loading state
- Protects sensitive routes

**Usage:**
```typescript
<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>
```

**Props:**
```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;  // Route component
}
```

---

## 🚀 Utility Functions

### cn()
**Location:** `src/lib/utils.ts`

Merge Tailwind classes properly.

**Usage:**
```typescript
import { cn } from '@/lib/utils';

const className = cn(
  'px-4 py-2',
  condition && 'bg-blue-500',
  'rounded-lg'
);
```

---

## 🎯 Complete Example

```typescript
import { LoginForm } from '@/components/auth';
import { useNavigate } from 'react-router-dom';

export function LoginPage() {
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="w-full max-w-md px-4">
        <h1 className="text-3xl font-bold text-white mb-8 text-center">
          Welcome Back
        </h1>
        <LoginForm onLoginSuccess={handleSuccess} />
      </div>
    </div>
  );
}
```

---

## 📋 Component Checklist

- [x] LoginForm - Email/password login
- [x] RegisterForm - User registration
- [x] Button - Multiple variants
- [x] Input - Form input
- [x] Label - Form label
- [x] Card - Card container
- [x] Checkbox - Checkbox input
- [x] Alert - Error messages
- [x] AuthContext - Auth state
- [x] ProtectedRoute - Route protection
- [x] Utility functions - Helper functions

---

**All components are fully typed and documented!** 🚀
