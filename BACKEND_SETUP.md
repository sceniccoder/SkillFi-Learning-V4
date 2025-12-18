# SkillFi Backend Integration Guide

## 🚀 Making All Features Work

Follow these steps to get all features running with database integration:

### Step 1: Set Up PostgreSQL Database

#### Option A: Local PostgreSQL (Windows)
```powershell
# Install PostgreSQL (using Chocolatey)
choco install postgresql

# Start PostgreSQL service
Start-Service postgresql-x64-14

# Create database
psql -U postgres
CREATE DATABASE skillfi_db;
\q
```

#### Option B: Use Supabase (Recommended - No Installation Required)
1. Go to [supabase.com](https://supabase.com) and create a free account
2. Create a new project
3. Go to SQL Editor and run `database/schema.sql`
4. Then run `database/seed.sql` to add demo data
5. Get your connection string from Settings → Database

### Step 2: Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# Database
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/skillfi_db"

# For Supabase, use the connection string from your project:
# DATABASE_URL="postgresql://postgres.[PROJECT_ID]:[YOUR_PASSWORD]@aws-0-us-east-1.pooler.supabase.com:6543/postgres"

# Authentication
JWT_SECRET="your-super-secret-jwt-key-change-in-production-to-random-string"
JWT_EXPIRY="7d"
BCRYPT_ROUNDS=10

# Application
NEXT_PUBLIC_API_URL="http://localhost:3000/api"
NODE_ENV="development"
```

### Step 3: Initialize Database

#### If using local PostgreSQL:
```powershell
# Run schema
psql -U postgres -d skillfi_db -f database/schema.sql

# Run seed data
psql -U postgres -d skillfi_db -f database/seed.sql
```

#### If using Supabase:
- Already done in Step 1!

### Step 4: Start the Development Server

```powershell
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

---

## 📋 Features Now Working

### ✅ Authentication
- **Login**: `/auth/login`
  - Real JWT authentication
  - Session management
  - Role-based redirects
  
- **Register**: `/auth/register` (when you build the updated page)
  - Create new accounts
  - Password hashing with bcrypt
  - Automatic role assignment

### ✅ Student Dashboard (`/student`)
- Real employability metrics from database
- Task submission with credit tracking
- Activity timeline from database
- Weekly progress charts
- Profile management

### ✅ Placement Cell Dashboard (`/placement`)
- Live analytics from database
- Student verification queue
- Approve/reject verification requests
- Talent pool management
- Create and manage pools
- Real-time student counts

### ✅ Recruiter Dashboard (`/recruiter`)
- Browse verified talent pools
- View candidates with real metrics
- Shortlist candidates
- Filter by pool
- Sortable candidate lists

---

## 🔑 Demo Login Credentials

### Students
```
Email: priya.sharma@dtu.ac.in
Password: password123
```

```
Email: arjun.mehta@iitb.ac.in
Password: password123
```

### Placement Cells
```
Email: placement@dtu.ac.in
Password: password123
```

```
Email: placement@iitb.ac.in
Password: password123
```

### Recruiters
```
Email: hiring@techcorp.com
Password: password123
```

```
Email: hr@innovate.io
Password: password123
```

---

## 🛠️ API Endpoints Available

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register new user
- `GET /api/auth/me` - Get current user

### Student
- `GET /api/student/profile` - Get student profile
- `GET /api/student/tasks` - Get available tasks
- `GET /api/student/activities` - Get activity history
- `POST /api/student/submit-task` - Submit a task

### Placement Cell
- `GET /api/placement/analytics` - Get college analytics
- `GET /api/placement/verification-queue` - Get pending verifications
- `POST /api/placement/verify-student` - Approve/reject verification
- `GET /api/placement/talent-pools` - Get talent pools
- `POST /api/placement/talent-pools` - Create new pool

### Recruiter
- `GET /api/recruiter/talent-pools` - Get all verified pools
- `GET /api/recruiter/candidates` - Get candidates (with optional poolId filter)
- `POST /api/recruiter/shortlist` - Shortlist a candidate
- `GET /api/recruiter/shortlist` - Get shortlisted candidates

### General
- `GET /api/colleges` - Get all colleges

---

## 🔧 Technical Implementation

### Database Layer
- **PostgreSQL** with connection pooling
- **Transaction support** for atomic operations
- **Indexes** on frequently queried columns
- **Triggers** for automatic timestamp updates

### Authentication
- **bcrypt** password hashing (10 rounds)
- **JWT tokens** with 7-day expiry
- **Bearer token** authentication
- **Role-based access control**

### API Architecture
- **Next.js 14 Route Handlers**
- **Middleware** for auth and CORS
- **Error handling** with consistent responses
- **Type safety** with TypeScript

### Frontend Integration
- **AuthContext** for global auth state
- **APIClient** for making authenticated requests
- **localStorage** for token persistence
- **Automatic redirects** based on user role

---

## 🧪 Testing the Features

### 1. Test Authentication
```powershell
# Login request
curl -X POST http://localhost:3000/api/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"priya.sharma@dtu.ac.in\",\"password\":\"password123\"}'
```

### 2. Test Protected Routes
```powershell
# Get student profile (replace TOKEN with actual token from login)
curl -X GET http://localhost:3000/api/student/profile `
  -H "Authorization: Bearer TOKEN"
```

### 3. Test in Browser
1. Go to [http://localhost:3000/auth/login](http://localhost:3000/auth/login)
2. Use any demo credential from above
3. Explore the dashboard
4. Try submitting tasks, verifying students, or shortlisting candidates

---

## 📊 Database Schema Overview

### Core Tables
- **users** - All user accounts
- **students** - Student profiles and metrics
- **placement_cells** - College administrators
- **recruiters** - Company recruiters
- **colleges** - Educational institutions
- **talent_pools** - Student groups
- **skill_events** - Activity tracking
- **tasks** - Available opportunities
- **task_submissions** - Student submissions
- **verification_requests** - Student verification workflow
- **shortlisted_candidates** - Recruiter bookmarks

Full schema documentation in `database/README.md`

---

## ⚠️ Troubleshooting

### Database Connection Failed
```
Error: connect ECONNREFUSED
```
**Solution**: Make sure PostgreSQL is running or your Supabase connection string is correct.

### Authentication Errors
```
Error: jwt malformed
```
**Solution**: Clear browser localStorage and login again.

### Module Not Found
```
Error: Cannot find module 'pg'
```
**Solution**: Run `npm install` to install dependencies.

---

## 🚀 Next Steps

1. **Start Development Server**: `npm run dev`
2. **Login**: Use demo credentials
3. **Explore Dashboards**: Test all three roles
4. **Submit Tasks**: Try student task submission
5. **Verify Students**: Test placement cell workflow
6. **Shortlist Candidates**: Test recruiter features

All features are now connected to real database operations! 🎉
