import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

const mockQuestions = [
  {
    id: 1,
    question_number: 1,
    question_text: 'What is your current programming experience level?',
    category: 'experience',
    options: ['Complete beginner', 'Some basics', 'Intermediate', 'Advanced']
  },
  {
    id: 2,
    question_number: 2,
    question_text: 'How do you prefer to learn new concepts?',
    category: 'style',
    options: ['Reading documentation', 'Watching videos', 'Hands-on coding', 'Guided tutorials']
  },
  {
    id: 3,
    question_number: 3,
    question_text: 'What type of projects interest you most?',
    category: 'preference',
    options: ['Web applications', 'Mobile apps', 'Data science', 'Game development']
  },
  {
    id: 4,
    question_number: 4,
    question_text: 'What is your primary career goal?',
    category: 'goal',
    options: ['Get hired quickly', 'Build strong foundation', 'Start freelancing', 'Create startups']
  },
  {
    id: 5,
    question_number: 5,
    question_text: 'How much time can you dedicate to learning daily?',
    category: 'experience',
    options: ['Less than 1 hour', '1-2 hours', '3-4 hours', 'More than 4 hours']
  },
  {
    id: 6,
    question_number: 6,
    question_text: 'Do you prefer structured or flexible learning paths?',
    category: 'style',
    options: ['Very structured', 'Mostly structured', 'Mostly flexible', 'Completely flexible']
  },
  {
    id: 7,
    question_number: 7,
    question_text: 'What programming languages have you tried?',
    category: 'experience',
    options: ['None', 'Python/JavaScript', 'Java/C++', 'Multiple languages']
  },
  {
    id: 8,
    question_number: 8,
    question_text: 'How do you handle coding challenges?',
    category: 'style',
    options: ['Look for solutions', 'Try and experiment', 'Plan then code', 'Ask for help']
  },
  {
    id: 9,
    question_number: 9,
    question_text: 'What motivates you to code?',
    category: 'goal',
    options: ['Problem solving', 'Building products', 'Career growth', 'Creative expression']
  },
  {
    id: 10,
    question_number: 10,
    question_text: 'Which area excites you most?',
    category: 'preference',
    options: ['Frontend design', 'Backend logic', 'DevOps automation', 'AI/ML']
  },
  {
    id: 11,
    question_number: 11,
    question_text: 'How do you track your learning progress?',
    category: 'style',
    options: ['Not at all', 'Mental notes', 'Written journal', 'Digital tools']
  },
  {
    id: 12,
    question_number: 12,
    question_text: 'What is your ideal learning environment?',
    category: 'preference',
    options: ['Solo study', 'Pair programming', 'Group sessions', 'Mix of both']
  },
  {
    id: 13,
    question_number: 13,
    question_text: 'How comfortable are you with debugging?',
    category: 'experience',
    options: ['Very uncomfortable', 'Somewhat comfortable', 'Comfortable', 'Very comfortable']
  },
  {
    id: 14,
    question_number: 14,
    question_text: 'When do you want to start applying for jobs?',
    category: 'goal',
    options: ['Immediately', 'In 3-6 months', 'In 6-12 months', 'After 1 year']
  },
  {
    id: 15,
    question_number: 15,
    question_text: 'What is your preferred feedback style?',
    category: 'style',
    options: ['Immediate corrections', 'Guided hints', 'Self-discovery', 'Detailed explanations']
  }
];

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Check if user already completed assessment
    const checkResult = await query(
      'SELECT assessment_completed FROM student_learning_profiles WHERE user_id = $1',
      [userId]
    );

    const alreadyCompleted = checkResult.rows.length > 0 && checkResult.rows[0].assessment_completed;

    // Get all assessment questions
    const result = await query(
      'SELECT * FROM assessment_questions ORDER BY question_number ASC'
    );

    return NextResponse.json({ 
      questions: result.rows,
      alreadyCompleted 
    });
  } catch (error: any) {
    console.log('Database unavailable, using mock assessment questions');
    return NextResponse.json({ 
      questions: mockQuestions,
      alreadyCompleted: false 
    });
  }
}
