import { Student, PlacementCell, Recruiter, WeeklyProgress, CollegeAnalytics, TalentPool } from '@/types';

// Mock Student Data
export const mockStudent: Student = {
  id: 'stu_001',
  email: 'priya.sharma@university.edu',
  name: 'Priya Sharma',
  role: 'student',
  collegeId: 'col_001',
  collegeName: 'Delhi Technological University',
  verified: true,
  employabilityScore: 82,
  visibilityScore: 85,
  weeklyCredits: 145,
  learningVelocity: 78,
  consistencyScore: 88,
  executionQuality: 80,
  activePools: ['Full Stack Development', 'Data Science'],
  createdAt: new Date('2024-09-01'),
  lastActive: new Date(),
  skillTimeline: [
    {
      id: 'evt_001',
      type: 'technical_task',
      title: 'React Component Optimization',
      creditsEarned: 45,
      timestamp: new Date('2024-12-15'),
      impact: 'high',
    },
    {
      id: 'evt_002',
      type: 'aptitude',
      title: 'Logical Reasoning Assessment',
      creditsEarned: 30,
      timestamp: new Date('2024-12-14'),
      impact: 'medium',
    },
    {
      id: 'evt_003',
      type: 'interview_sim',
      title: 'System Design Mock Interview',
      creditsEarned: 50,
      timestamp: new Date('2024-12-13'),
      impact: 'high',
    },
    {
      id: 'evt_004',
      type: 'peer_learning',
      title: 'Code Review Session',
      creditsEarned: 20,
      timestamp: new Date('2024-12-12'),
      impact: 'medium',
    },
  ],
};

export const mockWeeklyProgress: WeeklyProgress[] = [
  { week: 'Week 1', creditsEarned: 120, tasksCompleted: 8, learningVelocity: 65 },
  { week: 'Week 2', creditsEarned: 135, tasksCompleted: 9, learningVelocity: 70 },
  { week: 'Week 3', creditsEarned: 128, tasksCompleted: 8, learningVelocity: 68 },
  { week: 'Week 4', creditsEarned: 145, tasksCompleted: 10, learningVelocity: 78 },
];

// Mock Placement Cell Data
export const mockPlacementCell: PlacementCell = {
  id: 'pc_001',
  email: 'placement@dtu.ac.in',
  name: 'Dr. Rajesh Kumar',
  role: 'placement_cell',
  collegeName: 'Delhi Technological University',
  collegeId: 'col_001',
  verifiedStudents: 1247,
  activePools: 12,
  totalRecruiters: 45,
  createdAt: new Date('2024-01-01'),
  lastActive: new Date(),
};

export const mockCollegeAnalytics: CollegeAnalytics = {
  activeStudents: 1180,
  averageEmployability: 74,
  weeklyActivity: 89,
  recruiterEngagement: 92,
  poolPerformance: [
    { poolName: 'Full Stack Development', students: 340, avgEmployability: 78, recruiterViews: 1250 },
    { poolName: 'Data Science', students: 280, avgEmployability: 82, recruiterViews: 980 },
    { poolName: 'DevOps Engineering', students: 145, avgEmployability: 76, recruiterViews: 650 },
    { poolName: 'Cloud Architecture', students: 190, avgEmployability: 80, recruiterViews: 870 },
  ],
};

// Mock Recruiter Data
export const mockRecruiter: Recruiter = {
  id: 'rec_001',
  email: 'hiring@techcorp.com',
  name: 'Amit Patel',
  role: 'recruiter',
  company: 'TechCorp Solutions',
  activeRoles: 8,
  shortlistedCandidates: 24,
  createdAt: new Date('2024-06-01'),
  lastActive: new Date(),
};

export const mockTalentPools: TalentPool[] = [
  {
    id: 'pool_001',
    name: 'Full Stack Development',
    collegeId: 'col_001',
    collegeName: 'Delhi Technological University',
    studentCount: 340,
    avgEmployability: 78,
    verified: true,
    createdAt: new Date('2024-08-01'),
  },
  {
    id: 'pool_002',
    name: 'Data Science',
    collegeId: 'col_001',
    collegeName: 'Delhi Technological University',
    studentCount: 280,
    avgEmployability: 82,
    verified: true,
    createdAt: new Date('2024-08-01'),
  },
  {
    id: 'pool_003',
    name: 'Full Stack Development',
    collegeId: 'col_002',
    collegeName: 'IIT Bombay',
    studentCount: 425,
    avgEmployability: 86,
    verified: true,
    createdAt: new Date('2024-07-15'),
  },
];

// Utility Functions
export function getVisibilityLevel(score: number): 'high' | 'medium' | 'low' {
  if (score >= 80) return 'high';
  if (score >= 50) return 'medium';
  return 'low';
}

export function getVisibilityBadgeColor(level: 'high' | 'medium' | 'low'): string {
  switch (level) {
    case 'high':
      return 'status-badge-high';
    case 'medium':
      return 'status-badge-medium';
    case 'low':
      return 'status-badge-low';
  }
}

export function formatCredits(credits: number): string {
  return credits.toLocaleString();
}

export function getImpactColor(impact: 'high' | 'medium' | 'low'): string {
  switch (impact) {
    case 'high':
      return 'text-status-high';
    case 'medium':
      return 'text-status-medium';
    case 'low':
      return 'text-status-low';
  }
}
