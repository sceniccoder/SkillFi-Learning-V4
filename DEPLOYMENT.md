# SkillFi Platform Deployment Checklist

## Pre-Deployment

### Code Quality
- [ ] All TypeScript errors resolved
- [ ] ESLint warnings addressed
- [ ] No console errors in browser
- [ ] All components render correctly
- [ ] Responsive design tested

### Testing
- [ ] Test all three dashboards
- [ ] Verify authentication flow
- [ ] Check navigation between pages
- [ ] Test form submissions
- [ ] Validate chart rendering

### Performance
- [ ] Run `npm run build` successfully
- [ ] Check bundle size
- [ ] Optimize images (if any)
- [ ] Test loading speeds

## Environment Setup

### Development
```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NODE_ENV=development
```

### Production
```env
NEXT_PUBLIC_API_URL=https://api.skillfi.com
DATABASE_URL=postgresql://...
JWT_SECRET=your-secret-key-here
NEXT_PUBLIC_APP_URL=https://skillfi.com
NODE_ENV=production
```

## Deployment Options

### Option 1: Vercel (Recommended for MVP)

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Login to Vercel**
```bash
vercel login
```

3. **Deploy**
```bash
vercel
```

4. **Set Environment Variables**
- Go to Vercel Dashboard
- Select your project
- Settings → Environment Variables
- Add production variables

### Option 2: Netlify

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. **Deploy**: Connect GitHub repo

### Option 3: Railway

1. **Install Railway CLI**
```bash
npm i -g @railway/cli
```

2. **Login**
```bash
railway login
```

3. **Deploy**
```bash
railway up
```

### Option 4: Self-Hosted (VPS)

```bash
# On your server
git clone <repository>
cd SkillFi-Learning-Platform
npm install
npm run build
npm start

# Use PM2 for process management
npm i -g pm2
pm2 start npm --name "skillfi" -- start
pm2 save
pm2 startup
```

## Database Setup

### PostgreSQL (Recommended)

1. **Using Supabase** (Easiest)
   - Sign up at supabase.com
   - Create new project
   - Get connection string
   - Add to environment variables

2. **Using Neon**
   - Sign up at neon.tech
   - Create database
   - Get connection string

3. **Using PlanetScale**
   - Sign up at planetscale.com
   - Create database
   - Configure connection

### Schema Migration
```sql
-- Run schema.sql (create this based on types)
-- Or use Prisma for migrations
```

## Backend API Setup

### Option 1: Next.js API Routes
```typescript
// app/api/auth/login/route.ts
export async function POST(request: Request) {
  // Authentication logic
}
```

### Option 2: Separate Backend
- Deploy Express/Fastify server
- Set NEXT_PUBLIC_API_URL
- Handle CORS

## DNS & Domain

1. **Purchase Domain**
   - GoDaddy, Namecheap, or Cloudflare

2. **Configure DNS**
```
A Record: @ → [Server IP]
CNAME: www → skillfi.com
```

3. **SSL Certificate**
   - Auto via Vercel/Netlify
   - Or use Let's Encrypt

## Post-Deployment

### Monitoring
- [ ] Set up error tracking (Sentry)
- [ ] Configure analytics (Plausible/PostHog)
- [ ] Set up uptime monitoring
- [ ] Enable logging

### SEO
- [ ] Add meta tags
- [ ] Create sitemap.xml
- [ ] Set up robots.txt
- [ ] Submit to Google Search Console

### Performance
- [ ] Enable caching
- [ ] Configure CDN
- [ ] Optimize images
- [ ] Minify assets

### Security
- [ ] Enable HTTPS
- [ ] Set security headers
- [ ] Configure CORS
- [ ] Rate limiting

## Backup Plan

- [ ] Database backups automated
- [ ] Code repository backed up
- [ ] Environment variables saved
- [ ] Deployment documentation

## Launch Checklist

### Pre-Launch
- [ ] Test with real users (beta)
- [ ] Fix critical bugs
- [ ] Prepare support documentation
- [ ] Train support team

### Launch Day
- [ ] Deploy to production
- [ ] Monitor error rates
- [ ] Watch server performance
- [ ] Be ready to rollback

### Post-Launch
- [ ] Gather user feedback
- [ ] Monitor metrics
- [ ] Plan first update
- [ ] Celebrate! 🎉

## Rollback Plan

```bash
# Vercel
vercel rollback

# Manual
git revert <commit>
git push
redeploy
```

## Support Resources

- Next.js Docs: https://nextjs.org/docs
- Vercel Support: https://vercel.com/support
- Supabase Docs: https://supabase.com/docs

---

**Remember**: Start small, iterate fast, scale gradually.

Good luck with your launch! 🚀
