# SkillFi Platform - Architecture Documentation

## 🏗️ System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     SkillFi Platform                         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   Student    │  │  Placement   │  │  Recruiter   │     │
│  │  Dashboard   │  │  Cell Admin  │  │  Dashboard   │     │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘     │
│         │                  │                  │              │
│         └──────────────────┼──────────────────┘              │
│                            │                                 │
│                  ┌─────────▼─────────┐                      │
│                  │   API Layer       │                      │
│                  └─────────┬─────────┘                      │
│                            │                                 │
│         ┌──────────────────┼──────────────────┐             │
│         │                  │                  │             │
│  ┌──────▼───────┐  ┌──────▼───────┐  ┌──────▼───────┐    │
│  │ Auth Service │  │  Employability│  │ Verification │    │
│  │              │  │   Calculation │  │   Service    │    │
│  └──────────────┘  └──────────────┘  └──────────────┘    │
│                                                              │
│                  ┌─────────────────┐                        │
│                  │   Database      │                        │
│                  │  (PostgreSQL)   │                        │
│                  └─────────────────┘                        │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### 1. Student Employability Calculation

```
Weekly Activity → Credits Earned → Update Metrics
                                   ├── Consistency Score
                                   ├── Learning Velocity
                                   ├── Execution Quality
                                   └── Employability Score
                                           ↓
                                   Calculate Visibility
                                           ↓
                                   Update Recruiter View
```

### 2. Verification Flow

```
Student Registration → Placement Cell → Verification Request
                                              ↓
                                     Review & Approve
                                              ↓
                                     Add to Talent Pool
                                              ↓
                                     Visible to Recruiters
```

### 3. Visibility Decay Model

```
Week 1: Full Visibility (100%)
Week 2: High Activity → Maintain/Increase
Week 2: Low Activity → Gradual Decay (95%)
Week 3+: Continued Low Activity → Further Decay
```

## 🔐 Security Architecture

### Authentication
- JWT-based authentication
- Role-based access control (RBAC)
- Secure password hashing (bcrypt)
- Session management

### Authorization Levels
1. **Student**: Access own profile, tasks, pools
2. **Placement Cell**: Verify students, manage pools
3. **Recruiter**: View verified talent, create roles

## 💾 Database Schema

### Core Tables

#### Users
```sql
users {
  id: uuid PRIMARY KEY
  email: string UNIQUE
  password_hash: string
  name: string
  role: enum('student', 'placement_cell', 'recruiter')
  created_at: timestamp
  last_active: timestamp
}
```

#### Students
```sql
students {
  id: uuid PRIMARY KEY
  user_id: uuid FOREIGN KEY
  college_id: uuid FOREIGN KEY
  verified: boolean
  employability_score: integer
  visibility_score: integer
  weekly_credits: integer
  consistency_score: integer
  learning_velocity: integer
  execution_quality: integer
}
```

#### Talent Pools
```sql
talent_pools {
  id: uuid PRIMARY KEY
  college_id: uuid FOREIGN KEY
  name: string
  verified: boolean
  created_at: timestamp
}
```

#### Skill Events
```sql
skill_events {
  id: uuid PRIMARY KEY
  student_id: uuid FOREIGN KEY
  type: enum
  title: string
  credits_earned: integer
  impact: enum('high', 'medium', 'low')
  timestamp: timestamp
}
```

## 🎯 Core Algorithms

### Employability Score Calculation

```typescript
function calculateEmployability(
  consistency: number,    // 0-100
  velocity: number,       // 0-100
  execution: number,      // 0-100
  credits: number        // weekly credits
): number {
  const weights = {
    consistency: 0.30,
    velocity: 0.25,
    execution: 0.25,
    credits: 0.20
  };
  
  const normalizedCredits = Math.min(credits / 200, 1) * 100;
  
  return Math.round(
    consistency * weights.consistency +
    velocity * weights.velocity +
    execution * weights.execution +
    normalizedCredits * weights.credits
  );
}
```

### Visibility Decay

```typescript
function calculateVisibility(
  employability: number,
  weeklyCredits: number,
  daysSinceActive: number
): number {
  let decayFactor = 1.0;
  
  if (daysSinceActive > 60) decayFactor = 0.3;
  else if (daysSinceActive > 30) decayFactor = 0.6;
  else if (daysSinceActive > 14) decayFactor = 0.85;
  else if (daysSinceActive > 7) decayFactor = 0.95;
  
  const creditBoost = Math.min(weeklyCredits / 150, 1) * 10;
  
  return Math.round(
    Math.min(employability * decayFactor + creditBoost, 100)
  );
}
```

## 🚀 Deployment Strategy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
npm start
```

### Environment Variables
```env
NEXT_PUBLIC_API_URL=https://api.skillfi.com
DATABASE_URL=postgresql://...
JWT_SECRET=...
NEXT_PUBLIC_APP_URL=https://skillfi.com
```

### Recommended Hosting
- **Frontend**: Vercel / Netlify
- **Backend API**: AWS Lambda / Railway / Render
- **Database**: Supabase / Neon / PlanetScale
- **CDN**: Cloudflare

## 📈 Scalability Considerations

### Caching Strategy
- Cache employability calculations (1 hour TTL)
- Cache talent pool data (30 min TTL)
- Real-time updates for visibility scores

### Database Optimization
- Index on `employability_score`, `visibility_score`
- Partitioning for `skill_events` by date
- Materialized views for analytics

### API Rate Limiting
- Students: 100 requests/minute
- Placement Cells: 500 requests/minute
- Recruiters: 200 requests/minute

## 🔄 Weekly Cron Jobs

```typescript
// Run every Monday at 00:00 UTC
- Reset weekly credits to 0
- Calculate previous week's consistency
- Update learning velocity trends
- Send weekly summary emails
```

## 📊 Analytics & Monitoring

### Key Metrics to Track
1. Average employability score per college
2. Student retention rate (weekly activity)
3. Recruiter engagement rate
4. Verification approval time
5. Talent pool performance

### Monitoring Tools
- Error tracking: Sentry
- Analytics: Mixpanel / PostHog
- Performance: Vercel Analytics
- Uptime: UptimeRobot

## 🎨 Design System Reference

### Color Palette
- Primary Black: `#0B0B0B`
- Accent Red: `#C1121F`
- Status High: `#22C55E` (Green)
- Status Medium: `#F59E0B` (Yellow)
- Status Low: `#EF4444` (Red)

### Typography
- Font Family: Inter
- Headings: Bold, large spacing
- Body: Regular, readable line-height

### Component Library
- Buttons: Primary (filled), Secondary (outlined)
- Cards: Dark background with subtle borders
- Progress bars: Animated, color-coded
- Tooltips: Informative, context-aware

## 🔒 Compliance & Ethics

### Data Privacy
- GDPR compliant
- Student data encrypted at rest
- No selling of student information
- Clear data retention policies

### Ethical Guidelines
- No addictive mechanics
- Transparent scoring algorithms
- Fair visibility decay (no hard bans)
- College-verified trust system

---

**Built with the philosophy that employability should be earned through consistency, not claimed through credentials.**
