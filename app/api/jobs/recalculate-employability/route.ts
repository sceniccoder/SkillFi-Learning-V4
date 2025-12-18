import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';
import { 
  calculateEmployability,
  calculateLearningVelocity,
  calculateConsistencyScore,
  calculateExecutionQuality
} from '@/lib/api';

/**
 * Scheduled job to recalculate employability scores
 * Should be called via cron job or webhook
 * POST /api/jobs/recalculate-employability
 */
export async function POST(request: NextRequest) {
  try {
    // Verify this is a legitimate scheduled job call
    const authHeader = request.headers.get('authorization');
    const cronSecret = process.env.CRON_SECRET || 'dev-secret-key';
    
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get all students with pool activity
    const studentsResult = await query(`
      SELECT DISTINCT s.id, s.user_id, s.weekly_credits
      FROM students s
      JOIN student_pools sp ON s.id = sp.student_id
    `);

    let updatedCount = 0;

    for (const student of studentsResult.rows) {
      // Get student's pool leaderboard data
      const leaderboardResult = await query(`
        SELECT 
          AVG(average_efficiency)::INTEGER as avg_efficiency,
          SUM(questions_solved) as total_questions
        FROM pool_leaderboard
        WHERE student_id = $1
      `, [student.id]);

      const leaderboardData = leaderboardResult.rows[0];
      
      if (!leaderboardData) continue;

      // Get activity data for this week and last week
      const activityResult = await query(`
        SELECT 
          COUNT(DISTINCT DATE(submitted_at)) FILTER (
            WHERE submitted_at >= NOW() - INTERVAL '7 days'
          ) as days_this_week,
          COUNT(DISTINCT DATE(submitted_at)) FILTER (
            WHERE submitted_at >= NOW() - INTERVAL '14 days' 
            AND submitted_at < NOW() - INTERVAL '7 days'
          ) as days_last_week,
          COUNT(DISTINCT DATE_TRUNC('week', submitted_at)) as total_weeks_active,
          COUNT(*) FILTER (
            WHERE submitted_at >= NOW() - INTERVAL '7 days'
          ) as questions_this_week,
          COUNT(*) FILTER (
            WHERE submitted_at >= NOW() - INTERVAL '14 days' 
            AND submitted_at < NOW() - INTERVAL '7 days'
          ) as questions_last_week,
          AVG(
            CASE 
              WHEN test_cases_passed > 0 
              THEN (test_cases_passed::FLOAT / total_test_cases * 100)
              ELSE 0 
            END
          )::INTEGER as test_pass_rate
        FROM student_question_submissions
        WHERE student_id = $1
      `, [student.id]);

      const activity = activityResult.rows[0];

      // Calculate component scores
      const learningVelocity = calculateLearningVelocity(
        parseInt(activity.questions_this_week) || 0,
        parseInt(activity.questions_last_week) || 0,
        leaderboardData.avg_efficiency || 0
      );

      const consistencyScore = calculateConsistencyScore(
        parseInt(activity.days_this_week) || 0,
        parseInt(activity.days_last_week) || 0,
        parseInt(activity.total_weeks_active) || 1
      );

      const executionQuality = calculateExecutionQuality(
        leaderboardData.avg_efficiency || 0,
        parseInt(activity.test_pass_rate) || 0,
        leaderboardData.avg_efficiency || 0 // Using efficiency as proxy for code quality
      );

      // Calculate final employability score
      const employabilityScore = calculateEmployability(
        consistencyScore,
        learningVelocity,
        executionQuality,
        student.weekly_credits || 0,
        leaderboardData.avg_efficiency || 0
      );

      // Update student record
      await query(`
        UPDATE students
        SET 
          employability_score = $1,
          consistency_score = $2,
          learning_velocity = $3,
          execution_quality = $4,
          updated_at = NOW()
        WHERE id = $5
      `, [
        employabilityScore,
        consistencyScore,
        learningVelocity,
        executionQuality,
        student.id
      ]);

      updatedCount++;
    }

    return NextResponse.json({
      success: true,
      message: `Updated employability scores for ${updatedCount} students`,
      updatedCount,
    });

  } catch (error: any) {
    console.error('Error recalculating employability:', error);
    return NextResponse.json(
      { error: 'Failed to recalculate employability scores', details: error.message },
      { status: 500 }
    );
  }
}

/**
 * Manual trigger endpoint for testing
 * GET /api/jobs/recalculate-employability
 */
export async function GET(request: NextRequest) {
  // In production, remove this or add proper authentication
  return NextResponse.json({
    message: 'Use POST method to trigger recalculation',
    info: 'This job should be called via cron scheduler',
  });
}
