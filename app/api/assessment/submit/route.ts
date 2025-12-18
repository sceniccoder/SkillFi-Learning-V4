import { NextRequest, NextResponse } from 'next/server';
import { PersonalizationEngine } from '@/lib/personalizationEngine';

export async function POST(request: NextRequest) {
  try {
    const userId = request.headers.get('x-user-id');

    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { responses } = await request.json();

    if (!responses || !Array.isArray(responses)) {
      return NextResponse.json({ error: 'Invalid responses format' }, { status: 400 });
    }

    // Mock responses with categories for the engine
    const responsesWithCategories = responses.map((r: any, idx: number) => {
      const categories = ['experience', 'style', 'preference', 'goal'];
      return {
        ...r,
        scoring_category: categories[idx % 4]
      };
    });

    // Generate learning profile using the personalization engine
    const profile = await PersonalizationEngine.generateLearningProfile(responsesWithCategories);
    
    // Generate recommendations
    const recommendations = PersonalizationEngine.generateRecommendations(profile);
    
    // Get study plan
    const studyPlan = PersonalizationEngine.getStudyPlan(profile);

    console.log('Database unavailable, returning mock personalization results');
    
    return NextResponse.json({
      success: true,
      profile,
      recommendations,
      studyPlan,
      message: 'Assessment completed successfully (using mock mode)'
    });

  } catch (error: any) {
    console.error('Failed to process assessment:', error);
    return NextResponse.json(
      { error: 'Failed to process assessment: ' + error.message },
      { status: 500 }
    );
  }
}
