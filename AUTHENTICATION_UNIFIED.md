# NUMINO Authentication System - Unified Architecture

## Overview

The NUMINO application now uses a **unified Supabase authentication system** across both frontend and backend. This document explains the current authentication architecture and how it was fixed.

## Problem Statement

The application previously suffered from a **dual authentication system conflict**:

### System A: Supabase OAuth (Backend)
- **Location**: `src/lib/auth.ts`, `src/store/slices/authSlice.ts`, `netlify/utils/jwt.ts` (all read-only)
- **Function**: Used by backend Netlify functions for JWT validation
- **Storage**: Session stored in localStorage as `sb-auth-auth-token`
- **User Example**: `iliadavkin1@gmail.com` (ID: `56c7ddc0-a7c6-4ebf-9249-bf731fe69335`)

### System B: Telegram WebApp (Frontend)
- **Location**: `src/contexts/AuthProvider.tsx` (editable)
- **Function**: Checked `window.Telegram?.WebApp.initDataUnsafe.user`
- **Fallback**: Created mock development user when Telegram unavailable
- **User Example**: `dev@numino.local` (ID: `dev-user-1`)

### The Critical Issue

```
Frontend State:     user.id = "dev-user-1"
Backend Validation: user.id = "56c7ddc0-a7c6-4ebf-9249-bf731fe69335"
Database Query:     WHERE tenant_users.user_id = "56c7ddc0-a7c6-4ebf-9249-bf731fe69335"
Result:             No matching tenant_users record → Authorization FAILS
```

**Impact**: Users could not:
- Add services
- Access protected master cabinet features
- Perform any operations requiring tenant association

## Solution: Unified Authentication

### Architecture Change

The frontend now uses the **same Supabase session** that the backend validates:

```typescript
// OLD: Telegram/Mock user
const [user, setUser] = useState<UserInfo | null>(null);
// Created "dev-user-1" in development

// NEW: Supabase session
const { data: sessionData, isLoading } = useGetSessionQuery();
const user = sessionData?.user || null;
// Uses actual authenticated Supabase user
```

### Authentication Flow

```
1. User authenticates via Supabase OAuth (Google, etc.)
   ↓
2. Session stored in localStorage: sb-auth-auth-token
   ↓
3. Frontend reads session via useGetSessionQuery
   ↓
4. API calls include Supabase access token (injected by lib/auth.ts)
   ↓
5. Backend validates JWT token via requiresAuth() middleware
   ↓
6. Backend extracts user.id from validated token
   ↓
7. Database queries use correct user.id
   ↓
8. Authorization succeeds ✅
```

### Key Components

#### 1. AuthProvider (`src/contexts/AuthProvider.tsx`)

**Before**:
```typescript
useEffect(() => {
  const telegram = window.Telegram?.WebApp;
  if (telegram?.initDataUnsafe?.user) {
    // Use Telegram user
  } else {
    // Create mock dev user
    setUser({
      id: "dev-user-1",
      email: "dev@numino.local",
      name: "Development User"
    });
  }
}, []);
```

**After**:
```typescript
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: sessionData, isLoading } = useGetSessionQuery();
  const [signOutMutation] = useSignOutMutation();

  const user = sessionData?.user || null;
  const isLoggedIn = user !== null;

  // ... rest of provider
}
```

#### 2. Protected Routes (`src/routes/routes.tsx`)

No longer shows Telegram-specific messaging:

```typescript
if (!isLoggedIn && authRequired()) {
  return (
    <div className="flex min-h-screen items-center justify-center p-4" data-testid="auth-required">
      <div className="max-w-md text-center space-y-4">
        <h1 className="text-2xl font-bold text-foreground">Authentication Required</h1>
        <p className="text-muted-foreground">
          Please sign in to access this page.
        </p>
      </div>
    </div>
  );
}
```

#### 3. Environment Configuration

Added `VITE_AUTH_REQUIRED` flag for flexible development:

```bash
# .env.example
VITE_AUTH_REQUIRED=false  # Disable auth requirement in development
```

When `VITE_AUTH_REQUIRED=false`:
- Protected routes don't require authentication
- Useful for development and testing
- Should be `true` in production

### Database Schema Alignment

The `users` table stores Supabase auth information:

```xml
<table name='users'>
  <column name='id' type='uuid' indexed='true' />
  <column name='auth_user_id' type='text' indexed='true' />
  <column name='email' type='varchar' indexed='true' />
  <column name='provider' type='varchar' />
  <column name='name' type='varchar' />
  <column name='avatar_url' type='text' nullable='true' />
</table>
```

The `tenant_users` table links users to tenants:

```xml
<table name='tenant_users'>
  <column name='user_id' type='uuid' indexed='true' foreign_table_id='users' />
  <column name='tenant_id' type='uuid' indexed='true' foreign_table_id='tenants' />
  <column name='role' type='varchar' />
  <column name='display_name' type='varchar' />
  <column name='is_active' type='boolean' />
</table>
```

**Critical**: The `user_id` in `tenant_users` must match the `id` from the Supabase session for authorization to work.

## Testing

### Setting Up a Test User

1. Authenticate via Supabase (e.g., Google OAuth)
2. Your user will be created in the `users` table automatically
3. Create a tenant and link it to your user:

```sql
-- Get your user ID from Supabase session
-- Then create tenant association
INSERT INTO tenant_users (user_id, tenant_id, role, display_name, is_active)
VALUES (
  'your-user-id-from-session',
  'tenant-id',
  'OWNER',
  'Your Name',
  true
);
```

### Using authFixture in Tests

Tests should use the `authFixture` which properly sets up Supabase authentication:

```typescript
import { test, expect } from './fixtures/authFixture';

test('authenticated user can add service', async ({ page, authContext }) => {
  const { signIn } = authContext;

  // Sign in creates a valid Supabase user
  const user = await signIn('test@example.com');
  
  // Now user has proper tenant association
  await page.goto('/app/services');
  await page.getByTestId('add-service-button').click();
  // ... test continues
});
```

## Development Workflow

### Option 1: With Authentication (Recommended)

1. Set `VITE_AUTH_REQUIRED=true` in `.env`
2. Authenticate via Supabase OAuth
3. Ensure your user has a `tenant_users` record
4. Access master cabinet features normally

### Option 2: Without Authentication (Development Only)

1. Set `VITE_AUTH_REQUIRED=false` in `.env`
2. App won't enforce authentication on protected routes
3. Useful for UI development and testing
4. **WARNING**: Backend API calls will still fail without valid session

## Migration Notes

### For Existing Users

If you have existing data in the database:

1. Your Supabase user ID is stored in `users.auth_user_id`
2. Ensure `tenant_users.user_id` matches your `users.id` (not `auth_user_id`)
3. If mismatched, update the foreign key:

```sql
UPDATE tenant_users
SET user_id = (SELECT id FROM users WHERE auth_user_id = 'your-supabase-auth-id')
WHERE user_id = 'old-incorrect-id';
```

### Removed Files

The following were part of the old Telegram authentication and are no longer needed:

- `window.Telegram?.WebApp` checks in `AuthProvider.tsx`
- Mock user creation logic
- Development mode fallback authentication

### Files Modified

- ✅ `src/contexts/AuthProvider.tsx` - Now uses `useGetSessionQuery`
- ✅ `src/routes/routes.tsx` - Generic auth messaging
- ✅ `src/pages/Home.tsx` - Removed unauthenticated landing page
- ✅ `.env.example` - Added `VITE_AUTH_REQUIRED` flag

## Troubleshooting

### "Authentication Required" message appears

**Cause**: No active Supabase session
**Solution**: Authenticate via Supabase OAuth (Google, etc.)

### API calls return 401 Unauthorized

**Cause**: No valid JWT token in request
**Solution**: 
1. Check Supabase session exists: `localStorage.getItem('sb-auth-auth-token')`
2. Re-authenticate if session expired
3. Verify `VITE_AUTH_SUPABASE_URL` and `VITE_AUTH_SUPABASE_ANON_KEY` are correct

### "User not associated with tenant" errors

**Cause**: No `tenant_users` record for your user ID
**Solution**:
1. Get your user ID from the session
2. Create a tenant (if needed)
3. Link user to tenant via `tenant_users` table
4. Ensure `user_id` matches session user ID exactly

### Tests fail with authentication errors

**Cause**: Not using `authFixture`
**Solution**: 
```typescript
// Change from:
import { test } from '@playwright/test';

// To:
import { test } from './fixtures/authFixture';
```

## Security Considerations

### Token Storage

- Supabase session stored in localStorage
- Access tokens automatically injected into API calls
- Tokens are httpOnly when possible
- Session refresh handled automatically by Supabase

### Environment Variables

```bash
# Required for authentication
VITE_AUTH_SUPABASE_URL=https://auth.nut.new
VITE_AUTH_SUPABASE_ANON_KEY=your-anon-key

# For database access (backend only)
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Development mode
VITE_AUTH_REQUIRED=false  # Set to true in production
```

### Best Practices

1. ✅ Always use `useAuth()` hook to access user data
2. ✅ Use `authRequired()` to check if auth is enforced
3. ✅ Use `ProtectedRoute` for pages requiring authentication
4. ✅ Use `authFixture` for tests involving authentication
5. ❌ Never manually set user state - use Supabase session
6. ❌ Don't bypass `ProtectedRoute` for sensitive pages
7. ❌ Don't store secrets in `VITE_*` environment variables (they're exposed to browser)

## Future Enhancements

### Telegram Integration (Optional)

If you need to add Telegram authentication in the future:

1. Create backend endpoint to validate `window.Telegram.WebApp.initData`
2. Exchange Telegram user data for Supabase JWT token
3. Store Supabase session as usual
4. Frontend continues using `useGetSessionQuery`
5. Backend continues validating Supabase JWT

**Key Point**: Never create a separate authentication system - always generate Supabase sessions regardless of authentication method.

### Multi-Provider Support

To support multiple OAuth providers:

1. All providers must create/update Supabase users
2. All providers must generate Supabase sessions
3. Frontend continues using unified `useGetSessionQuery`
4. Backend continues validating Supabase JWT tokens

## Conclusion

The unified Supabase authentication system ensures:

- ✅ Frontend and backend use identical user identity
- ✅ Database queries succeed with correct user IDs
- ✅ Authorization checks pass consistently
- ✅ Master cabinet features work properly
- ✅ Simplified codebase with single source of truth

**Critical Principle**: Frontend authentication state MUST match backend token validation. Any deviation causes authorization failures.
