# SkillFi Platform - Visual Guide

## 🎨 Platform Screenshots & Features

### 🏠 Landing Page
**Route**: `/`

**Features**:
- Hero section with tagline: "Where Employability Is Earned, Not Claimed"
- Value propositions (3 cards):
  - Employability Compounds
  - College-Verified Trust
  - Ethical Retention
- Three-role explanation
- Call-to-action buttons
- Footer with branding

**Colors**: Deep black background (#0B0B0B), crimson red accents (#C1121F)

---

### 🔐 Authentication Pages

#### Login Page
**Route**: `/auth/login`

**Features**:
- Email & password inputs
- Role selection (Student/College/Recruiter)
- "Forgot Password" link
- "Create Account" link
- Clean, minimal design

#### Registration Page
**Route**: `/auth/register`

**Features**:
- Full name, email, password fields
- Role selector buttons
- Conditional fields:
  - Student/College → College name
  - Recruiter → Company name
- Terms agreement message
- "Sign In" link

---

### 👨‍🎓 Student Dashboard
**Route**: `/student`

**Layout**: Sidebar + Main Content

#### Top Metrics (4 Cards)
1. **Employability Score**
   - Circular progress indicator
   - Score out of 100
   - Week-over-week change
   - Tooltip explanation

2. **Recruiter Visibility**
   - Numeric score
   - Status badge (High/Medium/Low)
   - Color-coded progress bar
   - Green (80+), Yellow (50-79), Red (<50)

3. **Weekly Credits**
   - Current credits earned
   - Progress to target (200)
   - Linear progress bar
   - Target reminder

4. **Learning Velocity**
   - Percentage score
   - Growth indicator
   - Monthly comparison
   - Green progress bar

#### Secondary Metrics (3 Cards)
- **Consistency Score**: Week-over-week engagement
- **Execution Quality**: Task completion average
- **Active Pools**: List of joined pools

#### Charts & Visualizations
1. **Weekly Progress Trend**
   - Area chart showing credit earnings
   - Line overlay for learning velocity
   - 4-week view
   - Interactive tooltips

2. **Recent Activity Timeline**
   - Last 4 activities
   - Icon-coded by type
   - Credits earned displayed
   - Impact level (High/Medium/Low)

#### Upcoming Tasks
- 2 task cards preview
- Difficulty badge
- Credits value
- Due date indicator

#### Trust Message
- Red-bordered info box
- Explanation of employability calculation
- Career-impact messaging

---

### 🏛️ Placement Cell Dashboard
**Route**: `/placement`

**Layout**: Sidebar + Main Content

#### Top Metrics (4 Cards)
1. **Verified Students**: Count + weekly growth
2. **Active Students**: Count + activity rate
3. **Talent Pools**: Count + create button
4. **Recruiter Engagement**: Count + engagement rate

#### College Analytics (Large Card)
- **Left**: Circular progress for average employability
- **Right**: Pie chart for visibility distribution
  - High (Green)
  - Medium (Yellow)
  - Low (Red)

#### Weekly Student Engagement
- Bar chart showing daily active students
- 7-day view
- Hover tooltips

#### Talent Pool Performance
- **Table View**:
  - Pool name
  - Student count
  - Average employability (with progress bar)
  - Recruiter views
  - Status badge

#### Student Verification Queue
- **Filter Tabs**: All / Pending / Verified
- **Card List**:
  - Student avatar (initial)
  - Name & email
  - Request date
  - Approve/Reject buttons (if pending)

#### Trust Notice
- Shield icon
- "Your Role as Trust Anchor" message
- Explains verification importance

---

### 💼 Recruiter Dashboard
**Route**: `/recruiter`

**Layout**: Sidebar + Main Content

#### Top Metrics (4 Cards)
1. **Active Roles**: Count across pools
2. **Shortlisted**: Candidate count + weekly growth
3. **Available Pools**: College-verified count
4. **Total Candidates**: Aggregate across pools

#### Verified Talent Pools
- **Grid of Pool Cards** (3 columns):
  - Pool name
  - College name (with building icon)
  - Student count
  - Average employability score
  - Progress bar (color-coded)
  - "View Candidates" button
  - Verification checkmark

#### Top Candidates
- **Sort Options**: Employability / Velocity / Consistency
- **Candidate Cards**:
  - Avatar with ranking badge (top 3)
  - Name & college
  - Last active date
  - **5 Metric Boxes**:
    - Employability (red)
    - Skill Match (green)
    - Consistency
    - Velocity
    - Execution
  - **Progress Bars**:
    - Overall employability
    - Consistency score
  - Action buttons: "View Profile" | "Shortlist"

#### Trust Notice
- Checkmark icon
- "Why Trust SkillFi Signals" message
- Explains verification system

---

## 🎨 Design System Components

### Colors
```css
Primary Black:   #0B0B0B
Accent Red:      #C1121F
Dark Red:        #8B0000
Off White:       #F5F5F5
Light Gray:      #D1D1D1
Medium Gray:     #808080
Dark Gray:       #1A1A1A
Status High:     #22C55E (Green)
Status Medium:   #F59E0B (Yellow)
Status Low:      #EF4444 (Red)
```

### Typography
- **Font**: Inter (sans-serif)
- **Dashboard Headers**: 4xl, bold
- **Section Titles**: 2xl, semibold
- **Body**: Base, regular
- **Metrics**: 3xl-4xl, bold

### Components

#### Buttons
```css
Primary:   Red background, white text, hover glow
Secondary: Transparent, red border, red text
```

#### Cards
```css
Background:    Dark gray (#1A1A1A)
Border:        Medium gray, 20% opacity
Hover:         Red border accent
Padding:       24px
Border Radius: 12px
```

#### Progress Bars
- **Linear**: Rounded, animated fill
- **Circular**: SVG-based, animated stroke
- **Colors**: Match status (red/yellow/green)

#### Status Badges
```css
High:   Green background (20% opacity), green text
Medium: Yellow background (20% opacity), yellow text
Low:    Red background (20% opacity), red text
```

#### Sidebar
```css
Width:       256px
Background:  Dark gray
Border:      Right border, subtle
Active Link: Red background
Hover:       Slight gray overlay
```

### Animations
- **Fade In**: Stagger children (0.1s delay)
- **Progress Fill**: 1s ease-out
- **Hover Scale**: 1.02x on cards
- **Chart Load**: 1s smooth transition

---

## 📱 Responsive Behavior

### Desktop (1024px+)
- Full sidebar visible
- Multi-column grids (3-4 columns)
- Side-by-side layouts

### Tablet (768px - 1023px)
- Collapsible sidebar
- 2-column grids
- Stacked sections

### Mobile (< 768px)
- Hamburger menu
- Single column
- Full-width cards

---

## 🎯 User Flows

### Student Flow
1. Land on homepage
2. Click "Get Started"
3. Register as Student
4. Enter college name
5. Redirected to `/student`
6. See employability dashboard
7. Browse tasks
8. View activity timeline

### Placement Cell Flow
1. Register as College
2. Enter institution name
3. Redirected to `/placement`
4. Review verification requests
5. Approve students
6. Monitor analytics
7. Manage talent pools

### Recruiter Flow
1. Register as Recruiter
2. Enter company name
3. Redirected to `/recruiter`
4. Browse talent pools
5. Filter candidates
6. View employability signals
7. Shortlist candidates

---

## 🌟 Key Visual Elements

### Icons Used (Lucide React)
- **TrendingUp**: Employability, growth
- **Eye**: Visibility
- **Zap**: Credits, energy
- **Target**: Goals, tasks
- **Shield**: Verification, trust
- **Award**: Achievements
- **Users**: Pools, candidates
- **Briefcase**: Recruiters, jobs
- **Calendar**: Timeline, events
- **BarChart**: Analytics

### Chart Types
- **Circular Progress**: Employability score
- **Area Chart**: Weekly credit trends
- **Line Chart**: Learning velocity
- **Bar Chart**: Daily engagement
- **Pie Chart**: Visibility distribution

### Visual Hierarchy
1. **Most Important**: Large metrics, bold numbers
2. **Secondary**: Progress bars, charts
3. **Tertiary**: Explanatory text, tooltips
4. **Supporting**: Icons, badges

---

## 💡 Design Philosophy Reflected

### Minimal & Premium
- Lots of negative space
- Clean layouts
- No unnecessary elements
- Professional polish

### Trust-Oriented
- Verification indicators everywhere
- Transparent metrics
- Explanatory tooltips
- College branding visible

### Career-Focused
- Serious color scheme
- Professional terminology
- Impact-focused messaging
- No playful elements

### Ethical by Design
- No streak counters
- No daily notifications
- Gradual decay messaging
- Long-term focus

---

**Visual Summary**: Apple-level minimalism meets career infrastructure. Every pixel serves the purpose of building trust and demonstrating real employability.
