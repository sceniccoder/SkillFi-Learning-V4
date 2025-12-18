import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query, transaction } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['placement_cell']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { requestId, approved } = body;
    
    if (!requestId || approved === undefined) {
      return NextResponse.json(
        { error: 'Request ID and approved status are required' },
        { status: 400 }
      );
    }
    
    const result = await transaction(async (client) => {
      // Update verification request
      const vrResult = await client.query(
        `UPDATE verification_requests
         SET status = $1, reviewed_at = CURRENT_TIMESTAMP, reviewed_by = $2
         WHERE id = $3
         RETURNING student_id`,
        [approved ? 'approved' : 'rejected', user.id, requestId]
      );
      
      if (vrResult.rows.length === 0) {
        throw new Error('Verification request not found');
      }
      
      const studentId = vrResult.rows[0].student_id;
      
      // If approved, update student verification status
      if (approved) {
        await client.query(
          'UPDATE students SET verified = true WHERE id = $1',
          [studentId]
        );
      }
      
      return vrResult.rows[0];
    });
    
    return NextResponse.json({
      success: true,
      message: approved ? 'Student verified successfully' : 'Verification rejected',
    });
  } catch (error) {
    return handleError(error);
  }
}
