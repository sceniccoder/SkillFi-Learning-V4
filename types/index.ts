// User Types
export type UserRole = 'student' | 'placement_cell' | 'recruiter';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: Date;
  lastActive: Date;
}

// Student Types
export interface Student extends User {
  role: 'student';
  collegeId: string;
  collegeName: string;
  verified: boolean;
  employabilityScore: number; // 0-100
  visibilityScore: number; // 0-100
  weeklyCredits: number;
  learningVelocity: number; // Rate of skill acquisition
  consistencyScore: number; // Week-over-week engagement
  executionQuality: number; // Task completion quality
  activePools: string[];
  skillTimeline: SkillEvent[];
}

export interface SkillEvent {
  id: string;
  type: 'technical_task' | 'aptitude' | 'interview_sim' | 'peer_learning' | 'pool_discussion';
  title: string;
  creditsEarned: number;
  timestamp: Date;
  impact: 'high' | 'medium' | 'low';
}

export type VisibilityLevel = 'high' | 'medium' | 'low';

export interface WeeklyProgress {
  week: string;
  creditsEarned: number;
  tasksCompleted: number;
  learningVelocity: number;
}

// Placement Cell Types
export interface PlacementCell extends User {
  role: 'placement_cell';
  collegeName: string;
  collegeId: string;
  verifiedStudents: number;
  activePools: number;
  totalRecruiters: number;
}

export interface CollegeAnalytics {
  activeStudents: number;
  averageEmployability: number;
  weeklyActivity: number;
  recruiterEngagement: number;
  poolPerformance: PoolPerformance[];
}

export interface PoolPerformance {
  poolName: string;
  students: number;
  avgEmployability: number;
  recruiterViews: number;
}

export interface StudentVerification {
  id: string;
  studentId: string;
  studentName: string;
  email: string;
  status: 'pending' | 'verified' | 'rejected';
  requestedAt: Date;
  documents: string[];
}

// Recruiter Types
export interface Recruiter extends User {
  role: 'recruiter';
  company: string;
  activeRoles: number;
  shortlistedCandidates: number;
}

export interface TalentPool {
  id: string;
  name: string;
  collegeId: string;
  collegeName: string;
  studentCount: number;
  avgEmployability: number;
  verified: boolean;
  createdAt: Date;
}

export interface RoleRequirement {
  id: string;
  title: string;
  company: string;
  skills: WeightedSkill[];
  minEmployability: number;
  talentPools: string[];
  createdAt: Date;
  status: 'active' | 'closed';
}

export interface WeightedSkill {
  name: string;
  weight: number; // 0-100
  category: 'technical' | 'aptitude' | 'soft_skills';
}

export interface Candidate {
  studentId: string;
  name: string;
  collegeName: string;
  employabilityScore: number;
  visibilityScore: number;
  consistencyScore: number;
  learningVelocity: number;
  executionQuality: number;
  skillMatch: number; // Percentage match with role requirements
  lastActive: Date;
}

// Task Types
export interface Task {
  id: string;
  type: 'technical_task' | 'aptitude' | 'interview_sim' | 'peer_learning';
  title: string;
  description: string;
  credits: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  deadline?: Date;
  skills: string[];
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'system' | 'achievement' | 'warning' | 'opportunity';
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}
