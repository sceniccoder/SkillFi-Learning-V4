// Mock API responses for development

import { Student, PlacementCell, Recruiter, Task, Candidate } from '@/types';
import { mockStudent, mockPlacementCell, mockRecruiter } from '@/lib/mockData';

/**
 * Authentication API
 */
export const authAPI = {
  login: async (email: string, password: string, role: string) => {
    // Mock login - in production, this would call a real API
    return new Promise((resolve) => {
      setTimeout(() => {
        if (role === 'student') {
          resolve({ success: true, user: mockStudent, token: 'mock_student_token' });
        } else if (role === 'placement_cell') {
          resolve({ success: true, user: mockPlacementCell, token: 'mock_placement_token' });
        } else {
          resolve({ success: true, user: mockRecruiter, token: 'mock_recruiter_token' });
        }
      }, 500);
    });
  },

  register: async (data: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Registration successful' });
      }, 500);
    });
  },

  logout: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true });
      }, 300);
    });
  },
};

/**
 * Student API
 */
export const studentAPI = {
  getProfile: async (studentId: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(mockStudent);
      }, 300);
    });
  },

  updateEmployability: async (studentId: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, newScore: mockStudent.employabilityScore });
      }, 300);
    });
  },

  getTasks: async (studentId: string): Promise<Task[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'task_001',
            type: 'technical_task',
            title: 'System Design Challenge',
            description: 'Design a scalable microservices architecture for an e-commerce platform',
            credits: 60,
            difficulty: 'advanced',
            estimatedTime: 120,
            deadline: new Date('2024-12-19'),
            skills: ['System Design', 'Microservices', 'Scalability'],
          },
          {
            id: 'task_002',
            type: 'interview_sim',
            title: 'Mock Technical Interview',
            description: '45-minute technical interview simulation with real-time feedback',
            credits: 40,
            difficulty: 'intermediate',
            estimatedTime: 45,
            deadline: new Date('2024-12-21'),
            skills: ['Problem Solving', 'Communication'],
          },
        ]);
      }, 300);
    });
  },

  submitTask: async (taskId: string, submission: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, creditsEarned: 45, message: 'Task submitted successfully' });
      }, 500);
    });
  },
};

/**
 * Placement Cell API
 */
export const placementCellAPI = {
  getAnalytics: async (collegeId: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          activeStudents: 1180,
          averageEmployability: 74,
          weeklyActivity: 89,
          recruiterEngagement: 92,
        });
      }, 300);
    });
  },

  verifyStudent: async (studentId: string, approved: boolean) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: approved ? 'Student verified' : 'Verification rejected' });
      }, 500);
    });
  },

  createPool: async (poolData: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, poolId: 'pool_new', message: 'Pool created successfully' });
      }, 500);
    });
  },

  getVerificationRequests: async (collegeId: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          { id: '1', name: 'Rahul Kumar', email: 'rahul.k@university.edu', status: 'pending' },
          { id: '2', name: 'Ananya Singh', email: 'ananya.s@university.edu', status: 'pending' },
        ]);
      }, 300);
    });
  },
};

/**
 * Recruiter API
 */
export const recruiterAPI = {
  getTalentPools: async () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 'pool_001',
            name: 'Full Stack Development',
            collegeName: 'Delhi Technological University',
            studentCount: 340,
            avgEmployability: 78,
          },
        ]);
      }, 300);
    });
  },

  getCandidates: async (poolId: string): Promise<Candidate[]> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            studentId: 'stu_001',
            name: 'Priya Sharma',
            collegeName: 'Delhi Technological University',
            employabilityScore: 86,
            visibilityScore: 88,
            consistencyScore: 90,
            learningVelocity: 82,
            executionQuality: 85,
            skillMatch: 92,
            lastActive: new Date(),
          },
        ]);
      }, 300);
    });
  },

  shortlistCandidate: async (candidateId: string) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: 'Candidate shortlisted' });
      }, 500);
    });
  },

  createRole: async (roleData: any) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, roleId: 'role_new', message: 'Role created successfully' });
      }, 500);
    });
  },
};

/**
 * Employability Calculation Engine (Enhanced with Efficiency Tracking)
 * Now includes average efficiency from pool questions
 */
export const calculateEmployability = (
  consistencyScore: number,
  learningVelocity: number,
  executionQuality: number,
  weeklyCredits: number,
  averageEfficiency?: number // From pool leaderboard
): number => {
  // Enhanced weighted calculation
  const weights = {
    consistency: 0.25,     // Week-over-week engagement
    velocity: 0.20,        // Rate of skill acquisition
    execution: 0.20,       // Task completion quality
    credits: 0.15,         // Weekly credits earned
    efficiency: 0.20,      // Code efficiency (NEW)
  };

  const normalizedCredits = Math.min(weeklyCredits / 200, 1) * 100;
  const efficiencyScore = averageEfficiency || 0;

  const employability = 
    consistencyScore * weights.consistency +
    learningVelocity * weights.velocity +
    executionQuality * weights.execution +
    normalizedCredits * weights.credits +
    efficiencyScore * weights.efficiency;

  return Math.round(employability);
};

/**
 * Calculate Learning Velocity from pool activity
 */
export const calculateLearningVelocity = (
  questionsSolvedThisWeek: number,
  questionsSolvedLastWeek: number,
  averageEfficiency: number
): number => {
  const questionsGrowth = questionsSolvedLastWeek > 0 
    ? ((questionsSolvedThisWeek - questionsSolvedLastWeek) / questionsSolvedLastWeek) * 100
    : questionsSolvedThisWeek * 10;
  
  // Velocity combines question solving rate and efficiency
  const velocity = (questionsGrowth * 0.6) + (averageEfficiency * 0.4);
  
  return Math.round(Math.max(0, Math.min(100, velocity)));
};

/**
 * Calculate Consistency Score from pool activity
 */
export const calculateConsistencyScore = (
  activeDaysThisWeek: number,
  activeDaysLastWeek: number,
  totalWeeksActive: number
): number => {
  const weeklyActivityScore = ((activeDaysThisWeek + activeDaysLastWeek) / 14) * 100;
  const longTermConsistency = Math.min(totalWeeksActive * 5, 100);
  
  // Blend short-term and long-term consistency
  const consistency = (weeklyActivityScore * 0.7) + (longTermConsistency * 0.3);
  
  return Math.round(Math.min(100, consistency));
};

/**
 * Calculate Execution Quality from efficiency scores
 */
export const calculateExecutionQuality = (
  averageEfficiency: number,
  testCasesPassRate: number,
  codeQualityScore: number
): number => {
  const quality = 
    averageEfficiency * 0.5 +
    testCasesPassRate * 0.3 +
    codeQualityScore * 0.2;
  
  return Math.round(Math.min(100, quality));
};

/**
 * Visibility Calculation Engine
 */
export const calculateVisibility = (
  employabilityScore: number,
  weeklyCredits: number,
  lastActiveDate: Date
): number => {
  const daysSinceActive = Math.floor(
    (Date.now() - lastActiveDate.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Visibility decays if not active
  let decayFactor = 1;
  if (daysSinceActive > 7) {
    decayFactor = 0.9;
  } else if (daysSinceActive > 14) {
    decayFactor = 0.7;
  } else if (daysSinceActive > 30) {
    decayFactor = 0.5;
  }

  const creditBoost = Math.min(weeklyCredits / 150, 1) * 10;

  const visibility = (employabilityScore * decayFactor) + creditBoost;

  return Math.round(Math.min(visibility, 100));
};
