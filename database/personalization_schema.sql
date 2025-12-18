-- Personalization & Assessment Schema

-- Student learning profiles based on assessment
CREATE TABLE IF NOT EXISTS student_learning_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    -- Experience Levels (0-100)
    programming_experience INTEGER DEFAULT 0,
    problem_solving_level INTEGER DEFAULT 0,
    theoretical_knowledge INTEGER DEFAULT 0,
    practical_skills INTEGER DEFAULT 0,
    
    -- Learning Style Preferences
    learning_style VARCHAR(50), -- visual, auditory, kinesthetic, reading-writing
    pace_preference VARCHAR(50), -- fast-paced, moderate, self-paced
    difficulty_preference VARCHAR(50), -- beginner, intermediate, advanced, mixed
    
    -- Programming Preferences
    primary_language VARCHAR(50), -- python, java, javascript, cpp, etc.
    secondary_languages TEXT[], -- array of languages
    domain_interest VARCHAR(50), -- web, mobile, data-science, ai-ml, systems, etc.
    
    -- Career Goals
    career_goal VARCHAR(100), -- software-engineer, data-scientist, full-stack, etc.
    time_commitment VARCHAR(50), -- part-time, full-time, flexible
    urgency_level VARCHAR(50), -- immediate, 3-months, 6-months, 1-year
    
    -- Learning Behavior
    prefers_video BOOLEAN DEFAULT false,
    prefers_text BOOLEAN DEFAULT false,
    prefers_interactive BOOLEAN DEFAULT false,
    prefers_challenges BOOLEAN DEFAULT false,
    
    -- Calculated Scores
    technical_readiness_score INTEGER DEFAULT 0, -- 0-100
    learning_velocity_potential INTEGER DEFAULT 0, -- 0-100
    employability_readiness INTEGER DEFAULT 0, -- 0-100
    
    assessment_completed BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id)
);

-- Assessment questions bank
CREATE TABLE IF NOT EXISTS assessment_questions (
    id SERIAL PRIMARY KEY,
    question_number INTEGER NOT NULL,
    question_text TEXT NOT NULL,
    question_type VARCHAR(50), -- experience, style, preference, goal
    
    options JSONB NOT NULL, -- Array of {value, label, weight}
    
    scoring_category VARCHAR(50), -- what this question measures
    weight DECIMAL(3,2) DEFAULT 1.0,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Store individual assessment responses
CREATE TABLE IF NOT EXISTS assessment_responses (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id INTEGER NOT NULL REFERENCES assessment_questions(id),
    selected_option VARCHAR(100),
    option_weight INTEGER,
    
    answered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, question_id)
);

-- Personalized content recommendations
CREATE TABLE IF NOT EXISTS personalized_recommendations (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    recommendation_type VARCHAR(50), -- language, course, challenge, pathway
    item_id VARCHAR(100), -- reference to the recommended item
    item_name VARCHAR(255),
    
    reason TEXT, -- why this is recommended
    priority INTEGER DEFAULT 50, -- 0-100, higher = more important
    
    shown BOOLEAN DEFAULT false,
    accepted BOOLEAN DEFAULT false,
    dismissed BOOLEAN DEFAULT false,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_user_recommendations (user_id, recommendation_type, shown)
);

-- Adaptive difficulty tracking
CREATE TABLE IF NOT EXISTS adaptive_difficulty_tracker (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    
    subject_area VARCHAR(100), -- algorithms, data-structures, web-dev, etc.
    current_level VARCHAR(50), -- beginner, intermediate, advanced
    
    success_rate DECIMAL(5,2), -- percentage of correct solutions
    avg_time_per_problem INTEGER, -- in seconds
    hint_usage_rate DECIMAL(5,2), -- how often they need hints
    
    recommended_next_level VARCHAR(50),
    level_up_threshold DECIMAL(5,2) DEFAULT 75.0,
    
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE(user_id, subject_area)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_learning_profiles_user ON student_learning_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_assessment_responses_user ON assessment_responses(user_id);
CREATE INDEX IF NOT EXISTS idx_recommendations_user ON personalized_recommendations(user_id);
CREATE INDEX IF NOT EXISTS idx_adaptive_tracker_user ON adaptive_difficulty_tracker(user_id);

-- Insert the 15 assessment questions
INSERT INTO assessment_questions (question_number, question_text, question_type, options, scoring_category) VALUES

(1, 'How would you rate your current programming experience?', 'experience', 
'[
  {"value": "complete-beginner", "label": "Complete Beginner - Never written code before", "weight": 0},
  {"value": "some-basics", "label": "Know some basics - Can write simple programs", "weight": 25},
  {"value": "intermediate", "label": "Intermediate - Built a few projects", "weight": 50},
  {"value": "advanced", "label": "Advanced - Regular coding practice", "weight": 75},
  {"value": "professional", "label": "Professional - Work experience in programming", "weight": 100}
]'::jsonb, 'programming_experience'),

(2, 'Which programming language are you most comfortable with?', 'preference',
'[
  {"value": "none", "label": "None yet - Still deciding", "weight": 0},
  {"value": "python", "label": "Python", "weight": 80},
  {"value": "java", "label": "Java", "weight": 85},
  {"value": "javascript", "label": "JavaScript", "weight": 75},
  {"value": "cpp", "label": "C/C++", "weight": 90},
  {"value": "other", "label": "Other language", "weight": 70}
]'::jsonb, 'primary_language'),

(3, 'What is your primary learning goal?', 'goal',
'[
  {"value": "career-switch", "label": "Switch to tech career", "weight": 90},
  {"value": "skill-upgrade", "label": "Upgrade current skills", "weight": 70},
  {"value": "placement-prep", "label": "Campus placement preparation", "weight": 85},
  {"value": "entrepreneurship", "label": "Build my own product/startup", "weight": 75},
  {"value": "academic", "label": "Academic requirements/exams", "weight": 60}
]'::jsonb, 'career_goal'),

(4, 'How do you prefer to learn new concepts?', 'style',
'[
  {"value": "video-tutorials", "label": "Video tutorials and demonstrations", "weight": 60},
  {"value": "reading-docs", "label": "Reading documentation and articles", "weight": 70},
  {"value": "hands-on", "label": "Hands-on coding and experimentation", "weight": 90},
  {"value": "structured-course", "label": "Structured courses with assignments", "weight": 75},
  {"value": "peer-learning", "label": "Learning with peers and discussions", "weight": 65}
]'::jsonb, 'learning_style'),

(5, 'When facing a coding problem, you typically:', 'style',
'[
  {"value": "jump-in", "label": "Jump right in and start coding", "weight": 70},
  {"value": "plan-first", "label": "Plan the solution on paper first", "weight": 85},
  {"value": "research", "label": "Research similar solutions online", "weight": 60},
  {"value": "break-down", "label": "Break it into smaller sub-problems", "weight": 95},
  {"value": "seek-help", "label": "Discuss with others before starting", "weight": 50}
]'::jsonb, 'problem_solving_level'),

(6, 'What is your preferred learning pace?', 'preference',
'[
  {"value": "intensive", "label": "Intensive - 4+ hours daily", "weight": 90},
  {"value": "regular", "label": "Regular - 2-3 hours daily", "weight": 75},
  {"value": "moderate", "label": "Moderate - 1 hour daily", "weight": 60},
  {"value": "flexible", "label": "Flexible - Weekends and free time", "weight": 50},
  {"value": "casual", "label": "Casual - When I feel like it", "weight": 30}
]'::jsonb, 'time_commitment'),

(7, 'Which area interests you the most?', 'preference',
'[
  {"value": "web-development", "label": "Web Development (Frontend/Backend)", "weight": 75},
  {"value": "mobile-apps", "label": "Mobile App Development", "weight": 70},
  {"value": "data-science", "label": "Data Science & Analytics", "weight": 85},
  {"value": "ai-ml", "label": "Artificial Intelligence & ML", "weight": 90},
  {"value": "algorithms", "label": "Algorithms & Competitive Programming", "weight": 95},
  {"value": "cloud-devops", "label": "Cloud & DevOps", "weight": 80}
]'::jsonb, 'domain_interest'),

(8, 'How comfortable are you with Data Structures & Algorithms?', 'experience',
'[
  {"value": "never-learned", "label": "Never learned DSA", "weight": 0},
  {"value": "basic-concepts", "label": "Know basic concepts only", "weight": 25},
  {"value": "can-solve-easy", "label": "Can solve easy problems", "weight": 50},
  {"value": "solve-medium", "label": "Can solve medium problems", "weight": 75},
  {"value": "solve-hard", "label": "Can solve hard problems regularly", "weight": 100}
]'::jsonb, 'theoretical_knowledge'),

(9, 'Have you built any complete projects?', 'experience',
'[
  {"value": "no-projects", "label": "No, not yet", "weight": 0},
  {"value": "tutorial-projects", "label": "Yes, following tutorials", "weight": 40},
  {"value": "personal-projects", "label": "Yes, personal projects from scratch", "weight": 80},
  {"value": "team-projects", "label": "Yes, collaborative team projects", "weight": 90},
  {"value": "production-apps", "label": "Yes, deployed production applications", "weight": 100}
]'::jsonb, 'practical_skills'),

(10, 'What type of challenges excite you the most?', 'style',
'[
  {"value": "algorithm-puzzles", "label": "Algorithm puzzles and logic problems", "weight": 90},
  {"value": "building-features", "label": "Building new features and UI", "weight": 70},
  {"value": "debugging", "label": "Debugging and fixing complex issues", "weight": 85},
  {"value": "optimization", "label": "Performance optimization", "weight": 95},
  {"value": "creative-design", "label": "Creative design and UX", "weight": 60}
]'::jsonb, 'prefers_challenges'),

(11, 'How soon are you looking to achieve your goal?', 'goal',
'[
  {"value": "immediate", "label": "Immediately - Within 1 month", "weight": 100},
  {"value": "3-months", "label": "Within 3 months", "weight": 80},
  {"value": "6-months", "label": "Within 6 months", "weight": 60},
  {"value": "1-year", "label": "Within 1 year", "weight": 40},
  {"value": "no-rush", "label": "No specific timeline", "weight": 20}
]'::jsonb, 'urgency_level'),

(12, 'What difficulty level do you prefer for challenges?', 'preference',
'[
  {"value": "start-easy", "label": "Start easy, gradually increase", "weight": 50},
  {"value": "moderate", "label": "Moderate - Not too easy, not too hard", "weight": 65},
  {"value": "challenging", "label": "Challenging from the start", "weight": 85},
  {"value": "mixed", "label": "Mixed - Variety of difficulty levels", "weight": 75},
  {"value": "adaptive", "label": "Adaptive based on my performance", "weight": 90}
]'::jsonb, 'difficulty_preference'),

(13, 'How do you feel about theory vs practical learning?', 'style',
'[
  {"value": "theory-first", "label": "Theory first, then practice", "weight": 70},
  {"value": "practice-first", "label": "Practice first, learn theory as needed", "weight": 85},
  {"value": "balanced", "label": "Balanced mix of both", "weight": 80},
  {"value": "mostly-theory", "label": "Prefer theoretical understanding", "weight": 60},
  {"value": "mostly-practice", "label": "Prefer hands-on practice", "weight": 90}
]'::jsonb, 'learning_style'),

(14, 'What motivates you to keep learning?', 'style',
'[
  {"value": "career-growth", "label": "Career growth and better opportunities", "weight": 80},
  {"value": "problem-solving", "label": "Joy of solving complex problems", "weight": 95},
  {"value": "building-things", "label": "Building useful products", "weight": 85},
  {"value": "competition", "label": "Competition and rankings", "weight": 75},
  {"value": "knowledge", "label": "Expanding my knowledge", "weight": 70}
]'::jsonb, 'learning_velocity_potential'),

(15, 'How do you handle making mistakes while coding?', 'style',
'[
  {"value": "frustrated", "label": "Get frustrated and take a break", "weight": 40},
  {"value": "persistent", "label": "Keep trying different approaches", "weight": 90},
  {"value": "seek-help", "label": "Immediately seek help or solutions", "weight": 60},
  {"value": "analyze", "label": "Analyze why the error occurred", "weight": 95},
  {"value": "give-up", "label": "Often give up and move to easier problems", "weight": 20}
]'::jsonb, 'problem_solving_level');

-- Trigger to update timestamp
CREATE OR REPLACE FUNCTION update_learning_profile_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_learning_profiles
    BEFORE UPDATE ON student_learning_profiles
    FOR EACH ROW
    EXECUTE FUNCTION update_learning_profile_timestamp();
