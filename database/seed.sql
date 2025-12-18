-- SkillFi Database Seed Data
-- Demo credentials for testing
-- Password for all users: "password123" (bcrypt hashed)

-- =============================================
-- INSERT COLLEGES
-- =============================================
INSERT INTO colleges (id, name, location, verified) VALUES
('c1111111-1111-1111-1111-111111111111', 'Delhi Technological University', 'Delhi, India', true),
('c2222222-2222-2222-2222-222222222222', 'IIT Bombay', 'Mumbai, India', true),
('c3333333-3333-3333-3333-333333333333', 'BITS Pilani', 'Pilani, India', true),
('c4444444-4444-4444-4444-444444444444', 'NIT Trichy', 'Trichy, India', true);

-- =============================================
-- INSERT USERS
-- Password: "password123" (bcrypt hash with 10 rounds)
-- Hash: $2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m
-- =============================================

-- Students
INSERT INTO users (id, email, password_hash, name, role, email_verified, last_active) VALUES
('u1111111-1111-1111-1111-111111111111', 'priya.sharma@dtu.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Priya Sharma', 'student', true, CURRENT_TIMESTAMP),
('u2222222-2222-2222-2222-222222222222', 'arjun.mehta@iitb.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Arjun Mehta', 'student', true, CURRENT_TIMESTAMP),
('u3333333-3333-3333-3333-333333333333', 'kavya.reddy@dtu.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Kavya Reddy', 'student', true, CURRENT_TIMESTAMP - INTERVAL '2 days'),
('u4444444-4444-4444-4444-444444444444', 'rohan.gupta@iitb.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Rohan Gupta', 'student', true, CURRENT_TIMESTAMP),
('u5555555-5555-5555-5555-555555555555', 'sneha.patel@bits.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Sneha Patel', 'student', true, CURRENT_TIMESTAMP);

-- Placement Cells
INSERT INTO users (id, email, password_hash, name, role, email_verified, last_active) VALUES
('p1111111-1111-1111-1111-111111111111', 'placement@dtu.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Dr. Rajesh Kumar', 'placement_cell', true, CURRENT_TIMESTAMP),
('p2222222-2222-2222-2222-222222222222', 'placement@iitb.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Prof. Anjali Desai', 'placement_cell', true, CURRENT_TIMESTAMP),
('p3333333-3333-3333-3333-333333333333', 'placement@bits.ac.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Dr. Vikram Singh', 'placement_cell', true, CURRENT_TIMESTAMP);

-- Recruiters
INSERT INTO users (id, email, password_hash, name, role, email_verified, last_active) VALUES
('r1111111-1111-1111-1111-111111111111', 'hiring@techcorp.com', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Amit Patel', 'recruiter', true, CURRENT_TIMESTAMP),
('r2222222-2222-2222-2222-222222222222', 'hr@innovate.io', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Neha Sharma', 'recruiter', true, CURRENT_TIMESTAMP),
('r3333333-3333-3333-3333-333333333333', 'talent@startup.in', '$2b$10$rKvVY.8TQhLq8mC8vOqXPe5QZXJ5yYdK4QxVGQ8KFqEwP8mGHxK7m', 'Karan Malhotra', 'recruiter', true, CURRENT_TIMESTAMP);

-- =============================================
-- INSERT STUDENTS
-- =============================================
INSERT INTO students (id, user_id, college_id, verified, employability_score, visibility_score, weekly_credits, consistency_score, learning_velocity, execution_quality) VALUES
('s1111111-1111-1111-1111-111111111111', 'u1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', true, 86, 88, 145, 90, 82, 85),
('s2222222-2222-2222-2222-222222222222', 'u2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', true, 92, 94, 180, 88, 90, 91),
('s3333333-3333-3333-3333-333333333333', 'u3333333-3333-3333-3333-333333333333', 'c1111111-1111-1111-1111-111111111111', true, 78, 75, 120, 82, 75, 76),
('s4444444-4444-4444-4444-444444444444', 'u4444444-4444-4444-4444-444444444444', 'c2222222-2222-2222-2222-222222222222', true, 84, 85, 155, 86, 80, 83),
('s5555555-5555-5555-5555-555555555555', 'u5555555-5555-5555-5555-555555555555', 'c3333333-3333-3333-3333-333333333333', true, 80, 82, 135, 78, 79, 81);

-- =============================================
-- INSERT PLACEMENT CELLS
-- =============================================
INSERT INTO placement_cells (id, user_id, college_id, position) VALUES
('pc111111-1111-1111-1111-111111111111', 'p1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'Placement Officer'),
('pc222222-2222-2222-2222-222222222222', 'p2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 'Head of Placements'),
('pc333333-3333-3333-3333-333333333333', 'p3333333-3333-3333-3333-333333333333', 'c3333333-3333-3333-3333-333333333333', 'Placement Coordinator');

-- =============================================
-- INSERT RECRUITERS
-- =============================================
INSERT INTO recruiters (id, user_id, company, position, verified) VALUES
('rc111111-1111-1111-1111-111111111111', 'r1111111-1111-1111-1111-111111111111', 'TechCorp Solutions', 'Senior Recruiter', true),
('rc222222-2222-2222-2222-222222222222', 'r2222222-2222-2222-2222-222222222222', 'Innovate Technologies', 'Talent Acquisition Lead', true),
('rc333333-3333-3333-3333-333333333333', 'r3333333-3333-3333-3333-333333333333', 'Startup India', 'HR Manager', true);

-- =============================================
-- INSERT TALENT POOLS
-- =============================================
INSERT INTO talent_pools (id, college_id, name, description, verified) VALUES
('tp111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'Full Stack Development', 'Students skilled in frontend and backend technologies', true),
('tp222222-2222-2222-2222-222222222222', 'c1111111-1111-1111-1111-111111111111', 'Data Science', 'Students proficient in ML, AI, and data analytics', true),
('tp333333-3333-3333-3333-333333333333', 'c2222222-2222-2222-2222-222222222222', 'Full Stack Development', 'MERN/MEAN stack developers', true),
('tp444444-4444-4444-4444-444444444444', 'c2222222-2222-2222-2222-222222222222', 'DevOps Engineering', 'Cloud and infrastructure specialists', true);

-- =============================================
-- INSERT STUDENT POOL MEMBERSHIPS
-- =============================================
INSERT INTO student_pools (student_id, pool_id) VALUES
('s1111111-1111-1111-1111-111111111111', 'tp111111-1111-1111-1111-111111111111'),
('s1111111-1111-1111-1111-111111111111', 'tp222222-2222-2222-2222-222222222222'),
('s2222222-2222-2222-2222-222222222222', 'tp333333-3333-3333-3333-333333333333'),
('s3333333-3333-3333-3333-333333333333', 'tp111111-1111-1111-1111-111111111111'),
('s4444444-4444-4444-4444-444444444444', 'tp333333-3333-3333-3333-333333333333'),
('s4444444-4444-4444-4444-444444444444', 'tp444444-4444-4444-4444-444444444444');

-- =============================================
-- INSERT SKILL EVENTS
-- =============================================
INSERT INTO skill_events (student_id, event_type, title, description, credits_earned, impact, created_at) VALUES
('s1111111-1111-1111-1111-111111111111', 'technical_task', 'React Component Optimization', 'Optimized React components for better performance', 45, 'high', CURRENT_TIMESTAMP - INTERVAL '1 day'),
('s1111111-1111-1111-1111-111111111111', 'aptitude', 'Logical Reasoning Assessment', 'Completed logical reasoning test with 85% score', 30, 'medium', CURRENT_TIMESTAMP - INTERVAL '2 days'),
('s1111111-1111-1111-1111-111111111111', 'interview_sim', 'System Design Mock Interview', 'Successfully completed system design interview simulation', 50, 'high', CURRENT_TIMESTAMP - INTERVAL '3 days'),
('s1111111-1111-1111-1111-111111111111', 'peer_learning', 'Code Review Session', 'Participated in peer code review and provided feedback', 20, 'medium', CURRENT_TIMESTAMP - INTERVAL '4 days'),
('s2222222-2222-2222-2222-222222222222', 'technical_task', 'Database Optimization', 'Optimized database queries reducing load time by 40%', 60, 'high', CURRENT_TIMESTAMP - INTERVAL '1 day'),
('s2222222-2222-2222-2222-222222222222', 'interview_sim', 'Technical Interview Round 1', 'Cleared technical interview simulation', 45, 'high', CURRENT_TIMESTAMP - INTERVAL '2 days');

-- =============================================
-- INSERT TASKS
-- =============================================
INSERT INTO tasks (title, description, task_type, credits, difficulty, estimated_time, deadline, skills, is_active) VALUES
('System Design Challenge', 'Design a scalable microservices architecture for an e-commerce platform', 'technical_task', 60, 'advanced', 120, CURRENT_TIMESTAMP + INTERVAL '3 days', '["System Design", "Microservices", "Scalability"]'::jsonb, true),
('Mock Technical Interview', '45-minute technical interview simulation with real-time feedback', 'interview_sim', 40, 'intermediate', 45, CURRENT_TIMESTAMP + INTERVAL '5 days', '["Problem Solving", "Communication"]'::jsonb, true),
('Aptitude Test - Logical Reasoning', 'Comprehensive logical reasoning and analytical thinking assessment', 'aptitude', 25, 'intermediate', 30, CURRENT_TIMESTAMP + INTERVAL '7 days', '["Logical Reasoning", "Analytical Skills"]'::jsonb, true),
('Code Review Workshop', 'Participate in peer code review session and provide constructive feedback', 'peer_learning', 20, 'beginner', 60, CURRENT_TIMESTAMP + INTERVAL '10 days', '["Code Quality", "Collaboration"]'::jsonb, true);

-- =============================================
-- INSERT VERIFICATION REQUESTS
-- =============================================
INSERT INTO verification_requests (student_id, college_id, status, documents, requested_at, reviewed_at, reviewed_by) VALUES
('s1111111-1111-1111-1111-111111111111', 'c1111111-1111-1111-1111-111111111111', 'approved', '["student_id.pdf", "enrollment_letter.pdf"]'::jsonb, CURRENT_TIMESTAMP - INTERVAL '30 days', CURRENT_TIMESTAMP - INTERVAL '29 days', 'p1111111-1111-1111-1111-111111111111'),
('s2222222-2222-2222-2222-222222222222', 'c2222222-2222-2222-2222-222222222222', 'approved', '["student_id.pdf", "enrollment_letter.pdf"]'::jsonb, CURRENT_TIMESTAMP - INTERVAL '25 days', CURRENT_TIMESTAMP - INTERVAL '24 days', 'p2222222-2222-2222-2222-222222222222');

-- =============================================
-- INSERT SHORTLISTED CANDIDATES
-- =============================================
INSERT INTO shortlisted_candidates (recruiter_id, student_id, notes, status) VALUES
('rc111111-1111-1111-1111-111111111111', 's1111111-1111-1111-1111-111111111111', 'Strong React skills, good system design knowledge', 'shortlisted'),
('rc111111-1111-1111-1111-111111111111', 's2222222-2222-2222-2222-222222222222', 'Excellent database optimization skills', 'shortlisted'),
('rc222222-2222-2222-2222-222222222222', 's4444444-4444-4444-4444-444444444444', 'Great fit for DevOps role', 'interviewed');

-- =============================================
-- DEMO CREDENTIALS SUMMARY
-- =============================================
-- All passwords: "password123"
--
-- STUDENTS:
-- priya.sharma@dtu.ac.in / password123
-- arjun.mehta@iitb.ac.in / password123
-- kavya.reddy@dtu.ac.in / password123
-- rohan.gupta@iitb.ac.in / password123
-- sneha.patel@bits.ac.in / password123
--
-- PLACEMENT CELLS:
-- placement@dtu.ac.in / password123
-- placement@iitb.ac.in / password123
-- placement@bits.ac.in / password123
--
-- RECRUITERS:
-- hiring@techcorp.com / password123
-- hr@innovate.io / password123
-- talent@startup.in / password123
