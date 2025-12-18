import { NextRequest, NextResponse } from 'next/server';
import { withAuth, handleError } from '@/lib/middleware';
import { query, transaction } from '@/lib/db';
import { 
  analyzeCodeEfficiency, 
  calculateCodeHash,
  getAICodeReview 
} from '@/lib/efficiencyChecker';

/**
 * POST /api/pool/submit-question
 * Submit code solution with efficiency-based credit calculation
 */
export async function POST(request: NextRequest) {
  try {
    const authResult = await withAuth(request, ['student']);
    
    if (authResult instanceof NextResponse) {
      return authResult;
    }
    
    const { user } = authResult;
    const body = await request.json();
    const { questionId, code, language } = body;
    
    if (!questionId || !code || !language) {
      return NextResponse.json(
        { error: 'Question ID, code, and language are required' },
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
      
      // Get question details
      const questionResult = await client.query(
        `SELECT pq.*, ql.pool_id 
         FROM pool_questions pq
         JOIN question_levels ql ON pq.level_id = ql.id
         WHERE pq.id = $1`,
        [questionId]
      );
      
      if (questionResult.rows.length === 0) {
        throw new Error('Question not found');
      }
      
      const question = questionResult.rows[0];
      
      // Check if already submitted
      const existingSubmission = await client.query(
        'SELECT id FROM student_question_submissions WHERE question_id = $1 AND student_id = $2',
        [questionId, studentId]
      );
      
      if (existingSubmission.rows.length > 0) {
        throw new Error('Question already submitted. Each question can only be submitted once.');
      }
      
      // Check cache first
      const codeHash = calculateCodeHash(code, language);
      const cachedAnalysis = await client.query(
        'SELECT * FROM efficiency_analysis_cache WHERE code_hash = $1 AND expires_at > NOW()',
        [codeHash]
      );
      
      let efficiencyAnalysis;
      
      if (cachedAnalysis.rows.length > 0) {
        // Use cached analysis
        const cached = cachedAnalysis.rows[0];
        efficiencyAnalysis = {
          efficiencyScore: cached.efficiency_score,
          timeComplexity: cached.time_complexity,
          spaceComplexity: cached.space_complexity,
          creditsEarned: Math.floor((cached.efficiency_score / 100) * question.max_credits),
          suggestions: cached.suggestions,
          testCasesPassed: question.test_cases?.length || 0,
          totalTestCases: question.test_cases?.length || 0,
          executionTimeMs: 0,
          memoryUsedMb: 0,
        };
      } else {
        // Analyze code efficiency
        efficiencyAnalysis = await analyzeCodeEfficiency(
          code,
          language,
          question.test_cases || [],
          question.optimal_solution || {
            timeComplexity: 'O(n)',
            spaceComplexity: 'O(1)',
            expectedExecutionTime: 50,
            expectedMemoryMb: 5,
          },
          question.max_credits
        );
        
        // Cache the analysis
        await client.query(
          `INSERT INTO efficiency_analysis_cache 
           (code_hash, language, question_id, efficiency_score, time_complexity, space_complexity, suggestions)
           VALUES ($1, $2, $3, $4, $5, $6, $7)`,
          [
            codeHash,
            language,
            questionId,
            efficiencyAnalysis.efficiencyScore,
            efficiencyAnalysis.timeComplexity,
            efficiencyAnalysis.spaceComplexity,
            JSON.stringify(efficiencyAnalysis.suggestions),
          ]
        );
      }
      
      // Get AI code review
      const aiReview = await getAICodeReview(code, language, efficiencyAnalysis);
      
      // Create submission with efficiency-based credits
      const submissionResult = await client.query(
        `INSERT INTO student_question_submissions 
         (student_id, question_id, code, language, efficiency_score, 
          time_complexity, space_complexity, test_cases_passed, total_test_cases,
          credits_earned, execution_time_ms, memory_used_mb, ai_feedback)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
         RETURNING *`,
        [
          studentId,
          questionId,
          code,
          language,
          efficiencyAnalysis.efficiencyScore,
          efficiencyAnalysis.timeComplexity,
          efficiencyAnalysis.spaceComplexity,
          efficiencyAnalysis.testCasesPassed,
          efficiencyAnalysis.totalTestCases,
          efficiencyAnalysis.creditsEarned,
          efficiencyAnalysis.executionTimeMs,
          efficiencyAnalysis.memoryUsedMb,
          JSON.stringify(aiReview),
        ]
      );
      
      // Note: Triggers will automatically:
      // 1. Update student's weekly_credits
      // 2. Update student_level_progress
      // 3. Update pool_leaderboard
      // 4. Check and unlock next level if requirements met
      
      // Get updated progress
      const updatedProgress = await client.query(
        'SELECT * FROM student_level_progress WHERE student_id = $1 AND pool_id = $2',
        [studentId, question.pool_id]
      );
      
      // Check if level was unlocked
      const levelUnlocked = updatedProgress.rows[0]?.unlocked_levels.length > 
        (updatedProgress.rows[0]?.current_level || 1);
      
      return {
        submission: submissionResult.rows[0],
        efficiency: efficiencyAnalysis,
        aiReview,
        progress: updatedProgress.rows[0],
        levelUnlocked,
      };
    });
    
    return NextResponse.json({
      success: true,
      ...result,
      message: result.levelUnlocked 
        ? '🎉 New level unlocked! Keep up the great work!'
        : 'Solution submitted successfully!',
    });
  } catch (error) {
    return handleError(error);
  }
}
