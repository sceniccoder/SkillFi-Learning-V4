import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

/**
 * GET /api/pool/questions/:poolId
 * Get questions for a talent pool based on student's current level
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { poolId: string } }
) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const { poolId } = params;
    
    // Get student ID
    const studentResult = await query(
      'SELECT id FROM students WHERE user_id = $1',
      [user.id]
    );
    
    if (studentResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    const studentId = studentResult.rows[0].id;
    
    // Get or create student level progress
    let progressResult = await query(
      'SELECT * FROM student_level_progress WHERE student_id = $1 AND pool_id = $2',
      [studentId, poolId]
    );
    
    if (progressResult.rows.length === 0) {
      // Initialize progress for this student in this pool
      await query(
        `INSERT INTO student_level_progress (student_id, pool_id, current_level, unlocked_levels)
         VALUES ($1, $2, 1, ARRAY[1])`,
        [studentId, poolId]
      );
      
      progressResult = await query(
        'SELECT * FROM student_level_progress WHERE student_id = $1 AND pool_id = $2',
        [studentId, poolId]
      );
    }
    
    const progress = progressResult.rows[0];
    
    // Get questions for unlocked levels
    const questionsResult = await query(
      `SELECT 
        pq.*,
        ql.level_name,
        ql.level_number,
        sqs.efficiency_score as student_efficiency,
        sqs.credits_earned as student_credits,
        sqs.submitted_at
       FROM pool_questions pq
       JOIN question_levels ql ON pq.level_id = ql.id
       LEFT JOIN student_question_submissions sqs 
         ON pq.id = sqs.question_id AND sqs.student_id = $1
       WHERE pq.pool_id = $2 
         AND ql.level_number = ANY($3)
         AND pq.is_active = true
       ORDER BY ql.level_number ASC, pq.position ASC`,
      [studentId, poolId, progress.unlocked_levels]
    );
    
    // Get level information
    const levelsResult = await query(
      `SELECT * FROM question_levels 
       WHERE pool_id = $1 
       ORDER BY level_number ASC`,
      [poolId]
    );
    
    return NextResponse.json({
      success: true,
      progress: {
        currentLevel: progress.current_level,
        currentLevelCredits: progress.current_level_credits,
        totalCredits: progress.total_credits_earned,
        unlockedLevels: progress.unlocked_levels,
      },
      levels: levelsResult.rows,
      questions: questionsResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
