# RoomSlice Mobile Setup

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (Mac) or Android Emulator

## Installation

1. **Install dependencies:**

   ```bash
   npm install
   # or
   yarn install
   ```

2. **Configure Environment Variables:**

   Create a `.env` file in the root of the RoomSliceMobile directory:

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` with your actual values:

   ```
   API_BASE_URL=http://localhost:8005
   ```

   **Note:** If you're testing on a physical device, replace `localhost` with your computer's local IP address (e.g., `http://xxx.xxx.xxx.xxx:8005`)

## Important Configuration Files

### Stripe Configuration

The Stripe publishable key is configured in `src/config/StripeConfig.ts`. You need to:

1. Set the `STRIPE_PUBLISHABLE_KEY` environment variable, OR
2. Temporarily hardcode your key in `StripeConfig.ts` for testing (don't commit this!)

⚠️ **Never commit your actual Stripe keys to the repository**

### API URL Configuration

Currently, the API URLs are hardcoded in the following files:

- `src/api/HouseholdApi.ts` (line 1)
- `src/api/PaymentTaskApi.ts` (line 8)
- `src/api/TaskApi.ts` (line 7)
- `src/utils/constants.tsx` (lines 15-16)

### Updating API URLs

**For Development:**

- Use `http://localhost:8005` when running on the same machine
- Use `http://YOUR_LOCAL_IP:8005` when testing on physical devices

**For Production:**

- Update all API URLs to point to your production backend

### Recommended: Environment Variables

To avoid hardcoding URLs, consider implementing environment variables:

1. Install react-native-dotenv:

   ```bash
   npm install react-native-dotenv
   ```

2. Configure in `babel.config.js`

3. Update API files to use `process.env.API_BASE_URL`

## Running the Application

```bash
# Start the development server
npm start
# or
npx expo start

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android
```

## Google Sign-In Setup (Optional)

If you plan to use Google Sign-In:

1. Uncomment the code in `src/config/GoogleSignInConfig.ts`
2. Get OAuth credentials from [Google Cloud Console](https://console.cloud.google.com/)
3. Add your Client IDs to the `.env` file
4. Update the configuration file to use environment variables

## Important Notes

⚠️ **Never commit:**

- `.env` file with actual credentials
- Any API keys or secrets
- Personal configuration files

✅ **Safe to commit:**

- `.env.example` with placeholders
- Code without hardcoded credentials

## Troubleshooting

### Cannot connect to backend

- Ensure backend is running on port 8005
- Check firewall settings
- Verify the API URL is correct for your setup
- For physical devices, use your computer's local IP instead of localhost

### Build errors

- Clear cache: `npx expo start -c`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Rebuild native: `cd ios && pod install` (iOS only)

## Project Structure

```
src/
├── api/              # API client functions
├── components/       # React components
├── config/          # Configuration files
├── contexts/        # React contexts
├── redux/           # Redux store and slices
└── utils/           # Utility functions
```
