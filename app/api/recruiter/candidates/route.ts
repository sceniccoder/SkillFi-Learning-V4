import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['recruiter']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { searchParams } = new URL(request.url);
    const poolId = searchParams.get('poolId');
    
    let candidatesQuery = `
      SELECT 
        s.*,
        u.name,
        u.email,
        c.name as college_name,
        c.location as college_location,
        COALESCE(
          json_agg(
            DISTINCT jsonb_build_object('id', tp.id, 'name', tp.name)
          ) FILTER (WHERE tp.id IS NOT NULL),
          '[]'
        ) as pools
      FROM students s
      JOIN users u ON s.user_id = u.id
      JOIN colleges c ON s.college_id = c.id
      LEFT JOIN student_pools sp ON s.id = sp.student_id
      LEFT JOIN talent_pools tp ON sp.pool_id = tp.id
      WHERE s.verified = true
    `;
    
    const params: any[] = [];
    
    if (poolId) {
      params.push(poolId);
      candidatesQuery += ` AND EXISTS (
        SELECT 1 FROM student_pools sp2 
        WHERE sp2.student_id = s.id AND sp2.pool_id = $1
      )`;
    }
    
    candidatesQuery += `
      GROUP BY s.id, u.id, c.id
      ORDER BY s.employability_score DESC
      LIMIT 100
    `;
    
    const candidatesResult = await query(candidatesQuery, params);
    
    return NextResponse.json({
      success: true,
      candidates: candidatesResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
