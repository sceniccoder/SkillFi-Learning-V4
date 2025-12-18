import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['recruiter']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { studentId, notes } = body;
    
    if (!studentId) {
      return NextResponse.json(
        { error: 'Student ID is required' },
        { status: 400 }
      );
    }
    
    // Get recruiter ID
    const recruiterResult = await query(
      'SELECT id FROM recruiters WHERE user_id = $1',
      [user.id]
    );
    
    if (recruiterResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Recruiter not found' },
        { status: 404 }
      );
    }
    
    const recruiterId = recruiterResult.rows[0].id;
    
    // Add to shortlist (or update if exists)
    const shortlistResult = await query(
      `INSERT INTO shortlisted_candidates (recruiter_id, student_id, notes, status)
       VALUES ($1, $2, $3, 'shortlisted')
       ON CONFLICT (recruiter_id, student_id) 
       DO UPDATE SET notes = $3, updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [recruiterId, studentId, notes || '']
    );
    
    return NextResponse.json({
      success: true,
      shortlist: shortlistResult.rows[0],
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['recruiter']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    // Get recruiter ID
    const recruiterResult = await query(
      'SELECT id FROM recruiters WHERE user_id = $1',
      [user.id]
    );
    
    if (recruiterResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Recruiter not found' },
        { status: 404 }
      );
    }
    
    const recruiterId = recruiterResult.rows[0].id;
    
    // Get shortlisted candidates
    const shortlistResult = await query(
      `SELECT 
        sc.*,
        s.*,
        u.name,
        u.email,
        c.name as college_name
       FROM shortlisted_candidates sc
       JOIN students s ON sc.student_id = s.id
       JOIN users u ON s.user_id = u.id
       JOIN colleges c ON s.college_id = c.id
       WHERE sc.recruiter_id = $1
       ORDER BY sc.created_at DESC`,
      [recruiterId]
    );
    
    return NextResponse.json({
      success: true,
      shortlisted: shortlistResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}
