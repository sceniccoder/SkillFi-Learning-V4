import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['recruiter']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    // Get all verified talent pools with college info and student count
    const poolsResult = await query(
      `SELECT 
        tp.*,
        c.name as college_name,
        c.location as college_location,
        COUNT(sp.student_id) as student_count,
        AVG(s.employability_score) as avg_employability
       FROM talent_pools tp
       JOIN colleges c ON tp.college_id = c.id
       LEFT JOIN student_pools sp ON tp.id = sp.pool_id
       LEFT JOIN students s ON sp.student_id = s.id AND s.verified = true
       WHERE tp.verified = true
       GROUP BY tp.id, c.id
       ORDER BY tp.created_at DESC`
    );
    
    return NextResponse.json({
      success: true,
      pools: poolsResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
