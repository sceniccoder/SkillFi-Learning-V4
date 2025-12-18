# SkillFi Database Setup

## 📦 Database Credentials

### Demo Login Credentials

All demo accounts use the password: **`password123`**

#### 👨‍🎓 Students
```
priya.sharma@dtu.ac.in    / password123
arjun.mehta@iitb.ac.in    / password123
kavya.reddy@dtu.ac.in     / password123
rohan.gupta@iitb.ac.in    / password123
sneha.patel@bits.ac.in    / password123
```

#### 🏛️ Placement Cells
```
placement@dtu.ac.in       / password123
placement@iitb.ac.in      / password123
placement@bits.ac.in      / password123
```

#### 💼 Recruiters
```
hiring@techcorp.com       / password123
hr@innovate.io            / password123
talent@startup.in         / password123
```

---

## 🚀 Quick Setup

### Option 1: Using Supabase (Recommended)

1. **Create Account**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project

2. **Run Schema**
   - Go to SQL Editor
   - Copy and paste `schema.sql`
   - Execute

3. **Seed Data**
   - Copy and paste `seed.sql`
   - Execute

4. **Get Connection String**
   - Settings → Database → Connection String
   - Copy the URI

5. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   - Update `DATABASE_URL` with your connection string

### Option 2: Local PostgreSQL

1. **Install PostgreSQL**
   ```bash
   # Windows (using Chocolatey)
   choco install postgresql
   
   # Or download from postgresql.org
   ```

2. **Create Database**
   ```bash
   psql -U postgres
   CREATE DATABASE skillfi_db;
   \q
   ```

3. **Run Schema**
   ```bash
   psql -U postgres -d skillfi_db -f database/schema.sql
   ```

4. **Seed Data**
   ```bash
   psql -U postgres -d skillfi_db -f database/seed.sql
   ```

5. **Configure Environment**
   ```bash
   cp .env.example .env
   ```
   - Set: `DATABASE_URL="postgresql://postgres:password@localhost:5432/skillfi_db"`

---

## 📊 Database Schema Overview

### Core Tables

#### Users
- Stores all user accounts (students, placement cells, recruiters)
- Email + password_hash authentication
- Role-based access control

#### Students
- Links to users table
- Employability metrics
- Weekly credits tracking
- Verification status

#### Placement Cells
- College administrators
- Links to college and user

#### Recruiters
- Company information
- Verification status

#### Colleges
- Educational institutions
- Verification status

#### Talent Pools
- College-managed student groups
- Role-specific categorization

#### Skill Events
- Student activity tracking
- Credit earning records
- Impact levels

#### Tasks
- Available opportunities
- Credit values
- Difficulty levels

#### Verification Requests
- Student verification workflow
- Document tracking

#### Shortlisted Candidates
- Recruiter bookmarks
- Hiring pipeline

---

## 🔐 Security Features

### Password Hashing
- Using bcrypt with 10 rounds
- Stored as password_hash in database
- Never store plain text passwords

### JWT Tokens
- Session management
- Expiry tracking
- Token revocation support

### SQL Injection Protection
- Parameterized queries
- Input validation
- Type checking

---

## 🛠️ Database Management

### View All Users
```sql
SELECT email, name, role, created_at 
FROM users 
ORDER BY created_at DESC;
```

### Check Student Stats
```sql
SELECT u.name, s.employability_score, s.visibility_score, s.weekly_credits
FROM students s
JOIN users u ON s.user_id = u.id
ORDER BY s.employability_score DESC;
```

### View Talent Pools
```sql
SELECT tp.name, c.name as college, COUNT(sp.student_id) as student_count
FROM talent_pools tp
JOIN colleges c ON tp.college_id = c.id
LEFT JOIN student_pools sp ON tp.id = sp.pool_id
GROUP BY tp.id, tp.name, c.name;
```

### Recent Activity
```sql
SELECT u.name, se.title, se.credits_earned, se.created_at
FROM skill_events se
JOIN students s ON se.student_id = s.id
JOIN users u ON s.user_id = u.id
ORDER BY se.created_at DESC
LIMIT 10;
```

---

## 🔄 Migrations

### Reset Database
```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;
```

Then run schema.sql and seed.sql again.

### Backup Database
```bash
pg_dump -U postgres skillfi_db > backup.sql
```

### Restore Database
```bash
psql -U postgres skillfi_db < backup.sql
```

---

## 📈 Performance Tips

### Indexes Created
- User emails (unique)
- User roles
- Student employability scores
- Verification statuses
- All foreign keys

### Query Optimization
- Use EXPLAIN ANALYZE for slow queries
- Consider materialized views for analytics
- Add indexes based on query patterns

---

## 🧪 Testing Queries

### Login Test
```sql
SELECT u.id, u.email, u.role, u.password_hash
FROM users u
WHERE u.email = 'priya.sharma@dtu.ac.in';
```

### Student Dashboard Data
```sql
SELECT 
    u.name,
    s.employability_score,
    s.visibility_score,
    s.weekly_credits,
    s.consistency_score,
    s.learning_velocity,
    s.execution_quality,
    c.name as college_name
FROM students s
JOIN users u ON s.user_id = u.id
JOIN colleges c ON s.college_id = c.id
WHERE u.email = 'priya.sharma@dtu.ac.in';
```

---

## 📝 Environment Variables

Create `.env` file:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/skillfi_db"
JWT_SECRET="your-super-secret-key"
JWT_EXPIRY="7d"
BCRYPT_ROUNDS=10
```

---

## 🚨 Troubleshooting

### Connection Failed
- Check PostgreSQL is running
- Verify connection string
- Check firewall rules

### Permission Denied
```sql
GRANT ALL PRIVILEGES ON DATABASE skillfi_db TO your_user;
```

### UUID Extension Missing
```sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
```

---

## 📚 Next Steps

1. Set up database connection in `/lib/db.ts`
2. Implement authentication endpoints
3. Create API routes for CRUD operations
4. Add password reset functionality
5. Implement email verification

---

**Database is ready!** Use the credentials above to test login functionality.
