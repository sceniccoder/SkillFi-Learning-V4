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
    
    // Get pending verification requests
    const requestsResult = await query(
      `SELECT 
        vr.*,
        u.name as student_name,
        u.email as student_email,
        s.employability_score,
        s.visibility_score
       FROM verification_requests vr
       JOIN students s ON vr.student_id = s.id
       JOIN users u ON s.user_id = u.id
       WHERE vr.college_id = $1 AND vr.status = 'pending'
       ORDER BY vr.requested_at ASC`,
      [collegeId]
    );
    
    return NextResponse.json({
      success: true,
      requests: requestsResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
