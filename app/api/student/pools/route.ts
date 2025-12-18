import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

/**
 * GET /api/student/pools
 * Get talent pools that the student is a member of
 */
export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    // Get student ID
    const studentResult = await query(
      'SELECT id, college_id FROM students WHERE user_id = $1',
      [user.id]
    );
    
    if (studentResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Student not found' },
        { status: 404 }
      );
    }
    
    const studentId = studentResult.rows[0].id;
    const collegeId = studentResult.rows[0].college_id;
    
    // Get pools the student is a member of
    const memberPoolsResult = await query(
      `SELECT 
        tp.*,
        c.name as college_name,
        COUNT(DISTINCT sp2.student_id) as member_count,
        sp.joined_at,
        AVG(s.employability_score)::INTEGER as avg_employability
       FROM student_pools sp
       JOIN talent_pools tp ON sp.pool_id = tp.id
       JOIN colleges c ON tp.college_id = c.id
       LEFT JOIN student_pools sp2 ON tp.id = sp2.pool_id
       LEFT JOIN students s ON sp2.student_id = s.id AND s.verified = true
       WHERE sp.student_id = $1
       GROUP BY tp.id, c.id, sp.joined_at
       ORDER BY sp.joined_at DESC`,
      [studentId]
    );
    
    // Get available pools from the same college that student hasn't joined
    const availablePoolsResult = await query(
      `SELECT 
        tp.*,
        c.name as college_name,
        COUNT(DISTINCT sp.student_id) as member_count,
        AVG(s.employability_score)::INTEGER as avg_employability
       FROM talent_pools tp
       JOIN colleges c ON tp.college_id = c.id
       LEFT JOIN student_pools sp ON tp.id = sp.pool_id
       LEFT JOIN students s ON sp.student_id = s.id AND s.verified = true
       WHERE tp.college_id = $1
         AND tp.verified = true
         AND tp.id NOT IN (
           SELECT pool_id FROM student_pools WHERE student_id = $2
         )
       GROUP BY tp.id, c.id
       ORDER BY tp.created_at DESC`,
      [collegeId, studentId]
    );
    
    return NextResponse.json({
      success: true,
      memberPools: memberPoolsResult.rows,
      availablePools: availablePoolsResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}

/**
 * POST /api/student/pools
 * Join a talent pool
 */
export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { poolId } = body;
    
    if (!poolId) {
      return NextResponse.json(
        { error: 'Pool ID is required' },
        { status: 400 }
      );
    }
    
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
    
    // Check if pool exists
    const poolResult = await query(
      'SELECT * FROM talent_pools WHERE id = $1 AND verified = true',
      [poolId]
    );
    
    if (poolResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Talent pool not found or not verified' },
        { status: 404 }
      );
    }
    
    // Check if already a member
    const membershipResult = await query(
      'SELECT id FROM student_pools WHERE student_id = $1 AND pool_id = $2',
      [studentId, poolId]
    );
    
    if (membershipResult.rows.length > 0) {
      return NextResponse.json(
        { error: 'Already a member of this pool' },
        { status: 400 }
      );
    }
    
    // Join the pool
    await query(
      'INSERT INTO student_pools (student_id, pool_id) VALUES ($1, $2)',
      [studentId, poolId]
    );
    
    return NextResponse.json({
      success: true,
      message: 'Successfully joined the talent pool',
    }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}

/**
 * DELETE /api/student/pools
 * Leave a talent pool
 */
export async function DELETE(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const { searchParams } = new URL(request.url);
    const poolId = searchParams.get('poolId');
    
    if (!poolId) {
      return NextResponse.json(
        { error: 'Pool ID is required' },
        { status: 400 }
      );
    }
    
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
    
    // Leave the pool
    const deleteResult = await query(
      'DELETE FROM student_pools WHERE student_id = $1 AND pool_id = $2 RETURNING *',
      [studentId, poolId]
    );
    
    if (deleteResult.rows.length === 0) {
      return NextResponse.json(
        { error: 'Not a member of this pool' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({
      success: true,
      message: 'Successfully left the talent pool',
    });
  } catch (error) {
    return handleError(error);
  }
}
