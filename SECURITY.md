# Security Setup Guide

## Overview

This repository contains both frontend (React Native) and backend (Spring Boot) code. Before running the application, you need to configure several API keys and credentials.

## Backend Configuration

See [RoomsliceBackend/RoomSliceBackend/SETUP.md](RoomsliceBackend/RoomSliceBackend/SETUP.md) for detailed backend setup instructions.

**Required:**

- PostgreSQL database credentials
- JWT secret key
- Google OAuth Client ID
- Stripe API keys (secret and publishable)

## Frontend Configuration

### API Base URL

The frontend currently uses hardcoded localhost URLs. For production or custom deployment:

1. Update the API base URLs in:

   - `RoomSliceMobile/src/api/HouseholdApi.ts`
   - `RoomSliceMobile/src/api/PaymentTaskApi.ts`
   - `RoomSliceMobile/src/api/TaskApi.ts`
   - `RoomSliceMobile/src/utils/constants.tsx`

2. Consider using environment variables for React Native:
   - Install `react-native-dotenv` or similar
   - Create `.env` file (never commit this)
   - Reference: `process.env.API_BASE_URL`

### Stripe Configuration

The Stripe publishable key is configured in `src/config/StripeConfig.ts`:

1. Set the `STRIPE_PUBLISHABLE_KEY` environment variable
2. Get your publishable key from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)
3. Note: Publishable keys (pk*test*_ or pk*live*_) are safe to use client-side, but still shouldn't be committed

### Google Sign-In (If Enabled)

The Google Sign-In configuration is currently commented out in `src/config/GoogleSignInConfig.ts`. If you plan to use it:

1. Uncomment the code
2. Replace the client IDs with your own from Google Cloud Console
3. Never commit actual client IDs to the repository

## Quick Start Checklist

- [ ] Clone the repository
- [ ] Create backend `application-local.properties` with your credentials
- [ ] Update frontend API URLs if needed
- [ ] Set up database (PostgreSQL/Supabase)
- [ ] Get Google OAuth credentials (if using)
- [ ] Get Stripe API keys (if using payments)
- [ ] Generate JWT secret key
- [ ] Run backend: `cd RoomsliceBackend/RoomSliceBackend && ./gradlew bootRun`
- [ ] Run frontend: `cd RoomSliceMobile && npm install && npm start`

## Important Security Notes

⚠️ **DO NOT COMMIT:**

- Database passwords
- API keys (Stripe, Google, etc.)
- JWT secrets
- Any `.env` or `application-local.properties` files

✅ **SAFE TO COMMIT:**

- `application.properties.example`
- Configuration templates
- This SECURITY.md file
- Code without hardcoded credentials

## Need Help?

If you've accidentally committed sensitive data:

1. Rotate all exposed credentials immediately
2. Use `git filter-branch` or BFG Repo-Cleaner to remove from history
3. Force push the cleaned repository (coordinate with team first)

For security issues, please create a private issue or contact the maintainers directly.
