/**
 * SkillFi Platform Constants
 */

export const EMPLOYABILITY_THRESHOLDS = {
  HIGH: 80,
  MEDIUM: 60,
  LOW: 0,
} as const;

export const VISIBILITY_THRESHOLDS = {
  HIGH: 80,
  MEDIUM: 50,
  LOW: 0,
} as const;

export const WEEKLY_CREDIT_TARGET = {
  MINIMUM: 100,
  RECOMMENDED: 150,
  MAXIMUM: 200,
} as const;

export const TASK_TYPES = {
  TECHNICAL: 'technical_task',
  APTITUDE: 'aptitude',
  INTERVIEW_SIM: 'interview_sim',
  PEER_LEARNING: 'peer_learning',
  POOL_DISCUSSION: 'pool_discussion',
} as const;

export const SKILL_CATEGORIES = {
  TECHNICAL: 'technical',
  APTITUDE: 'aptitude',
  SOFT_SKILLS: 'soft_skills',
} as const;

export const USER_ROLES = {
  STUDENT: 'student',
  PLACEMENT_CELL: 'placement_cell',
  RECRUITER: 'recruiter',
} as const;

export const VERIFICATION_STATUS = {
  PENDING: 'pending',
  VERIFIED: 'verified',
  REJECTED: 'rejected',
} as const;

/**
 * Employability Metric Weights
 */
export const METRIC_WEIGHTS = {
  CONSISTENCY: 0.3,
  LEARNING_VELOCITY: 0.25,
  EXECUTION_QUALITY: 0.25,
  WEEKLY_CREDITS: 0.2,
} as const;

/**
 * Visibility Decay Rules
 */
export const VISIBILITY_DECAY = {
  DAYS_7: 0.95,   // 5% decay after 7 days
  DAYS_14: 0.85,  // 15% decay after 14 days
  DAYS_30: 0.6,   // 40% decay after 30 days
  DAYS_60: 0.3,   // 70% decay after 60 days
} as const;

/**
 * Credit Earning Ranges
 */
export const CREDIT_RANGES = {
  TECHNICAL_TASK: { MIN: 30, MAX: 80 },
  APTITUDE: { MIN: 20, MAX: 50 },
  INTERVIEW_SIM: { MIN: 35, MAX: 70 },
  PEER_LEARNING: { MIN: 15, MAX: 40 },
  POOL_DISCUSSION: { MIN: 10, MAX: 30 },
} as const;

/**
 * Platform Messages
 */
export const MESSAGES = {
  TAGLINE: 'Where Employability Is Earned, Not Claimed',
  STUDENT_WELCOME: 'Your employability compounds with every action. Keep building your career signals.',
  PLACEMENT_WELCOME: 'Manage student verification, talent pools, and recruiter engagement',
  RECRUITER_WELCOME: 'Access verified talent pools with real employability signals',
  TRUST_NOTICE_STUDENT: 'Your employability score compounds over time based on consistency, learning velocity, and execution quality. Recruiters see these signals—not raw scores.',
  TRUST_NOTICE_PLACEMENT: 'As a placement cell administrator, you serve as the trust anchor for your institution. Your student verifications enable recruiters to confidently engage with your talent pools.',
  TRUST_NOTICE_RECRUITER: 'Unlike resumes and CGPAs, SkillFi provides time-based employability signals verified by colleges. You see consistency, learning velocity, and execution quality—not self-reported achievements.',
} as const;

/**
 * Color Theme Constants
 */
export const COLORS = {
  PRIMARY_BLACK: '#0B0B0B',
  PRIMARY_RED: '#C1121F',
  DARK_RED: '#8B0000',
  OFF_WHITE: '#F5F5F5',
  LIGHT_GRAY: '#D1D1D1',
  MEDIUM_GRAY: '#808080',
  DARK_GRAY: '#1A1A1A',
  STATUS_HIGH: '#22C55E',
  STATUS_MEDIUM: '#F59E0B',
  STATUS_LOW: '#EF4444',
} as const;

/**
 * Animation Duration Constants
 */
export const ANIMATION = {
  FAST: 200,
  MEDIUM: 300,
  SLOW: 500,
  CHART: 1000,
} as const;
