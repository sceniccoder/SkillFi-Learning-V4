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
    
    // Get talent pools with student count
    const poolsResult = await query(
      `SELECT 
        tp.*,
        COUNT(sp.student_id) as student_count
       FROM talent_pools tp
       LEFT JOIN student_pools sp ON tp.id = sp.pool_id
       WHERE tp.college_id = $1
       GROUP BY tp.id
       ORDER BY tp.created_at DESC`,
      [collegeId]
    );
    
    return NextResponse.json({
      success: true,
      pools: poolsResult.rows,
    });
  } catch (error) {
    return handleError(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['placement_cell']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { name, description } = body;
    
    if (!name) {
      return NextResponse.json(
        { error: 'Pool name is required' },
        { status: 400 }
      );
    }
    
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
    
    // Create talent pool
    const poolResult = await query(
      `INSERT INTO talent_pools (college_id, name, description, verified)
       VALUES ($1, $2, $3, true)
       RETURNING *`,
      [collegeId, name, description || '']
    );
    
    return NextResponse.json({
      success: true,
      pool: poolResult.rows[0],
    }, { status: 201 });
  } catch (error) {
    return handleError(error);
  }
}
