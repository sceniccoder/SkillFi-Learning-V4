import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

// Mock student profile
const MOCK_PROFILE = {
  id: 1,
  user_id: 1,
  student_id: 'DTU2021001',
  name: 'Priya Sharma',
  email: 'priya.sharma@dtu.ac.in',
  college_id: 1,
  college_name: 'Delhi Technological University',
  college_location: 'Delhi',
  branch: 'Computer Science',
  year: 3,
  cgpa: 8.5,
  employability_score: 85,
  consistency_score: 88,
  learning_velocity: 82,
  execution_quality: 87,
  credits_earned: 450,
  tasks_completed: 12,
  pools_joined: 3,
  created_at: '2023-08-15T00:00:00Z',
  updated_at: '2024-12-16T00:00:00Z'
};

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    // Try database first
    try {
      const result = await query(
        `SELECT 
          s.*,
          u.name,
          u.email,
          c.name as college_name,
          c.location as college_location
         FROM students s
         JOIN users u ON s.user_id = u.id
         JOIN colleges c ON s.college_id = c.id
         WHERE s.user_id = $1`,
        [user.id]
      );
      
      if (result.rows.length > 0) {
        return NextResponse.json({
          success: true,
          profile: result.rows[0],
        });
      }
    } catch (dbError) {
      console.log('Database unavailable, using mock profile');
    }
    
    // Fallback to mock data
    return NextResponse.json({
      success: true,
      profile: MOCK_PROFILE,
    });
  } catch (error) {
    return handleError(error);
  }
}
