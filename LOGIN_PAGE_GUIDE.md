# Login Page Setup Guide

## 📋 Overview

A complete, production-ready login and registration page built with:
- ✅ **React 18** - Modern UI development
- ✅ **TypeScript** - Type safety
- ✅ **Tailwind CSS** - Utility-first styling
- ✅ **shadcn/ui** - High-quality UI components
- ✅ **Lucide Icons** - Beautiful icons
- ✅ **Form Validation** - Email and password validation
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Auth Context** - Global authentication state
- ✅ **Protected Routes** - Route protection
- ✅ **Full Integration** - Connected to Axios service layer

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Setup

Create `.env.local`:
```env
VITE_API_BASE_URL=http://localhost:8000
```

### 3. Start Development Server

```bash
npm run dev
```

Server runs at `http://localhost:3000`

### 4. Build for Production

```bash
npm run build
```

## 📁 Project Structure

```
src/
├── pages/
│   ├── LoginPage.tsx          # Main login page
│   └── RegisterPage.tsx        # Main register page
│
├── components/
│   ├── auth/
│   │   ├── LoginForm.tsx       # Login form component
│   │   ├── RegisterForm.tsx    # Register form component
│   │   └── index.ts
│   │
│   ├── ui/                     # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── checkbox.tsx
│   │   ├── card.tsx
│   │   ├── alert.tsx
│   │   └── index.ts
│   │
│   ├── ProtectedRoute.tsx      # Route protection
│   └── App.tsx                 # Main app component
│
├── contexts/
│   └── AuthContext.tsx         # Auth state management
│
├── router/
│   └── AppRouter.tsx           # Route configuration
│
├── lib/
│   └── utils.ts                # Utility functions (cn)
│
├── main.tsx                    # Entry point
├── index.css                   # Tailwind directives
└── App.css                     # App styles

Configuration files:
├── tailwind.config.ts          # Tailwind configuration
├── postcss.config.mjs          # PostCSS configuration
├── vite.config.ts              # Vite configuration
├── tsconfig.json               # TypeScript configuration
├── index.html                  # HTML entry point
└── package.json                # Dependencies
```

## 🎨 Features

### Login Form (`LoginForm.tsx`)
- Email and password inputs
- Show/hide password toggle
- "Remember me" checkbox
- Form validation with error messages
- Loading state during submission
- Error alert display
- "Forgot password" link
- "Create account" button
- Demo credentials display

### Register Form (`RegisterForm.tsx`)
- Email validation
- Strong password requirements
  - Minimum 8 characters
  - Uppercase letters required
  - Lowercase letters required
  - Numbers required
- Password confirmation field
- Password strength validation
- Success state with redirect
- Terms & Privacy agreement
- Sign in link

### Authentication Features
- **AuthContext** - Global auth state
- **Protected Routes** - Restrict access
- **Auto-login** - Remember me functionality
- **Token Management** - Automatic storage
- **Session Persistence** - Survive page reload

## 🔐 Authentication Flow

```
1. User visits /login
2. Enters credentials
3. LoginForm calls authService.login()
4. Service makes API request
5. JWT token returned & stored
6. User redirected to /dashboard
7. AuthContext updated
8. Protected routes now accessible
```

## 🎯 Component Usage

### Using Login Page

```typescript
import LoginPage from '@/pages/LoginPage';

<Routes>
  <Route path="/login" element={<LoginPage />} />
</Routes>
```

### Using Protected Route

```typescript
import ProtectedRoute from '@/components/ProtectedRoute';

<Routes>
  <Route
    path="/dashboard"
    element={
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    }
  />
</Routes>
```

### Using Auth Context

```typescript
import { useAuth } from '@/contexts/AuthContext';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();

  return (
    <>
      {isAuthenticated ? (
        <div>Welcome, {user?.email}!</div>
      ) : (
        <div>Please log in</div>
      )}
    </>
  );
}
```

## 🎨 Styling

### Tailwind Classes Used

- Dark theme: `dark:` prefix for all components
- Gradient background: `from-slate-900 via-slate-800 to-slate-900`
- Input focus: `focus:ring-blue-500 focus:border-blue-500`
- Button hover: `hover:bg-blue-700`
- Smooth transitions: `transition-all duration-200`

### Custom Classes (`App.css`)

```css
.gradient-bg     /* Gradient background */
.card            /* Card styling */
.form-input      /* Form input styling */
.form-button     /* Button styling */
.badge-*         /* Badge variants */
```

## 🔧 Configuration

### Vite (`vite.config.ts`)
- React plugin enabled
- Path alias: `@/` → `./src/`
- Dev server port: 3000
- API proxy configured

### Tailwind (`tailwind.config.ts`)
- Dark mode enabled
- Custom animations
- Extended color palette

### TypeScript (`tsconfig.json`)
- Strict mode
- Path mappings
- JSX support

## 📦 Dependencies

### Core
- `react` - UI library
- `react-dom` - DOM rendering
- `react-router-dom` - Routing
- `typescript` - Type safety

### UI & Styling
- `tailwindcss` - CSS framework
- `@radix-ui/react-*` - Accessible components
- `lucide-react` - Icon library
- `class-variance-authority` - Component variants
- `clsx` & `tailwind-merge` - CSS utilities

### API
- `axios` - HTTP client

### Build Tools
- `vite` - Build tool
- `@vitejs/plugin-react` - React support
- `postcss` & `autoprefixer` - CSS processing

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

Creates optimized build in `dist/` directory.

### Deploy to Railway

```bash
railway up
```

Or use the Railway dashboard to connect GitHub repository.

## 🔗 API Integration

The login page is connected to the Axios service layer created earlier.

### Auth Service Methods Used

```typescript
// Login
await authService.login(email, password)
// Returns: { token, user }

// Register
await authService.register({
  email,
  password,
  role,
  preferred_language
})
// Returns: user
```

### Environment Variables

```env
VITE_API_BASE_URL=http://localhost:8000
```

## ⚠️ Common Issues

### Issue: "Cannot find module '@/...'"
**Solution:** Check `tsconfig.json` path mapping

### Issue: Tailwind styles not applying
**Solution:** Ensure `index.css` is imported in `main.tsx`

### Issue: API calls failing
**Solution:** Check CORS settings on backend

### Issue: Auth not persisting on refresh
**Solution:** Verify localStorage is enabled in browser

## 🧪 Testing

### Test Login
1. Navigate to `/login`
2. Enter email: `demo@example.com`
3. Enter password: `password123`
4. Click Sign In
5. Should redirect to `/dashboard`

### Test Registration
1. Navigate to `/register`
2. Fill in form with valid credentials
3. Click Create Account
4. Should show success message
5. Should redirect to login

### Test Protected Routes
1. Try accessing `/dashboard` without login
2. Should redirect to `/login`

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui](https://ui.shadcn.com)
- [Radix UI](https://www.radix-ui.com)

## 🐛 Troubleshooting

### Styles not loading
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run dev
```

### API errors
- Check backend is running on `localhost:8000`
- Verify CORS is enabled
- Check network tab in browser DevTools

### Build errors
```bash
# Clear build cache
rm -rf dist
npm run build
```

## ✨ Next Steps

1. ✅ Customize branding (logo, colors)
2. ✅ Add forgot password functionality
3. ✅ Implement email verification
4. ✅ Add 2FA support
5. ✅ Create user profile page
6. ✅ Add more dashboard features
7. ✅ Set up CI/CD pipeline

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the service layer documentation
3. Check browser console for errors
4. Inspect network requests in DevTools

---

**Happy coding! 🎉**
