/**
 * Stripe Configuration
 *
 * IMPORTANT: For production, this should use environment variables.
 *
 * To use environment variables:
 * 1. Install react-native-dotenv: npm install react-native-dotenv
 * 2. Create .env file with: STRIPE_PUBLISHABLE_KEY=your_key_here
 * 3. Import from "@env": import { STRIPE_PUBLISHABLE_KEY } from "@env"
 * 4. Use: export const STRIPE_PUBLISHABLE_KEY = STRIPE_PUBLISHABLE_KEY;
 */

// TODO: Replace with your own Stripe publishable key
// Get it from: https://dashboard.stripe.com/apikeys
export const STRIPE_PUBLISHABLE_KEY = process.env.STRIPE_PUBLISHABLE_KEY || "";

// Validation helper
export const isStripeConfigured = () => {
  return STRIPE_PUBLISHABLE_KEY.length > 0;
};

// Warning if not configured
if (!isStripeConfigured()) {
  console.warn(
    "[StripeConfig] Stripe publishable key is not configured. Payment features will not work."
  );
}
