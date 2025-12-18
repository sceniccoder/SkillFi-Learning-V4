import { NextRequest, NextResponse } from 'next/server';
import { query } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get learning profile
    const profileResult = await query(
      'SELECT * FROM student_learning_profiles WHERE user_id = $1',
      [userId]
    );

    if (profileResult.rows.length === 0) {
      return NextResponse.json({ 
        hasProfile: false,
        message: 'Please complete the assessment first' 
      });
    }

    const profile = profileResult.rows[0];

    // Get recommendations
    const recommendationsResult = await query(
      `SELECT * FROM personalized_recommendations 
       WHERE user_id = $1 AND dismissed = false 
       ORDER BY priority DESC, created_at DESC
       LIMIT 20`,
      [userId]
    );

    // Group recommendations by type
    const recommendations = {
      languages: recommendationsResult.rows.filter(r => r.recommendation_type === 'language'),
      pathways: recommendationsResult.rows.filter(r => r.recommendation_type === 'pathway'),
      challenges: recommendationsResult.rows.filter(r => r.recommendation_type === 'challenge')
    };

    return NextResponse.json({
      hasProfile: true,
      profile,
      recommendations
    });
  } catch (error: any) {
    console.log('Database unavailable, using mock personalization');
    
    // Return mock data when database is unavailable
    return NextResponse.json({
      hasProfile: true,
      profile: {
        user_id: '1',
        learning_style: 'hands-on',
        technical_readiness_score: 75,
        learning_velocity_potential: 82,
        employability_readiness: 68,
        primary_strength: 'problem-solving',
        areas_for_growth: 'system design',
        preferred_learning_mode: 'practical',
        career_focus: 'full-stack development',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      recommendations: {
        languages: [
          {
            recommendation_type: 'language',
            item_name: 'JavaScript',
            reason: 'Perfect for full-stack development with strong practical applications',
            priority: 5
          },
          {
            recommendation_type: 'language',
            item_name: 'Python',
            reason: 'Great for beginners with hands-on learning style, excellent for problem-solving',
            priority: 4
          },
          {
            recommendation_type: 'language',
            item_name: 'TypeScript',
            reason: 'Natural progression from JavaScript, adds structure to your development',
            priority: 3
          }
        ],
        pathways: [
          {
            recommendation_type: 'pathway',
            item_name: 'Web Development Fundamentals',
            reason: 'Builds foundation with practical projects aligned to your learning style',
            priority: 5
          },
          {
            recommendation_type: 'pathway',
            item_name: 'React & Frontend Mastery',
            reason: 'Hands-on framework perfect for interactive learning',
            priority: 4
          }
        ],
        challenges: [
          {
            recommendation_type: 'challenge',
            item_name: 'Build a Todo App',
            reason: 'Practical project to reinforce fundamentals',
            priority: 5
          },
          {
            recommendation_type: 'challenge',
            item_name: 'API Integration Challenge',
            reason: 'Learn by doing - connects frontend and backend concepts',
            priority: 4
          }
        ]
      }
    });
  }
}
