# Efficiency-Based Credit System - Implementation Guide

## 🎯 Overview

This system implements progressive question unlocking with efficiency-based credit rewards in talent pools. Credits are awarded based on code efficiency (time/space complexity), and employability scores are directly influenced by peer learning performance.

## 📊 System Architecture

### Key Features
1. **Progressive Unlocking**: Start with basic questions, unlock next level at 75% credit completion
2. **Efficiency-Based Credits**: Credits awarded = (Efficiency % × Max Credits)
3. **Talent Pool Questions**: All students in a pool get the same questions
4. **AI Code Analysis**: Automatic efficiency checking with suggestions
5. **Peer Leaderboard**: Efficiency rankings within pools
6. **Employability Integration**: Pool performance directly impacts employability score

## 🗄️ Database Schema

### New Tables Created (schema_updates.sql)

1. **question_levels** - Define difficulty progression
2. **pool_questions** - Shared questions for each pool
3. **student_question_submissions** - Track submissions with efficiency
4. **student_level_progress** - Track unlocked levels per student
5. **pool_leaderboard** - Efficiency rankings
6. **efficiency_analysis_cache** - Cache AI analysis results

### Automatic Triggers
- ✅ Auto-update weekly_credits when question submitted
- ✅ Auto-update pool leaderboard with efficiency scores
- ✅ Auto-unlock next level when 75% credits achieved
- ✅ Auto-calculate employability score components

## 🔧 API Endpoints

### 1. Get Pool Questions
```
GET /api/pool/questions/:poolId
```
Returns:
- Questions for unlocked levels only
- Student's current progress
- Level requirements

### 2. Submit Question Solution
```
POST /api/pool/submit-question
Body: { questionId, code, language }
```
Process:
1. Analyze code efficiency (AI-powered)
2. Calculate credits earned (efficiency% × max credits)
3. Update student progress
4. Check and unlock next level if eligible
5. Update leaderboard

Response includes:
- Efficiency score (0-100)
- Time/space complexity
- Credits earned
- AI suggestions
- Level unlock notification

### 3. Get Pool Leaderboard
```
GET /api/pool/leaderboard/:poolId
```
Returns ranked students by:
- Average efficiency
- Total credits
- Questions solved
- Employability metrics

### 4. Recalculate Employability (Scheduled Job)
```
POST /api/jobs/recalculate-employability
```
Should run daily via cron to update all student scores

## 📝 How It Works

### Progressive Unlocking Logic

**Example**: Data Science Pool

**Level 1 (Basic)**: 5 questions × 5 credits = 25 total
- Unlock requirement: Start unlocked
- Next unlock: Need 20 credits (75% of 25)

**Level 2 (Intermediate)**: 5 questions × 10 credits = 50 total
- Unlock requirement: 20 credits from Level 1
- Next unlock: Need 38 credits (75% of 50)

**Level 3 (Advanced)**: 5 questions × 15 credits = 75 total
- Unlock requirement: 38 credits from Level 2

### Credit Calculation

```
Example Question: Max 10 credits

Student Solution Efficiency: 85%
Credits Earned: 10 × 0.85 = 8.5 → 8 credits

Efficiency Score Based On:
- Time Complexity (40%): O(n) vs O(n²)
- Execution Time (30%): 45ms vs 100ms target
- Memory Usage (20%): 5MB vs 10MB target
- Test Pass Rate (10%): All tests must pass
```

### Efficiency Analysis Components

1. **Complexity Analysis** (40%)
   - Detects time/space complexity patterns
   - Compares with optimal solution
   - Uses AI for advanced pattern recognition

2. **Performance Metrics** (50%)
   - Execution time measurement
   - Memory usage tracking
   - Compared against benchmarks

3. **Correctness** (10%)
   - All test cases must pass
   - Partial credit if <100% pass rate

## 🎓 Employability Score Integration

### New Formula (lib/api.ts)

```typescript
Employability = 
  Consistency (25%) +
  Learning Velocity (20%) +
  Execution Quality (20%) +
  Weekly Credits (15%) +
  Code Efficiency (20%)  // NEW!
```

### Component Calculations

**Learning Velocity**:
- Questions solved this week vs last week
- Weighted by average efficiency

**Consistency Score**:
- Active days per week
- Long-term activity streak

**Execution Quality**:
- Average code efficiency
- Test case pass rate
- Code quality metrics

## 🚀 Setup Instructions

### 1. Database Setup
```sql
-- Run the schema update
psql -d skillfi -f database/schema_updates.sql
```

### 2. Seed Sample Pool Questions
```sql
-- Example: Create Data Science pool questions
INSERT INTO question_levels (pool_id, level_number, level_name, total_credits_available, credits_required_to_unlock)
VALUES 
  ('pool_id_here', 1, 'Basic', 25, 0),
  ('pool_id_here', 2, 'Intermediate', 50, 20),
  ('pool_id_here', 3, 'Advanced', 75, 38);

INSERT INTO pool_questions (pool_id, level_id, title, description, difficulty, max_credits, test_cases, optimal_solution, position)
VALUES
  ('pool_id', 'level1_id', 'Two Sum', 'Find two numbers that add up to target', 'easy', 5, 
   '[{"input": [2,7,11,15], "expectedOutput": [0,1]}]'::jsonb,
   '{"timeComplexity": "O(n)", "spaceComplexity": "O(n)", "expectedExecutionTime": 10, "expectedMemoryMb": 2}'::jsonb,
   1);
```

### 3. Environment Variables
```env
# Add to .env
CRON_SECRET=your-secret-key-for-scheduled-jobs
```

### 4. Setup Cron Job (for employability recalculation)
```bash
# Run daily at 2 AM
0 2 * * * curl -X POST https://yourapp.com/api/jobs/recalculate-employability \
  -H "Authorization: Bearer your-secret-key"
```

## 💻 Frontend Components

### 1. Pool Questions Page
- Location: `app/student/pools/questions/[poolId]/page.tsx`
- Features:
  - Shows unlocked questions only
  - Progress bar to next level
  - Monaco code editor with syntax highlighting
  - Real-time efficiency feedback
  - AI suggestions for improvement

### 2. Pool Leaderboard
- Location: `app/student/pools/leaderboard/[poolId]/page.tsx`
- Features:
  - Efficiency-based rankings
  - Filter: All / Top 10 / Top 50
  - Shows credits, questions solved, employability

## 🧪 Testing the System

### Test Flow:

1. **Student joins pool**
   - Only Level 1 questions visible
   - Lock icon on higher levels

2. **Solve Question 1** (Max 5 credits)
   - Submit inefficient solution (60% efficiency)
   - Get 3 credits (60% of 5)
   - See AI suggestions

3. **Solve Questions 2-5**
   - Need total 20 credits to unlock Level 2
   - Each question: 3-5 credits based on efficiency

4. **Level 2 Unlocks**
   - Notification: "🎉 New level unlocked!"
   - Can now access intermediate questions
   - Higher credit values (10 each)

5. **Check Leaderboard**
   - See ranking by avg efficiency
   - Compare with peers
   - Track employability impact

## 📈 Monitoring & Analytics

### Key Metrics to Track:

1. **Per Pool**:
   - Average efficiency score
   - Questions completion rate
   - Level progression distribution

2. **Per Student**:
   - Total credits earned
   - Average efficiency
   - Current level
   - Employability score trend

3. **System Health**:
   - Code analysis cache hit rate
   - Average analysis time
   - Error rates

## 🔒 Security Considerations

1. **Code Execution**:
   - Run in sandboxed environment
   - Resource limits (CPU, memory, time)
   - Prevent malicious code

2. **Rate Limiting**:
   - Max 10 submissions per hour
   - Prevent brute force attempts

3. **Caching**:
   - Cache code analysis (7 days)
   - Reduce AI API costs

## 🚧 Future Enhancements

1. **Live Code Analysis**: Real-time feedback as student types
2. **Peer Code Review**: Students review each other's solutions
3. **Multiple Languages**: Support for more programming languages
4. **Contest Mode**: Timed challenges with leaderboards
5. **AI Hints**: Progressive hints without penalty
6. **Code Plagiarism Detection**: Compare submissions
7. **Video Explanations**: AI-generated solution walkthroughs

## 📚 Dependencies

### NPM Packages Required:
```json
{
  "@monaco-editor/react": "^4.6.0",  // Code editor
  "recharts": "^2.10.3",              // Charts
  "framer-motion": "^10.16.16"        // Animations
}
```

### Install:
```bash
npm install @monaco-editor/react recharts framer-motion
```

## 🐛 Troubleshooting

### Issue: Questions not unlocking
**Solution**: Check `student_level_progress.current_level_credits` vs `question_levels.credits_required_to_unlock`

### Issue: Credits not awarded
**Solution**: Check database triggers are enabled:
```sql
SELECT * FROM pg_trigger WHERE tgname = 'trigger_update_credits_employability';
```

### Issue: Efficiency score always 0
**Solution**: Verify test cases JSON format and optimal solution data

## 📞 Support

For issues or questions:
- Check database logs: `SELECT * FROM efficiency_analysis_cache`
- Review API responses in browser DevTools
- Check backend logs for error details

---

**Built with efficiency in mind. Code smart, earn more! 🚀**
