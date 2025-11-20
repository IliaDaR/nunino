# NUMINO Quick Start Guide

Welcome to NUMINO - a Telegram-integrated booking platform for service providers!

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- A Telegram account
- Supabase account (database will be configured automatically)

### Installation

```bash
# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env and add your Supabase credentials

# Run development server
pnpm dev
```

## 🔐 Authentication

NUMINO uses **Supabase authentication** for user management. The authentication system is unified across frontend and backend.

### For Development

#### Option 1: Without Authentication (Quick Testing)

Set `VITE_AUTH_REQUIRED=false` in your `.env` file (this is the default):

```bash
# .env
VITE_AUTH_REQUIRED=false
```

This allows you to:
- Access all pages without authentication
- Test UI and layout quickly
- **Note**: Backend API calls will still fail without a valid session

#### Option 2: With Authentication (Full Testing)

1. Set `VITE_AUTH_REQUIRED=true` in `.env`
2. Authenticate via Supabase OAuth (Google, etc.)
3. Ensure your user has a `tenant_users` record in the database
4. Access master cabinet features normally

**Creating a Test Tenant Association**:

```sql
-- Get your user ID from Supabase session (check browser localStorage)
-- Then create tenant and association:
INSERT INTO tenants (id, type, name, slug, city, status)
VALUES (gen_random_uuid(), 'MASTER', 'Test Master', 'test-master', 'Moscow', 'ACTIVE')
RETURNING id;

INSERT INTO tenant_users (user_id, tenant_id, role, display_name, is_active)
VALUES (
  'your-user-id-from-session',
  'tenant-id-from-above',
  'OWNER',
  'Your Name',
  true
);
```

### For Production

In production, users authenticate via Supabase OAuth providers (Google, GitHub, etc.). The backend validates JWT tokens to ensure secure access.

See `AUTHENTICATION_UNIFIED.md` for complete authentication documentation.

## 📱 Application Structure

### Public Routes (No Auth Required)
- `/m/:slug` - Master's public storefront (for client bookings)
- `/booking/manage?token=...` - Booking management page

### Protected Routes (Auth Required)
- `/` - Home page with quick actions
- `/app` - Main dashboard
- `/app/services` - Services management
- `/app/schedule` - Schedule and working hours
- `/app/bookings` - Calendar of bookings
- `/app/clients` - Client database
- `/app/settings` - Profile and settings

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components (read-only)
│   └── blocks/         # Custom business components
├── contexts/           # React contexts (AuthProvider)
├── pages/              # Page components (routes)
├── store/              # Redux store and slices
├── types/              # TypeScript type definitions
│   ├── telegram.ts     # Telegram WebApp types
│   └── ...
└── lib/                # Utility functions

netlify/
└── functions/          # Backend API functions

database.xml            # Database schema (auto-synced)
```

## 🎨 Key Features

### For Masters/Service Providers
- ✅ Create and manage services
- ✅ Set working hours and schedule
- ✅ View booking calendar
- ✅ Manage client database
- ✅ Customize storefront appearance
- ✅ Multiple tariff plans

### For Clients
- ✅ Browse services on public storefront
- ✅ Book appointments online
- ✅ Manage bookings via token link
- ✅ No registration required

## 🗄️ Database

The database schema is defined in `database.xml` and automatically synced to Supabase.

Key tables:
- `tenants` - Master/salon accounts
- `tenant_users` - User accounts (with telegram_id)
- `services` - Services offered
- `bookings` - Client bookings
- `customers` - Client database
- `weekly_schedule` - Working hours
- `schedule_exceptions` - Holidays/time off

## 🔧 Development Commands

```bash
# Start dev server
pnpm dev

# Build for production
pnpm build

# Run tests
pnpm test

# Type checking
pnpm type-check

# Lint code
pnpm lint
```

## 📚 Documentation

- `AUTHENTICATION_UNIFIED.md` - **Current authentication system documentation**
- `TELEGRAM_AUTH.md` - Legacy Telegram authentication (removed)
- `AUTHENTICATION_MIGRATION_SUMMARY.md` - Previous migration details
- `CHANGELOG.md` - Project change history
- `features.md` - Feature specifications

## 🐛 Common Issues

### "Authentication Required" message on protected routes

**Cause**: `VITE_AUTH_REQUIRED=true` and no active Supabase session

**Solution**: 
- Set `VITE_AUTH_REQUIRED=false` in `.env` for development
- OR authenticate via Supabase OAuth
- Clear browser cache and refresh if needed

### 404 Page Not Found

**Cause**: Route doesn't exist or app not properly initialized

**Solution**: Check that the route exists in `src/routes/routes.tsx`

### Database connection errors

**Cause**: Missing or incorrect Supabase credentials

**Solution**: 
1. Check `.env` file has correct `VITE_SUPABASE_URL` and `VITE_SUPABASE_SERVICE_ROLE_KEY`
2. Verify Supabase project is active
3. Database will be created automatically on first run

## 🚢 Deployment

The app is designed to deploy on Netlify:

1. Connect your GitHub repository to Netlify
2. Configure environment variables in Netlify dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_SERVICE_ROLE_KEY`
3. Deploy - the build process handles everything automatically
4. Set up Telegram Mini App to point to your Netlify URL

## 📞 Getting Help

- Review documentation files in the project root
- Check `src/contexts/AuthProvider.tsx` for auth logic
- Examine `src/routes/routes.tsx` for routing setup
- Look at existing pages in `src/pages/` for examples

## 🎯 Next Steps

1. **Set up environment** - Configure `.env` with `VITE_AUTH_REQUIRED=false`
2. **Explore the dashboard** - Visit `/app` (or `/` for home page)
3. **Set up test user** - For full testing, authenticate and create tenant association
4. **Create test services** - Go to `/app/services`
5. **Set working hours** - Configure in `/app/schedule`
6. **Test public storefront** - Create a slug and visit `/m/your-slug`

## 🔐 Security Notes

- Never commit `.env` file to version control
- Keep `VITE_SUPABASE_SERVICE_ROLE_KEY` secret
- In production, validate Telegram data on backend
- Use HTTPS for all production deployments

## 🌟 Features Coming Soon

- [ ] Telegram Mini App integration (optional)
- [ ] SMS notifications via SMS Aero
- [ ] Telegram Bot API integration
- [ ] Payment integration (ЮKassa/Robokassa)
- [ ] Master catalog/directory
- [ ] Boost system for visibility
- [ ] Advanced admin panel

---

**Welcome to NUMINO!** 🎉

For more details, see the other documentation files or explore the codebase.
