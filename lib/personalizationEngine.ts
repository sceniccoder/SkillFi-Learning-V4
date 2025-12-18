// Personalization Engine - Analyzes assessment responses and creates personalized learning paths

interface AssessmentResponse {
  question_id: number;
  selected_option: string;
  option_weight: number;
  scoring_category: string;
}

interface LearningProfile {
  programming_experience: number;
  problem_solving_level: number;
  theoretical_knowledge: number;
  practical_skills: number;
  learning_style: string;
  pace_preference: string;
  difficulty_preference: string;
  primary_language: string;
  secondary_languages: string[];
  domain_interest: string;
  career_goal: string;
  time_commitment: string;
  urgency_level: string;
  prefers_video: boolean;
  prefers_text: boolean;
  prefers_interactive: boolean;
  prefers_challenges: boolean;
  technical_readiness_score: number;
  learning_velocity_potential: number;
  employability_readiness: number;
}

export class PersonalizationEngine {
  
  // Analyze assessment responses and generate learning profile
  static async generateLearningProfile(responses: AssessmentResponse[]): Promise<LearningProfile> {
    const profile: Partial<LearningProfile> = {
      secondary_languages: [],
      prefers_video: false,
      prefers_text: false,
      prefers_interactive: false,
      prefers_challenges: false
    };

    // Group responses by category
    const categoryScores: { [key: string]: number[] } = {};
    const categoryValues: { [key: string]: string[] } = {};

    responses.forEach(response => {
      const category = response.scoring_category;
      
      if (!categoryScores[category]) {
        categoryScores[category] = [];
        categoryValues[category] = [];
      }
      
      categoryScores[category].push(response.option_weight);
      categoryValues[category].push(response.selected_option);
    });

    // Calculate average scores for experience levels
    profile.programming_experience = this.calculateAverage(categoryScores['programming_experience'] || [0]);
    profile.problem_solving_level = this.calculateAverage(categoryScores['problem_solving_level'] || [0]);
    profile.theoretical_knowledge = this.calculateAverage(categoryScores['theoretical_knowledge'] || [0]);
    profile.practical_skills = this.calculateAverage(categoryScores['practical_skills'] || [0]);

    // Extract preference values
    profile.primary_language = categoryValues['primary_language']?.[0] || 'python';
    profile.domain_interest = categoryValues['domain_interest']?.[0] || 'web-development';
    profile.career_goal = categoryValues['career_goal']?.[0] || 'placement-prep';
    profile.urgency_level = categoryValues['urgency_level']?.[0] || '3-months';

    // Determine learning style
    profile.learning_style = this.determineLearningStyle(categoryValues['learning_style'] || []);
    profile.pace_preference = this.determinePacePreference(categoryValues['time_commitment'] || []);
    profile.difficulty_preference = categoryValues['difficulty_preference']?.[0] || 'adaptive';
    profile.time_commitment = categoryValues['time_commitment']?.[0] || 'moderate';

    // Set learning preferences
    const learningStyleValues = categoryValues['learning_style'] || [];
    profile.prefers_video = learningStyleValues.includes('video-tutorials');
    profile.prefers_text = learningStyleValues.includes('reading-docs');
    profile.prefers_interactive = learningStyleValues.includes('hands-on') || learningStyleValues.includes('practice-first');
    profile.prefers_challenges = categoryValues['prefers_challenges']?.some(v => 
      ['algorithm-puzzles', 'optimization', 'debugging'].includes(v)
    ) || false;

    // Calculate composite scores
    profile.technical_readiness_score = this.calculateTechnicalReadiness(profile as LearningProfile);
    profile.learning_velocity_potential = this.calculateLearningVelocity(categoryScores);
    profile.employability_readiness = this.calculateEmployabilityReadiness(profile as LearningProfile);

    return profile as LearningProfile;
  }

  // Calculate average of scores
  private static calculateAverage(scores: number[]): number {
    if (scores.length === 0) return 0;
    const sum = scores.reduce((acc, score) => acc + score, 0);
    return Math.round(sum / scores.length);
  }

  // Determine learning style from responses
  private static determineLearningStyle(styles: string[]): string {
    if (styles.includes('hands-on') || styles.includes('practice-first')) return 'kinesthetic';
    if (styles.includes('video-tutorials')) return 'visual';
    if (styles.includes('reading-docs')) return 'reading-writing';
    if (styles.includes('peer-learning')) return 'auditory';
    return 'balanced';
  }

  // Determine pace preference
  private static determinePacePreference(commitments: string[]): string {
    if (commitments.includes('intensive')) return 'fast-paced';
    if (commitments.includes('regular')) return 'moderate';
    return 'self-paced';
  }

  // Calculate technical readiness score (0-100)
  private static calculateTechnicalReadiness(profile: LearningProfile): number {
    const weights = {
      programming_experience: 0.35,
      theoretical_knowledge: 0.25,
      practical_skills: 0.30,
      problem_solving_level: 0.10
    };

    const score = 
      (profile.programming_experience || 0) * weights.programming_experience +
      (profile.theoretical_knowledge || 0) * weights.theoretical_knowledge +
      (profile.practical_skills || 0) * weights.practical_skills +
      (profile.problem_solving_level || 0) * weights.problem_solving_level;

    return Math.round(score);
  }

  // Calculate learning velocity potential
  private static calculateLearningVelocity(categoryScores: { [key: string]: number[] }): number {
    const motivationScore = this.calculateAverage(categoryScores['learning_velocity_potential'] || [70]);
    const problemSolvingScore = this.calculateAverage(categoryScores['problem_solving_level'] || [50]);
    const timeCommitment = this.calculateAverage(categoryScores['time_commitment'] || [50]);

    return Math.round((motivationScore * 0.4 + problemSolvingScore * 0.3 + timeCommitment * 0.3));
  }

  // Calculate employability readiness
  private static calculateEmployabilityReadiness(profile: LearningProfile): number {
    const baseScore = (
      (profile.programming_experience || 0) * 0.30 +
      (profile.practical_skills || 0) * 0.35 +
      (profile.theoretical_knowledge || 0) * 0.20 +
      (profile.problem_solving_level || 0) * 0.15
    );

    // Boost based on urgency and career goal
    let multiplier = 1.0;
    if (profile.urgency_level === 'immediate') multiplier = 1.2;
    else if (profile.urgency_level === '3-months') multiplier = 1.1;

    return Math.min(100, Math.round(baseScore * multiplier));
  }

  // Generate personalized recommendations based on profile
  static generateRecommendations(profile: LearningProfile): {
    languages: { name: string; priority: number; reason: string }[];
    pathways: { name: string; priority: number; reason: string }[];
    challenges: { type: string; priority: number; reason: string }[];
    learningTips: string[];
  } {
    const recommendations = {
      languages: this.recommendLanguages(profile),
      pathways: this.recommendPathways(profile),
      challenges: this.recommendChallenges(profile),
      learningTips: this.generateLearningTips(profile)
    };

    return recommendations;
  }

  // Recommend programming languages
  private static recommendLanguages(profile: LearningProfile): { name: string; priority: number; reason: string }[] {
    const recommendations: { name: string; priority: number; reason: string }[] = [];

    // Primary language
    const languageMap: { [key: string]: string } = {
      'python': 'Python',
      'java': 'Java',
      'javascript': 'JavaScript',
      'cpp': 'C++',
      'other': profile.primary_language
    };

    const primaryLang = languageMap[profile.primary_language] || 'Python';
    recommendations.push({
      name: primaryLang,
      priority: 100,
      reason: 'Based on your current expertise'
    });

    // Domain-specific recommendations
    if (profile.domain_interest === 'web-development') {
      if (primaryLang !== 'JavaScript') {
        recommendations.push({
          name: 'JavaScript',
          priority: 85,
          reason: 'Essential for web development'
        });
      }
      recommendations.push({
        name: 'TypeScript',
        priority: 70,
        reason: 'Industry standard for modern web apps'
      });
    } else if (profile.domain_interest === 'data-science') {
      if (primaryLang !== 'Python') {
        recommendations.push({
          name: 'Python',
          priority: 90,
          reason: 'Best language for data science'
        });
      }
      recommendations.push({
        name: 'R',
        priority: 60,
        reason: 'Useful for statistical analysis'
      });
    } else if (profile.domain_interest === 'ai-ml') {
      if (primaryLang !== 'Python') {
        recommendations.push({
          name: 'Python',
          priority: 95,
          reason: 'Dominant language in AI/ML'
        });
      }
    } else if (profile.domain_interest === 'algorithms') {
      if (!['C++', 'Java'].includes(primaryLang)) {
        recommendations.push({
          name: 'C++',
          priority: 80,
          reason: 'Optimal for competitive programming'
        });
      }
    }

    return recommendations.slice(0, 4);
  }

  // Recommend learning pathways
  private static recommendPathways(profile: LearningProfile): { name: string; priority: number; reason: string }[] {
    const pathways: { name: string; priority: number; reason: string }[] = [];

    // Based on technical readiness
    if (profile.technical_readiness_score < 40) {
      pathways.push({
        name: 'Programming Fundamentals',
        priority: 100,
        reason: 'Build strong foundation first'
      });
      pathways.push({
        name: 'Basic Data Structures',
        priority: 80,
        reason: 'Essential for problem solving'
      });
    } else if (profile.technical_readiness_score < 70) {
      pathways.push({
        name: 'Intermediate Algorithms',
        priority: 90,
        reason: 'Ready for advanced concepts'
      });
      pathways.push({
        name: 'System Design Basics',
        priority: 70,
        reason: 'Prepare for real-world applications'
      });
    } else {
      pathways.push({
        name: 'Advanced Problem Solving',
        priority: 95,
        reason: 'Challenge your expertise'
      });
      pathways.push({
        name: 'Interview Preparation',
        priority: 90,
        reason: 'You are placement-ready'
      });
    }

    // Domain-specific pathways
    const domainPathways: { [key: string]: { name: string; priority: number; reason: string } } = {
      'web-development': {
        name: 'Full Stack Development',
        priority: 85,
        reason: 'Matches your domain interest'
      },
      'data-science': {
        name: 'Data Science & Analytics',
        priority: 85,
        reason: 'Aligned with your career goal'
      },
      'ai-ml': {
        name: 'Machine Learning Engineering',
        priority: 85,
        reason: 'High-demand field matching your interest'
      },
      'mobile-apps': {
        name: 'Mobile App Development',
        priority: 85,
        reason: 'Based on your domain preference'
      }
    };

    if (domainPathways[profile.domain_interest]) {
      pathways.push(domainPathways[profile.domain_interest]);
    }

    return pathways.slice(0, 4);
  }

  // Recommend challenge types
  private static recommendChallenges(profile: LearningProfile): { type: string; priority: number; reason: string }[] {
    const challenges: { type: string; priority: number; reason: string }[] = [];

    if (profile.prefers_challenges) {
      challenges.push({
        type: 'Algorithm Challenges',
        priority: 95,
        reason: 'You enjoy problem-solving puzzles'
      });
    }

    if (profile.practical_skills > 60) {
      challenges.push({
        type: 'Project Building Challenges',
        priority: 85,
        reason: 'Build on your practical experience'
      });
    }

    if (profile.difficulty_preference === 'challenging' || profile.difficulty_preference === 'adaptive') {
      challenges.push({
        type: 'Adaptive Difficulty Challenges',
        priority: 90,
        reason: 'Matches your preference for challenging content'
      });
    }

    if (profile.time_commitment === 'intensive' || profile.time_commitment === 'regular') {
      challenges.push({
        type: 'Daily Coding Streaks',
        priority: 80,
        reason: 'Keep your momentum with regular practice'
      });
    }

    return challenges.slice(0, 4);
  }

  // Generate personalized learning tips
  private static generateLearningTips(profile: LearningProfile): string[] {
    const tips: string[] = [];

    if (profile.learning_style === 'kinesthetic' || profile.prefers_interactive) {
      tips.push('Focus on hands-on coding - build small projects to reinforce learning');
    }

    if (profile.learning_style === 'visual' || profile.prefers_video) {
      tips.push('Use video tutorials and visual diagrams to understand complex concepts');
    }

    if (profile.pace_preference === 'fast-paced') {
      tips.push('Challenge yourself with time-bound exercises to maintain your pace');
    }

    if (profile.problem_solving_level < 50) {
      tips.push('Break down problems into smaller steps before diving into code');
    }

    if (profile.theoretical_knowledge < profile.practical_skills) {
      tips.push('Balance your practical skills with stronger theoretical foundation');
    }

    if (profile.urgency_level === 'immediate' || profile.urgency_level === '3-months') {
      tips.push('Maintain consistent daily practice - consistency beats intensity');
    }

    if (profile.difficulty_preference === 'adaptive') {
      tips.push('Your difficulty will automatically adjust based on performance');
    }

    return tips.slice(0, 5);
  }

  // Get difficulty level for user
  static getDifficultyLevel(profile: LearningProfile, subject: string): string {
    const readiness = profile.technical_readiness_score;

    if (readiness < 30) return 'beginner';
    if (readiness < 60) return 'intermediate';
    if (readiness < 85) return 'advanced';
    return 'expert';
  }

  // Get recommended study plan
  static getStudyPlan(profile: LearningProfile): {
    daily_hours: number;
    topics_per_week: number;
    practice_to_theory_ratio: string;
  } {
    const timeCommitmentMap: { [key: string]: number } = {
      'intensive': 4,
      'regular': 2.5,
      'moderate': 1.5,
      'flexible': 1,
      'casual': 0.5
    };

    const daily_hours = timeCommitmentMap[profile.time_commitment] || 2;
    const topics_per_week = profile.pace_preference === 'fast-paced' ? 5 : profile.pace_preference === 'moderate' ? 3 : 2;
    
    const practice_to_theory_ratio = profile.prefers_interactive ? '70:30' : 
                                     profile.prefers_text ? '40:60' : '60:40';

    return {
      daily_hours,
      topics_per_week,
      practice_to_theory_ratio
    };
  }
}
