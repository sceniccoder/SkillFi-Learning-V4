import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query, transaction } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { taskId, submissionData } = body;
    
    if (!taskId) {
      return NextResponse.json(
        { error: 'Task ID is required' },
        { status: 400 }
      );
    }
    
    const result = await transaction(async (client) => {
      // Get student ID
      const studentResult = await client.query(
        'SELECT id FROM students WHERE user_id = $1',
        [user.id]
      );
      
      if (studentResult.rows.length === 0) {
        throw new Error('Student not found');
      }
      
      const studentId = studentResult.rows[0].id;
      
      // Get task details
      const taskResult = await client.query(
        'SELECT * FROM tasks WHERE id = $1',
        [taskId]
      );
      
      if (taskResult.rows.length === 0) {
        throw new Error('Task not found');
      }
      
      const task = taskResult.rows[0];
      
      // Check if already submitted
      const existingSubmission = await client.query(
        'SELECT id FROM task_submissions WHERE task_id = $1 AND student_id = $2',
        [taskId, studentId]
      );
      
      if (existingSubmission.rows.length > 0) {
        throw new Error('Task already submitted');
      }
      
      // Create submission
      const submissionResult = await client.query(
        `INSERT INTO task_submissions (task_id, student_id, submission_data, status)
         VALUES ($1, $2, $3, 'pending')
         RETURNING *`,
        [taskId, studentId, JSON.stringify(submissionData)]
      );
      
      // Create skill event
      await client.query(
        `INSERT INTO skill_events (student_id, event_type, title, description, credits_earned, impact)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          studentId,
          task.task_type,
          `Submitted: ${task.title}`,
          task.description,
          task.credits,
          task.difficulty === 'advanced' ? 'high' : task.difficulty === 'intermediate' ? 'medium' : 'low'
        ]
      );
      
      return submissionResult.rows[0];
    });
    
    return NextResponse.json({
      success: true,
      submission: result,
    });
  } catch (error) {
    return handleError(error);
  }
}
