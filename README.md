# RoomSlice

A household task and payment management application with a React Native mobile frontend, Spring Boot backend, and Postgre DB in Supabase. Integrated with JWT, Stripe, with OAuth coming on the way.

## 🚀 Quick Start

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd RoomsliceBackend/RoomSliceBackend
   ```

2. Create your local configuration file:
   ```bash
   cp src/main/resources/application.properties.example src/main/resources/application-local.properties
   ```

3. Edit `application-local.properties` with your actual credentials (see [Backend SETUP.md](RoomsliceBackend/RoomSliceBackend/SETUP.md))

4. Run the backend:
   ```bash
   ./gradlew bootRun
   ```

### Frontend Setup
1. Navigate to the mobile directory:
   ```bash
   cd RoomSliceMobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Update API URLs in these files (currently set to localhost):
   - `src/api/HouseholdApi.ts`
   - `src/api/PaymentTaskApi.ts`
   - `src/api/TaskApi.ts`

4. Start the app:
   ```bash
   npm start
   ```

## 📋 Required Configuration

### Backend (Required)
- **Database**: PostgreSQL or Supabase connection
- **JWT Secret**: Secure random string (32+ characters)
- **Google OAuth Client ID**: From Google Cloud Console
- **Stripe Keys**: Secret and publishable keys from Stripe Dashboard

### Frontend
- **API Base URL**: Backend server URL (default: http://localhost:8005)

See [SECURITY.md](SECURITY.md) for detailed security setup instructions.

## 🏗️ Project Structure

```
RoomSlice2/
├── RoomsliceBackend/          # Spring Boot backend
│   └── RoomSliceBackend/
│       ├── src/main/kotlin/   # Kotlin source files
│       ├── src/main/resources/
│       │   ├── application.properties         # Sanitized config (safe to commit)
│       │   └── application.properties.example # Template with placeholders
│       └── SETUP.md           # Backend setup instructions
│
├── RoomSliceMobile/           # React Native frontend
│   ├── app/                   # Expo Router pages
│   ├── src/
│   │   ├── api/              # API client functions
│   │   ├── components/       # React components
│   │   ├── redux/            # State management
│   │   └── utils/            # Utilities
│   └── SETUP.md              # Frontend setup instructions
│
└── SECURITY.md               # Security guidelines
```

## 🔒 Security

This repository has been sanitized for public sharing. All sensitive data has been removed:

### ✅ Removed/Protected:
- ✅ Database credentials
- ✅ JWT secrets
- ✅ API keys (Google OAuth, Stripe)
- ✅ Passwords and tokens

### ⚠️ Before Running:
You must configure your own credentials in `application-local.properties` (backend) and update API URLs (frontend).

**Important:** The `.gitignore` files are configured to prevent accidentally committing:
- `application-local.properties`
- `.env` files
- `*.secret` files

## 📚 Documentation

- [SECURITY.md](SECURITY.md) - Security setup and best practices
- [Backend SETUP.md](RoomsliceBackend/RoomSliceBackend/SETUP.md) - Backend configuration
- [Frontend SETUP.md](RoomSliceMobile/SETUP.md) - Frontend configuration

## 🛠️ Tech Stack

### Backend
- **Language**: Kotlin
- **Framework**: Spring Boot
- **Database**: PostgreSQL
- **Authentication**: JWT + Google OAuth
- **Payments**: Stripe

### Frontend
- **Framework**: React Native (Expo)
- **Language**: TypeScript
- **State Management**: Redux Toolkit
- **Navigation**: Expo Router

## 📝 Features

- 👥 Household management with invite codes
- ✅ Task creation and assignment
- 💰 Payment task tracking
- 💳 Stripe payment integration
- 🔐 Secure authentication with JWT
- 🏠 Multi-user household support

## 🚨 Important Notes

### For Contributors
1. **Never commit sensitive data** - The repository is configured to ignore sensitive files
2. **Use environment variables** - Store secrets in `application-local.properties` or `.env`
3. **Rotate exposed secrets** - If you accidentally commit secrets, rotate them immediately

### For Users
1. This is a development project - use strong, unique credentials
2. For production deployment, use proper secret management (AWS Secrets Manager, HashiCorp Vault, etc.)
3. Enable HTTPS for production deployments
4. Review and update security configurations before production use

## 🔧 Development

### Backend Development
```bash
cd RoomsliceBackend/RoomSliceBackend
./gradlew bootRun
```

Backend runs on `http://localhost:8005`

### Frontend Development
```bash
cd RoomSliceMobile
npm start
```

### Testing on Physical Devices
Update the API URLs from `localhost` to your computer's local IP address:
```typescript
const API_BASE_URL = "http://192.168.1.XXX:8005";
```

## 📄 License

[Add your license here]

## 👤 Author

[Add your information here]

## 🤝 Contributing

[Add contribution guidelines here]

---

**Need help?** Check the setup guides:
- [Backend Setup](RoomsliceBackend/RoomSliceBackend/SETUP.md)
- [Frontend Setup](RoomSliceMobile/SETUP.md)
- [Security Guide](SECURITY.md)

