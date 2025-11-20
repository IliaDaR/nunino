# Authentication System Overview

## Quick Summary

The NUMINO application uses **Supabase authentication** consistently across frontend and backend. A previous dual-authentication system conflict has been resolved.

## For Developers: Getting Started

### Development Mode (No Auth Required)

```bash
# In .env file
VITE_AUTH_REQUIRED=false
```

Run the app and access all pages without authentication. Perfect for UI development and quick testing.

**Note**: Backend API calls will still fail without a valid Supabase session.

### Development Mode (With Auth)

```bash
# In .env file
VITE_AUTH_REQUIRED=true
```

1. Run the app
2. Authenticate via Supabase OAuth (Google, etc.)
3. Create tenant association in database
4. Access all features normally

## Architecture

### Frontend Authentication
- **Hook**: `useAuth()` from `src/contexts/AuthProvider.tsx`
- **Data Source**: `useGetSessionQuery()` from Redux store
- **Session Storage**: Supabase session in localStorage

### Backend Authentication
- **Validation**: `requiresAuth()` middleware in Netlify functions
- **Token**: JWT from Supabase in `Authorization` header
- **Injection**: Automatic via `src/lib/auth.ts`

### Database Schema
- `users` table: Supabase user records
- `tenant_users` table: Links users to tenants
- **Critical**: `tenant_users.user_id` must match Supabase session user ID

## Common Workflows

### Testing Protected Routes

```typescript
import { test, expect } from './fixtures/authFixture';

test('user can access dashboard', async ({ page, authContext }) => {
  // Sign in creates a valid Supabase user with tenant association
  await authContext.signIn('test@example.com');
  
  await page.goto('/app');
  await expect(page.getByTestId('dashboard')).toBeVisible();
});
```

### Checking User in Component

```typescript
import { useAuth } from '@/contexts/AuthProvider';

function MyComponent() {
  const { user, isLoggedIn, loading } = useAuth();
  
  if (loading) return <Spinner />;
  if (!isLoggedIn) return <AuthRequired />;
  
  return <div>Welcome, {user.name}!</div>;
}
```

### Protecting Routes

```typescript
// In routes.tsx
{ 
  path: "/app/services", 
  element: <ProtectedRoute><ServicesPage /></ProtectedRoute> 
}
```

### Making Authenticated API Calls

```typescript
// No special code needed - tokens are auto-injected
const response = await fetch('/.netlify/functions/DatabaseSelect', {
  method: 'POST',
  body: JSON.stringify({ table: 'services' })
});
// Authorization header added automatically by lib/auth.ts
```

## Troubleshooting

### "Authentication Required" shows on protected pages

**Check**: Is `VITE_AUTH_REQUIRED=true`?
- Yes → Authenticate via Supabase or set to `false`
- No → Clear cache, restart dev server

### API returns 401 Unauthorized

**Check**: Session exists?
```javascript
localStorage.getItem('sb-auth-auth-token')
```

**Solution**: Re-authenticate to create new session

### "User not associated with tenant" errors

**Check**: Tenant association exists?
```sql
SELECT * FROM tenant_users WHERE user_id = 'your-user-id';
```

**Solution**: Create tenant association (see `AUTHENTICATION_UNIFIED.md`)

## Key Files

### Editable
- `src/contexts/AuthProvider.tsx` - Auth context using Supabase
- `src/routes/routes.tsx` - Route protection logic
- `.env.example` - Environment configuration

### Read-Only
- `src/lib/auth.ts` - Supabase client and token injection
- `src/store/slices/authSlice.ts` - Redux auth queries
- `netlify/utils/jwt.ts` - JWT validation middleware

## Documentation

- **`AUTHENTICATION_UNIFIED.md`** - Complete architecture guide
- **`AUTHENTICATION_FIX_SUMMARY.md`** - What was fixed and why
- **`QUICKSTART.md`** - Getting started guide
- **`CHANGELOG.md`** - Change history

## Environment Variables

```bash
# Supabase Auth (frontend)
VITE_AUTH_SUPABASE_URL=https://auth.nut.new
VITE_AUTH_SUPABASE_ANON_KEY=your-anon-key

# Supabase Database (backend)
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_SERVICE_ROLE_KEY=your-service-key

# Auth Requirement
VITE_AUTH_REQUIRED=false  # Set to true in production
```

## Testing

All tests should use `authFixture`:

```typescript
import { test, expect } from './fixtures/authFixture';
// NOT: import { test } from '@playwright/test';

test('my test', async ({ page, authContext }) => {
  await authContext.signIn('test@example.com');
  // ... test code
});
```

## Migration Notes

If you worked with an older version:
- Telegram WebApp authentication has been removed
- Mock development users have been removed
- All authentication now goes through Supabase
- Frontend and backend use same user identity

## Security

✅ **DO**:
- Use `useAuth()` hook for user data
- Use `ProtectedRoute` for protected pages
- Use `authFixture` for tests
- Keep service role keys secret

❌ **DON'T**:
- Manually set user state
- Bypass `ProtectedRoute` for sensitive pages
- Store secrets in `VITE_*` variables (browser-exposed)
- Create separate authentication systems

## Future Enhancements

To add additional authentication methods (e.g., Telegram):

1. Create backend endpoint to validate external auth
2. Exchange external user data for **Supabase JWT token**
3. Store Supabase session normally
4. Frontend continues using `useGetSessionQuery`
5. Backend continues validating Supabase JWT

**Critical**: Never create a separate authentication system. Always generate Supabase sessions regardless of authentication source.

---

**Questions?** See full documentation in `AUTHENTICATION_UNIFIED.md`
