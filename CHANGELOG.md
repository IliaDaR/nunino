# App Template Changelog

## 2025-01-XX - NUMINO Authentication System Unified

### Fixed
- ✅ **Fixed dual authentication system conflict** causing authorization failures
  - Frontend and backend now use the same authentication source (Supabase)
  - Fixed "user not associated with any tenant" errors when accessing master cabinet
  - Resolved authorization failures when trying to add services or access protected features
  
### Removed
- ❌ Removed Telegram WebApp authentication from `AuthProvider.tsx`
- ❌ Removed mock user creation in development mode
- ❌ Removed `window.Telegram?.WebApp` checks

### Changed
- 🔄 **AuthProvider (`src/contexts/AuthProvider.tsx`)**:
  - Now uses `useGetSessionQuery` from Redux store (Supabase session)
  - Simplified to use Supabase authentication consistently
  - Removed all Telegram WebApp-specific code
  
- 🔄 **Protected Routes (`src/routes/routes.tsx`)**:
  - Updated "Authentication Required" message to be generic
  - Added proper `data-testid` attributes for testing
  
- 🔄 **Home Page (`src/pages/Home.tsx`)**:
  - Removed unauthenticated landing page
  - Page now assumes authentication via `ProtectedRoute`
  
- 🔄 **Environment Configuration (`.env.example`)**:
  - Added `VITE_AUTH_REQUIRED=false` for development
  - Allows development without authentication when needed

### Technical Details

**Problem**: The application had two separate authentication systems running simultaneously:
1. **Supabase OAuth** (backend) - Used by Netlify functions via `requiresAuth()` middleware
2. **Telegram WebApp** (frontend) - Used by `AuthProvider` for UI state

This caused authorization failures:
- Frontend: User appears as `dev-user-1` (Telegram mock)
- Backend: Validates Google OAuth token for `iliadavkin1@gmail.com`
- Database: No `tenant_users` record for Google OAuth user
- Result: Authorization check fails, user cannot access features

**Solution**: Unified authentication to use Supabase end-to-end:
- Frontend now uses `useGetSessionQuery` (same as backend)
- Both frontend and backend work with identical user identity
- Database queries succeed because user IDs match

**Files Modified**:
- `src/contexts/AuthProvider.tsx` - Uses Supabase session instead of Telegram
- `src/routes/routes.tsx` - Updated auth messaging
- `src/pages/Home.tsx` - Removed unauthenticated state
- `.env.example` - Added `VITE_AUTH_REQUIRED` flag

## 2025-01-XX - NUMINO Authentication Development Mode Fix

### Fixed
- ✅ Enabled mock user by default in development mode to fix "Authentication Required" error
- ✅ App now works immediately in web browsers without Telegram context
- ✅ Developers can test all protected routes without additional configuration

### Changed
- 🔄 Updated `AuthProvider.tsx` to automatically create mock user when not in Telegram context
- 🔄 Updated `QUICKSTART.md` to reflect mock user is enabled by default
- 🔄 Updated `TELEGRAM_AUTH.md` to document automatic development mode behavior
- 🔄 Updated `AUTHENTICATION_MIGRATION_SUMMARY.md` to note mock user is enabled by default

### Technical Details
- Mock user credentials: `dev-user-1`, `dev@numino.local`, "Development User"
- Mock user only activates when `window.Telegram?.WebApp` is not available
- Production deployments should restrict access to Telegram Mini App only

## 2025-01-XX - NUMINO Authentication Fix

### Removed
- ❌ Removed Google OAuth authentication (not in original requirements)
- ❌ Removed email/password authentication (not in original requirements)
- ❌ Deleted `src/components/LoginForm.tsx` (Google & email login forms)
- ❌ Deleted `src/components/RegistrationForm.tsx` (registration forms)
- ❌ Deleted `src/components/AuthUtils.tsx` (password reset utilities)
- ❌ Deleted `src/pages/Login.tsx` (login page)
- ❌ Deleted `src/pages/Register.tsx` (registration page)
- ❌ Removed `/login` and `/register` routes from router

### Added
- ✅ Implemented Telegram WebApp authentication as primary auth method
- ✅ Added `TELEGRAM_AUTH.md` documentation
- ✅ Updated `AuthProvider` to use `window.Telegram.WebApp` API
- ✅ Added development mode support with mock user option
- ✅ Created new Home page with NUMINO platform overview
- ✅ Made public routes (`/m/:slug`, `/booking/manage`) accessible without auth

### Changed
- 🔄 Updated `ProtectedRoute` to show "Authentication Required" message instead of redirecting to /login
- 🔄 Removed `GuestRoute` component (no longer needed)
- 🔄 Updated Home page to show NUMINO welcome screen and quick actions
- 🔄 Modified routing to align with Telegram-first architecture

### Technical Details
- Authentication now extracts user data from Telegram WebApp context
- User ID comes from Telegram user ID
- Email generated as `{username}@telegram.user`
- Avatar loaded from Telegram profile photo
- Session management handled through Telegram context

### Migration Notes
- This change aligns the codebase with the original NUMINO requirements
- The platform is designed to work as a Telegram Mini App
- All OAuth and traditional web authentication has been removed
- Backend should validate Telegram WebApp data using bot token

## 2025-11-02

### Dependencies Added
- Added `react-markdown@9.0.1` for markdown rendering support
- Added `remark-gfm@4.0.1` for GitHub Flavored Markdown (tables, strikethrough, task lists, etc.)
- Added `react-syntax-highlighter@15.6.1` for code syntax highlighting in markdown
- Added `@types/react-syntax-highlighter@15.5.13` as dev dependency for TypeScript support

### Reference App Ingestion
- Updated package.json based on IssueTracker reference app requirements
- Enables apps to render rich markdown content with code highlighting
- Supports features used in MarkdownEditor and IssueDetailView components
