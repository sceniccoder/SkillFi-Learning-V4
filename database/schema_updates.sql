-- Schema Updates for Efficiency-Based Credit System and Talent Pool Questions
-- Run this after the main schema.sql

-- =============================================
-- QUESTION LEVELS AND PROGRESSION
-- =============================================
CREATE TABLE question_levels (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pool_id UUID NOT NULL REFERENCES talent_pools(id) ON DELETE CASCADE,
    level_number INTEGER NOT NULL,
    level_name VARCHAR(100) NOT NULL, -- 'Basic', 'Intermediate', 'Advanced'
    total_credits_available INTEGER NOT NULL,
    credits_required_to_unlock INTEGER NOT NULL, -- 75% of previous level
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(pool_id, level_number)
);

CREATE INDEX idx_question_levels_pool_id ON question_levels(pool_id);
CREATE INDEX idx_question_levels_level ON question_levels(level_number);

-- =============================================
-- POOL QUESTIONS (Shared among all pool members)
-- =============================================
CREATE TABLE pool_questions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pool_id UUID NOT NULL REFERENCES talent_pools(id) ON DELETE CASCADE,
    level_id UUID NOT NULL REFERENCES question_levels(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    difficulty VARCHAR(20) CHECK (difficulty IN ('easy', 'medium', 'hard')),
    max_credits INTEGER NOT NULL, -- Maximum credits for 100% efficiency
    test_cases JSONB NOT NULL, -- Array of test cases for validation
    optimal_solution JSONB, -- Metadata about optimal solution (time/space complexity)
    skills JSONB,
    position INTEGER NOT NULL, -- Question order within level
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_pool_questions_pool_id ON pool_questions(pool_id);
CREATE INDEX idx_pool_questions_level_id ON pool_questions(level_id);
CREATE INDEX idx_pool_questions_position ON pool_questions(position);

-- =============================================
-- STUDENT QUESTION SUBMISSIONS (with efficiency tracking)
-- =============================================
CREATE TABLE student_question_submissions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    question_id UUID NOT NULL REFERENCES pool_questions(id) ON DELETE CASCADE,
    code TEXT NOT NULL,
    language VARCHAR(50) NOT NULL,
    efficiency_score INTEGER CHECK (efficiency_score >= 0 AND efficiency_score <= 100),
    time_complexity VARCHAR(50),
    space_complexity VARCHAR(50),
    test_cases_passed INTEGER DEFAULT 0,
    total_test_cases INTEGER DEFAULT 0,
    credits_earned INTEGER DEFAULT 0, -- Based on efficiency_score
    execution_time_ms INTEGER,
    memory_used_mb DECIMAL(10,2),
    ai_feedback JSONB, -- Detailed AI analysis
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, question_id)
);

CREATE INDEX idx_student_submissions_student_id ON student_question_submissions(student_id);
CREATE INDEX idx_student_submissions_question_id ON student_question_submissions(question_id);
CREATE INDEX idx_student_submissions_efficiency ON student_question_submissions(efficiency_score);

-- =============================================
-- STUDENT LEVEL PROGRESS (Track unlocked levels)
-- =============================================
CREATE TABLE student_level_progress (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    pool_id UUID NOT NULL REFERENCES talent_pools(id) ON DELETE CASCADE,
    current_level INTEGER DEFAULT 1,
    current_level_credits INTEGER DEFAULT 0,
    total_credits_earned INTEGER DEFAULT 0,
    unlocked_levels INTEGER[] DEFAULT ARRAY[1], -- Array of unlocked level numbers
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_id, pool_id)
);

CREATE INDEX idx_student_level_progress_student_id ON student_level_progress(student_id);
CREATE INDEX idx_student_level_progress_pool_id ON student_level_progress(pool_id);

-- =============================================
-- POOL LEADERBOARD (Efficiency-based rankings)
-- =============================================
CREATE TABLE pool_leaderboard (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    pool_id UUID NOT NULL REFERENCES talent_pools(id) ON DELETE CASCADE,
    student_id UUID NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    total_credits INTEGER DEFAULT 0,
    average_efficiency INTEGER DEFAULT 0,
    questions_solved INTEGER DEFAULT 0,
    current_rank INTEGER,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(pool_id, student_id)
);

CREATE INDEX idx_pool_leaderboard_pool_id ON pool_leaderboard(pool_id);
CREATE INDEX idx_pool_leaderboard_rank ON pool_leaderboard(current_rank);
CREATE INDEX idx_pool_leaderboard_efficiency ON pool_leaderboard(average_efficiency);

-- =============================================
-- AI EFFICIENCY ANALYSIS CACHE
-- =============================================
CREATE TABLE efficiency_analysis_cache (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    code_hash VARCHAR(64) UNIQUE NOT NULL, -- SHA-256 hash of code
    language VARCHAR(50) NOT NULL,
    question_id UUID REFERENCES pool_questions(id) ON DELETE CASCADE,
    efficiency_score INTEGER,
    time_complexity VARCHAR(50),
    space_complexity VARCHAR(50),
    suggestions JSONB,
    analyzed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP DEFAULT (CURRENT_TIMESTAMP + INTERVAL '7 days')
);

CREATE INDEX idx_efficiency_cache_hash ON efficiency_analysis_cache(code_hash);
CREATE INDEX idx_efficiency_cache_expires ON efficiency_analysis_cache(expires_at);

-- =============================================
-- TRIGGERS
-- =============================================
CREATE TRIGGER update_pool_questions_updated_at 
BEFORE UPDATE ON pool_questions 
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_student_level_progress_updated_at 
BEFORE UPDATE ON student_level_progress 
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =============================================
-- FUNCTION: Update Student Credits and Employability
-- =============================================
CREATE OR REPLACE FUNCTION update_student_credits_and_employability()
RETURNS TRIGGER AS $$
BEGIN
    -- Update weekly credits
    UPDATE students 
    SET weekly_credits = weekly_credits + NEW.credits_earned
    WHERE id = NEW.student_id;
    
    -- Update level progress
    INSERT INTO student_level_progress (student_id, pool_id, current_level_credits, total_credits_earned)
    SELECT 
        NEW.student_id,
        pq.pool_id,
        NEW.credits_earned,
        NEW.credits_earned
    FROM pool_questions pq
    WHERE pq.id = NEW.question_id
    ON CONFLICT (student_id, pool_id) 
    DO UPDATE SET 
        current_level_credits = student_level_progress.current_level_credits + NEW.credits_earned,
        total_credits_earned = student_level_progress.total_credits_earned + NEW.credits_earned,
        updated_at = CURRENT_TIMESTAMP;
    
    -- Update pool leaderboard
    INSERT INTO pool_leaderboard (pool_id, student_id, total_credits, questions_solved, average_efficiency)
    SELECT 
        pq.pool_id,
        NEW.student_id,
        NEW.credits_earned,
        1,
        NEW.efficiency_score
    FROM pool_questions pq
    WHERE pq.id = NEW.question_id
    ON CONFLICT (pool_id, student_id)
    DO UPDATE SET
        total_credits = pool_leaderboard.total_credits + NEW.credits_earned,
        questions_solved = pool_leaderboard.questions_solved + 1,
        average_efficiency = (pool_leaderboard.average_efficiency * pool_leaderboard.questions_solved + NEW.efficiency_score) / (pool_leaderboard.questions_solved + 1),
        last_updated = CURRENT_TIMESTAMP;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_credits_employability
AFTER INSERT ON student_question_submissions
FOR EACH ROW
EXECUTE FUNCTION update_student_credits_and_employability();

-- =============================================
-- FUNCTION: Check and Unlock Next Level
-- =============================================
CREATE OR REPLACE FUNCTION check_and_unlock_next_level()
RETURNS TRIGGER AS $$
DECLARE
    next_level_number INTEGER;
    required_credits INTEGER;
BEGIN
    -- Get the next level info
    SELECT 
        ql.level_number,
        ql.credits_required_to_unlock
    INTO next_level_number, required_credits
    FROM question_levels ql
    WHERE ql.pool_id = NEW.pool_id 
        AND ql.level_number = NEW.current_level + 1
    LIMIT 1;
    
    -- If next level exists and credits requirement met
    IF next_level_number IS NOT NULL AND NEW.current_level_credits >= required_credits THEN
        -- Unlock next level
        UPDATE student_level_progress
        SET 
            current_level = next_level_number,
            current_level_credits = 0,
            unlocked_levels = array_append(unlocked_levels, next_level_number)
        WHERE id = NEW.id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_unlock_next_level
AFTER UPDATE ON student_level_progress
FOR EACH ROW
WHEN (OLD.current_level_credits < NEW.current_level_credits)
EXECUTE FUNCTION check_and_unlock_next_level();
