# RoomSlice Backend Setup

## Environment Configuration

This application requires several environment variables to be configured for proper operation.

### Required Environment Variables

Create a file named `application-local.properties` in `src/main/resources/` with the following configuration:

```properties
# Database Configuration
spring.datasource.url=jdbc:postgresql://YOUR_HOST:5432/YOUR_DATABASE
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD

# JWT Secret (generate a secure random string, minimum 32 bytes)
security.jwt.secret=YOUR_JWT_SECRET_HERE

# Google OAuth Client ID
google.clientId=YOUR_GOOGLE_CLIENT_ID

# Stripe API Keys
stripe.secret-key=YOUR_STRIPE_SECRET_KEY
stripe.publishable-key=YOUR_STRIPE_PUBLISHABLE_KEY
```

### Alternative: Using Environment Variables

Instead of creating `application-local.properties`, you can set environment variables:

```bash
export DATABASE_URL="jdbc:postgresql://YOUR_HOST:5432/YOUR_DATABASE"
export DATABASE_USERNAME="YOUR_USERNAME"
export DATABASE_PASSWORD="YOUR_PASSWORD"
export JWT_SECRET="YOUR_JWT_SECRET_HERE"
export GOOGLE_CLIENT_ID="YOUR_GOOGLE_CLIENT_ID"
export STRIPE_SECRET_KEY="YOUR_STRIPE_SECRET_KEY"
export STRIPE_PUBLISHABLE_KEY="YOUR_STRIPE_PUBLISHABLE_KEY"
```

### Getting API Keys

1. **Database (PostgreSQL/Supabase)**: Set up your database and get connection credentials
2. **JWT Secret**: Generate a secure random string (minimum 32 characters)
   ```bash
   openssl rand -base64 32
   ```
3. **Google OAuth**: Create a project in [Google Cloud Console](https://console.cloud.google.com/)
4. **Stripe**: Get your API keys from [Stripe Dashboard](https://dashboard.stripe.com/apikeys)

## Running the Application

After configuring your environment variables:

```bash
./gradlew bootRun
```

The application will start on `http://localhost:8005`

## Security Notes

⚠️ **IMPORTANT**:

- Never commit `application-local.properties` to version control
- Never commit actual API keys or passwords
- Use different credentials for development and production
- Rotate secrets regularly, especially if exposed
