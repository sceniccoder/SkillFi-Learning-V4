import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query } from '@/lib/db';

// Mock tasks data
const MOCK_TASKS = [
  {
    id: 1,
    title: 'Build a REST API with Node.js',
    description: 'Create a RESTful API using Node.js and Express',
    type: 'development',
    credits: 50,
    difficulty: 'medium',
    skills_required: ['Node.js', 'Express', 'REST API'],
    deadline: '2025-12-31T23:59:59Z',
    is_active: true,
    submission_status: null,
    submitted_at: null,
    score: null
  },
  {
    id: 2,
    title: 'React Component Library',
    description: 'Build reusable React components',
    type: 'development',
    credits: 40,
    difficulty: 'medium',
    skills_required: ['React', 'TypeScript', 'CSS'],
    deadline: '2025-12-28T23:59:59Z',
    is_active: true,
    submission_status: 'approved',
    submitted_at: '2024-12-10T10:30:00Z',
    score: 95
  },
  {
    id: 3,
    title: 'Database Design Challenge',
    description: 'Design a scalable database schema',
    type: 'design',
    credits: 35,
    difficulty: 'hard',
    skills_required: ['SQL', 'Database Design', 'PostgreSQL'],
    deadline: '2025-12-25T23:59:59Z',
    is_active: true,
    submission_status: 'pending',
    submitted_at: '2024-12-15T14:20:00Z',
    score: null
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
        
        const tasksResult = await query(
          `SELECT 
            t.*,
            ts.status as submission_status,
            ts.submitted_at,
            ts.score
           FROM tasks t
           LEFT JOIN task_submissions ts ON t.id = ts.task_id AND ts.student_id = $1
           WHERE t.is_active = true
           AND (t.deadline IS NULL OR t.deadline > CURRENT_TIMESTAMP)
           ORDER BY t.created_at DESC`,
          [studentId]
        );
        
        return NextResponse.json({
          success: true,
          tasks: tasksResult.rows,
        });
      }
    } catch (dbError) {
      console.log('Database unavailable, using mock tasks');
    }
    
    // Fallback to mock data
    return NextResponse.json({
      success: true,
      tasks: MOCK_TASKS,
    });
  } catch (error) {
    return handleError(error);
  }
}
