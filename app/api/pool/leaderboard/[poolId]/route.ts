import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

/**
 * GET /api/pool/leaderboard/:poolId
 * Get efficiency-based leaderboard for a talent pool
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { poolId: string } }
) {
  try {
    const authResult = await withAuth(request, ['student', 'placement_cell', 'recruiter']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { poolId } = params;
    
    // Get pool information
    const poolResult = await query(
      `SELECT tp.*, c.name as college_name
       FROM talent_pools tp
       JOIN colleges c ON tp.college_id = c.id
       WHERE tp.id = $1`,
      [poolId]
    );
    
    if (poolResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Talent pool not found' },
        { status: 404 }
      );
    }
    
    // Get leaderboard with rankings
    const leaderboardResult = await query(
      `WITH ranked_students AS (
        SELECT 
          pl.*,
          u.name as student_name,
          s.employability_score,
          s.consistency_score,
          s.learning_velocity,
          ROW_NUMBER() OVER (ORDER BY pl.average_efficiency DESC, pl.total_credits DESC) as rank
        FROM pool_leaderboard pl
        JOIN students s ON pl.student_id = s.id
        JOIN users u ON s.user_id = u.id
        WHERE pl.pool_id = $1
      )
      UPDATE pool_leaderboard
      SET current_rank = ranked_students.rank
      FROM ranked_students
      WHERE pool_leaderboard.id = ranked_students.id
      RETURNING 
        ranked_students.*`,
      [poolId]
    );
    
    // Get final leaderboard
    const finalLeaderboard = await query(
      `SELECT 
        pl.current_rank,
        pl.total_credits,
        pl.average_efficiency,
        pl.questions_solved,
        pl.last_updated,
        u.name as student_name,
        s.employability_score,
        s.consistency_score,
        s.learning_velocity,
        s.id as student_id
       FROM pool_leaderboard pl
       JOIN students s ON pl.student_id = s.id
       JOIN users u ON s.user_id = u.id
       WHERE pl.pool_id = $1
       ORDER BY pl.current_rank ASC
       LIMIT 100`,
      [poolId]
    );
    
    // Get pool statistics
    const statsResult = await query(
      `SELECT 
        COUNT(DISTINCT pl.student_id) as total_students,
        AVG(pl.average_efficiency)::INTEGER as avg_efficiency,
        SUM(pl.questions_solved) as total_questions_solved,
        AVG(s.employability_score)::INTEGER as avg_employability
       FROM pool_leaderboard pl
       JOIN students s ON pl.student_id = s.id
       WHERE pl.pool_id = $1`,
      [poolId]
    );
    
    return NextResponse.json({
      success: true,
      pool: poolResult.rows[0],
      leaderboard: finalLeaderboard.rows,
      stats: statsResult.rows[0],
    });
  } catch (error) {
    return handleError(error);
  }
}
