import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['placement_cell']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    // Get placement cell college
    const placementResult = await query(
      'SELECT college_id FROM placement_cells WHERE user_id = $1',
      [user.id]
    );
    
    if (placementResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Placement cell not found' },
        { status: 404 }
      );
    }
    
    const collegeId = placementResult.rows[0].college_id;
    
    // Get analytics data
    const [studentsCount, verifiedCount, activeCount, poolsCount, avgEmployability, visibilityDistribution] = await Promise.all([
      // Total students
      query('SELECT COUNT(*) as count FROM students WHERE college_id = $1', [collegeId]),
      
      // Verified students
      query('SELECT COUNT(*) as count FROM students WHERE college_id = $1 AND verified = true', [collegeId]),
      
      // Active students (active in last 7 days)
      query(
        `SELECT COUNT(*) as count FROM students s
         JOIN users u ON s.user_id = u.id
         WHERE s.college_id = $1 AND u.last_active > CURRENT_TIMESTAMP - INTERVAL '7 days'`,
        [collegeId]
      ),
      
      // Talent pools
      query('SELECT COUNT(*) as count FROM talent_pools WHERE college_id = $1', [collegeId]),
      
      // Average employability
      query('SELECT AVG(employability_score) as avg FROM students WHERE college_id = $1 AND verified = true', [collegeId]),
      
      // Visibility distribution
      query(
        `SELECT 
          SUM(CASE WHEN visibility_score >= 80 THEN 1 ELSE 0 END) as high,
          SUM(CASE WHEN visibility_score >= 50 AND visibility_score < 80 THEN 1 ELSE 0 END) as medium,
          SUM(CASE WHEN visibility_score < 50 THEN 1 ELSE 0 END) as low
         FROM students
         WHERE college_id = $1 AND verified = true`,
        [collegeId]
      ),
    ]);
    
    return NextResponse.json({
      success: true,
      analytics: {
        totalStudents: parseInt(studentsCount.rows[0].count),
        verifiedStudents: parseInt(verifiedCount.rows[0].count),
        activeStudents: parseInt(activeCount.rows[0].count),
        talentPools: parseInt(poolsCount.rows[0].count),
        avgEmployability: Math.round(parseFloat(avgEmployability.rows[0].avg) || 0),
        visibilityDistribution: {
          high: parseInt(visibilityDistribution.rows[0].high) || 0,
          medium: parseInt(visibilityDistribution.rows[0].medium) || 0,
          low: parseInt(visibilityDistribution.rows[0].low) || 0,
        },
      },
    });
  } catch (error) {
    return handleError(error);
  }
}
