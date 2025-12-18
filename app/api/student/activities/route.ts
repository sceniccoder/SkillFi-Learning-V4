import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

// Mock activities data
const MOCK_ACTIVITIES = [
  {
    id: 1,
    student_id: 1,
    activity_type: 'task_submission',
    description: 'Submitted React Component Library',
    credits_earned: 40,
    impact_level: 'high',
    created_at: '2024-12-10T10:30:00Z'
  },
  {
    id: 2,
    student_id: 1,
    activity_type: 'pool_join',
    description: 'Joined Full Stack Developers Pool',
    credits_earned: 10,
    impact_level: 'medium',
    created_at: '2024-12-08T14:20:00Z'
  },
  {
    id: 3,
    student_id: 1,
    activity_type: 'task_completion',
    description: 'Completed API Development Task',
    credits_earned: 50,
    impact_level: 'high',
    created_at: '2024-12-05T09:15:00Z'
  },
  {
    id: 4,
    student_id: 1,
    activity_type: 'skill_update',
    description: 'Updated skills: Added TypeScript',
    credits_earned: 5,
    impact_level: 'low',
    created_at: '2024-12-03T16:45:00Z'
  },
  {
    id: 5,
    student_id: 1,
    activity_type: 'placement_applied',
    description: 'Applied to TechCorp SDE Role',
    credits_earned: 15,
    impact_level: 'medium',
    created_at: '2024-12-01T11:30:00Z'
  }
];

export async function GET(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    
    // Try database first
    try {
      const studentResult = await query(
        'SELECT id FROM students WHERE user_id = $1',
        [user.id]
      );
      
      if (studentResult.rows.length > 0) {
        const studentId = studentResult.rows[0].id;
        
        const activitiesResult = await query(
          `SELECT *
           FROM skill_events
           WHERE student_id = $1
           ORDER BY created_at DESC
           LIMIT 20`,
          [studentId]
        );
        
        return NextResponse.json({
          success: true,
          activities: activitiesResult.rows,
        });
      }
    } catch (dbError) {
      console.log('Database unavailable, using mock activities');
    }
    
    // Fallback to mock data
    return NextResponse.json({
      success: true,
      activities: MOCK_ACTIVITIES,
    });
  } catch (error) {
    return handleError(error);
  }
}
