# SkillFi Platform - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Git

### Installation Steps

1. **Clone the repository** (or navigate to the project folder)
```bash
cd "c:\Users\HP\OneDrive\Desktop\All Folders\SkillFi-Learning Platform"
```

2. **Install dependencies**
```bash
npm install
```

3. **Run the development server**
```bash
npm run dev
```

4. **Open in browser**
```
http://localhost:3000
```

## 📁 Project Structure

```
SkillFi-Learning Platform/
├── app/                        # Next.js app directory
│   ├── auth/                   # Authentication pages
│   │   ├── login/              # Login page
│   │   └── register/           # Registration page
│   ├── student/                # Student dashboard
│   ├── placement/              # Placement cell dashboard
│   ├── recruiter/              # Recruiter dashboard
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Landing page
├── components/                 # Reusable components
│   ├── layout/                 # Layout components
│   │   └── Sidebar.tsx         # Navigation sidebar
│   └── ui/                     # UI components
│       ├── ProgressBar.tsx     # Progress indicators
│       └── Tooltip.tsx         # Tooltip component
├── lib/                        # Utility libraries
│   ├── api.ts                  # API functions
│   ├── constants.ts            # Platform constants
│   ├── mockData.ts             # Mock data for development
│   └── utils.ts                # Helper functions
├── types/                      # TypeScript types
│   └── index.ts                # Type definitions
├── public/                     # Static assets
├── .gitignore                  # Git ignore rules
├── next.config.js              # Next.js configuration
├── package.json                # Dependencies
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── tsconfig.json               # TypeScript configuration
├── README.md                   # Project documentation
└── ARCHITECTURE.md             # Architecture documentation
```

## 🎯 Key Features Implemented

### ✅ Landing Page
- Hero section with value proposition
- Core values showcase
- Three-role platform explanation
- CTA sections

### ✅ Authentication System
- Login page with role selection
- Registration page with role-specific fields
- Clean, professional UI

### ✅ Student Dashboard
- Employability score with circular progress
- Visibility status indicator
- Weekly credits tracking
- Learning velocity metrics
- Consistency and execution scores
- Weekly progress chart
- Recent activity timeline
- Upcoming tasks preview

### ✅ Placement Cell Dashboard
- College-wide analytics
- Student verification queue
- Talent pool performance metrics
- Weekly engagement charts
- Visibility distribution

### ✅ Recruiter Dashboard
- Verified talent pool browsing
- Candidate ranking by employability
- Detailed candidate profiles
- Skill match indicators
- Shortlisting functionality

## 🎨 Design System

### Color Theme
- **Primary Black**: `#0B0B0B` - Main background
- **Accent Red**: `#C1121F` - Primary accent, CTAs
- **Dark Red**: `#8B0000` - Gradients
- **Off White**: `#F5F5F5` - Primary text
- **Status Colors**:
  - High: `#22C55E` (Green)
  - Medium: `#F59E0B` (Yellow)
  - Low: `#EF4444` (Red)

### Typography
- Font: Inter (sans-serif)
- Headings: Bold, 2xl-4xl
- Body: Regular, readable

### Components
- **Buttons**: Primary (filled red), Secondary (outlined)
- **Cards**: Dark background with subtle borders
- **Progress Bars**: Animated, color-coded
- **Tooltips**: Contextual help

## 🔑 Demo Credentials

### Student Account
```
Email: priya.sharma@university.edu
Password: (any password)
Role: Student
```

### Placement Cell Account
```
Email: placement@dtu.ac.in
Password: (any password)
Role: Placement Cell
```

### Recruiter Account
```
Email: hiring@techcorp.com
Password: (any password)
Role: Recruiter
```

## 📊 Core Metrics Explained

### Employability Score (0-100)
Weighted calculation:
- Consistency: 30%
- Learning Velocity: 25%
- Execution Quality: 25%
- Weekly Credits: 20%

### Visibility Score (0-100)
- Based on employability + activity
- Decays gradually without engagement
- High (80+), Medium (50-79), Low (<50)

### Weekly Credits
- Earned through tasks and activities
- Target: 150 credits/week
- Resets every Monday

## 🛠️ Development Tips

### Adding New Pages
```typescript
// Create file: app/your-page/page.tsx
export default function YourPage() {
  return <div>Your content</div>
}
```

### Creating Components
```typescript
// components/your-component.tsx
export function YourComponent() {
  return <div>Component content</div>
}
```

### Using Mock Data
```typescript
import { mockStudent } from '@/lib/mockData'
```

### API Calls (Mock)
```typescript
import { studentAPI } from '@/lib/api'

const tasks = await studentAPI.getTasks('student_id')
```

## 🚢 Production Deployment

### Build for Production
```bash
npm run build
```

### Start Production Server
```bash
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 🔄 Updating Dependencies
```bash
npm update
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

### TypeScript Errors
```bash
npm run build
# Check tsconfig.json for issues
```

## 📝 Next Steps

1. **Connect Backend API**: Replace mock data with real endpoints
2. **Add Database**: Set up PostgreSQL with Prisma/Supabase
3. **Implement Auth**: Add JWT authentication
4. **Add Real-time Updates**: Use WebSockets for live data
5. **Deploy**: Host on Vercel/Netlify

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)

## 📞 Support

For questions or issues:
1. Check ARCHITECTURE.md for system design
2. Review code comments
3. Check console for errors

---

**Remember: This platform is built on the philosophy that employability is earned through consistency, not claimed through credentials.**
