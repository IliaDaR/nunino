# Telegram Authentication Setup

## Overview

NUMINO uses **Telegram WebApp authentication** as the primary (and only) authentication method. This approach is aligned with the original requirements where the platform is designed to work as a Telegram Mini App or bot-integrated service.

## How It Works

### 1. Telegram WebApp Context

When users open the app through Telegram (either as a Mini App or via a bot), the Telegram client automatically injects the `window.Telegram.WebApp` object with user information.

### 2. Authentication Flow

The authentication happens automatically in `src/contexts/AuthProvider.tsx`:

1. On app initialization, the provider checks for `window.Telegram.WebApp.initDataUnsafe.user`
2. If found, it extracts user information (ID, name, username, photo)
3. Creates a `UserInfo` object and marks the user as authenticated
4. Notifies Telegram that the app is ready via `Telegram.WebApp.ready()`

### 3. User Information Mapping

Telegram user data is mapped to the application's `UserInfo` interface:

- `id`: Telegram user ID (as string)
- `email`: Generated as `{username}@telegram.user` or `user{id}@telegram.user`
- `name`: Combination of first_name and last_name from Telegram
- `avatar_url`: User's profile photo URL from Telegram

## Development Mode

For local development outside of Telegram:

1. The app automatically creates a mock user when not running in Telegram context
2. You'll see "Not running in Telegram WebApp context" warning in console (this is normal)
3. The mock user allows you to access all protected routes and test the application
4. Mock user credentials:
   - ID: `dev-user-1`
   - Email: `dev@numino.local`
   - Name: `Development User`

This behavior is enabled by default in `AuthProvider.tsx` to make local development seamless. In production deployments, you should ensure the app is only accessible through Telegram Mini App to maintain security.

## Removed Components

The following traditional web authentication components were removed as they don't align with the Telegram-first approach:

- ❌ Google OAuth login
- ❌ Email/password login
- ❌ Registration forms
- ❌ Password reset flows
- ❌ `/login` and `/register` routes

## Database Schema

The database already supports Telegram authentication:

- `tenant_users` table has `telegram_id` column (bigint)
- `tenant_settings` has `notify_telegram_enabled` flag
- No email/password authentication columns

## Public Routes

The following routes are accessible without authentication:

- `/m/:slug` - Public master storefront (for client bookings)
- `/booking/manage` - Booking management with token

All `/app/*` routes require authentication.

## Backend Integration

When making API calls, the backend should:

1. Receive Telegram user data from the frontend
2. Validate the data using Telegram Bot API
3. Create/update user records with `telegram_id`
4. Return session tokens or use Telegram-based sessions

## Setting Up a Telegram Bot

To use this app as a Telegram Mini App:

1. Create a bot via [@BotFather](https://t.me/botfather)
2. Set up a Mini App using `/newapp` command
3. Configure the Mini App URL to point to your deployed NUMINO instance
4. Users can then open the app through the bot

## Testing in Telegram

1. Open Telegram Desktop or Mobile app
2. Start your bot
3. Click on the Mini App menu button
4. The app will load with full authentication

## Security Considerations

- Telegram WebApp data should be validated on the backend
- Use `window.Telegram.WebApp.initData` (raw string) for backend verification
- Backend should verify the data hash against the bot token
- Consider implementing session management with expiry

## Future Enhancements

- Backend Telegram data verification endpoint
- Session management with refresh tokens
- Telegram Bot API integration for notifications
- Deep linking support for bot messages
