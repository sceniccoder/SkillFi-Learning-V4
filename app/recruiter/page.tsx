'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { 
  Users, 
  TrendingUp, 
  Target, 
  Briefcase,
  Filter,
  Star,
  Building,
  Eye,
  CheckCircle,
  Award,
} from 'lucide-react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { mockRecruiter, mockTalentPools } from '@/lib/mockData';
import { Candidate } from '@/types';
import { motion } from 'framer-motion';

export default function RecruiterDashboard() {
  const recruiter = mockRecruiter;
  const [selectedPool, setSelectedPool] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'employability' | 'velocity' | 'consistency'>('employability');

  // Mock candidates data
  const mockCandidates: Candidate[] = [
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
      lastActive: new Date('2024-12-16'),
    },
    {
      studentId: 'stu_002',
      name: 'Arjun Mehta',
      collegeName: 'IIT Bombay',
      employabilityScore: 92,
      visibilityScore: 94,
      consistencyScore: 88,
      learningVelocity: 90,
      executionQuality: 91,
      skillMatch: 95,
      lastActive: new Date('2024-12-16'),
    },
    {
      studentId: 'stu_003',
      name: 'Kavya Reddy',
      collegeName: 'Delhi Technological University',
      employabilityScore: 78,
      visibilityScore: 80,
      consistencyScore: 82,
      learningVelocity: 75,
      executionQuality: 76,
      skillMatch: 88,
      lastActive: new Date('2024-12-15'),
    },
    {
      studentId: 'stu_004',
      name: 'Rohan Gupta',
      collegeName: 'IIT Bombay',
      employabilityScore: 84,
      visibilityScore: 85,
      consistencyScore: 86,
      learningVelocity: 80,
      executionQuality: 83,
      skillMatch: 90,
      lastActive: new Date('2024-12-16'),
    },
  ];

  const sortedCandidates = [...mockCandidates].sort((a, b) => {
    if (sortBy === 'employability') return b.employabilityScore - a.employabilityScore;
    if (sortBy === 'velocity') return b.learningVelocity - a.learningVelocity;
    return b.consistencyScore - a.consistencyScore;
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar 
        role="recruiter" 
        userName={recruiter.name} 
        userEmail={recruiter.email}
      />

      <main className="flex-1 overflow-y-auto minimal-scrollbar">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="dashboard-header">
              Recruiter Dashboard
            </h1>
            <p className="text-neutral-mediumGray">
              {recruiter.company} — Access verified talent pools with real employability signals
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {/* Key Metrics */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Active Roles
                    </h3>
                  </div>
                  <Briefcase className="text-accent-crimson" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{recruiter.activeRoles}</div>
                  <p className="text-xs text-neutral-mediumGray">
                    Across {mockTalentPools.length} talent pools
                  </p>
                </div>
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Shortlisted
                    </h3>
                  </div>
                  <Star className="text-status-medium" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{recruiter.shortlistedCandidates}</div>
                  <p className="text-xs text-status-high">
                    +8 this week
                  </p>
                </div>
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Available Pools
                    </h3>
                  </div>
                  <Users className="text-status-high" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{mockTalentPools.length}</div>
                  <p className="text-xs text-neutral-mediumGray">
                    All college-verified
                  </p>
                </div>
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Total Candidates
                    </h3>
                  </div>
                  <TrendingUp className="text-accent-crimson" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">
                    {mockTalentPools.reduce((sum, pool) => sum + pool.studentCount, 0).toLocaleString()}
                  </div>
                  <p className="text-xs text-neutral-mediumGray">
                    With high employability
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Talent Pools */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="section-title mb-1">Verified Talent Pools</h3>
                  <p className="text-sm text-neutral-mediumGray">
                    All pools are college-verified and ranked by employability signals
                  </p>
                </div>
                <button className="btn-primary">
                  <Target size={16} className="inline mr-2" />
                  Create Role Requirement
                </button>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockTalentPools.map((pool) => (
                  <div 
                    key={pool.id} 
                    className="card cursor-pointer hover:border-accent-crimson/60"
                    onClick={() => setSelectedPool(pool.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h4 className="font-semibold text-lg mb-1">{pool.name}</h4>
                        <p className="text-sm text-neutral-mediumGray flex items-center">
                          <Building size={14} className="mr-1" />
                          {pool.collegeName}
                        </p>
                      </div>
                      <CheckCircle className="text-status-high" size={20} />
                    </div>

                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-neutral-mediumGray">Students</span>
                        <span className="font-semibold">{pool.studentCount}</span>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-neutral-mediumGray">Avg Employability</span>
                          <span className="font-semibold">{pool.avgEmployability}</span>
                        </div>
                        <ProgressBar 
                          value={pool.avgEmployability} 
                          height="sm" 
                          color={pool.avgEmployability >= 80 ? 'green' : pool.avgEmployability >= 70 ? 'yellow' : 'red'}
                        />
                      </div>

                      <button className="btn-secondary w-full text-sm py-2 mt-4">
                        <Eye size={16} className="inline mr-1" />
                        View Candidates
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Candidate View */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="section-title mb-1">Top Candidates</h3>
                  <p className="text-sm text-neutral-mediumGray">
                    Ranked by employability signals — not resumes
                  </p>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSortBy('employability')}
                    className={`px-3 py-2 rounded text-sm flex items-center gap-1 ${
                      sortBy === 'employability' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray hover:bg-neutral-darkGray'
                    }`}
                  >
                    <Filter size={14} />
                    Employability
                  </button>
                  <button 
                    onClick={() => setSortBy('velocity')}
                    className={`px-3 py-2 rounded text-sm flex items-center gap-1 ${
                      sortBy === 'velocity' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray hover:bg-neutral-darkGray'
                    }`}
                  >
                    <TrendingUp size={14} />
                    Velocity
                  </button>
                  <button 
                    onClick={() => setSortBy('consistency')}
                    className={`px-3 py-2 rounded text-sm flex items-center gap-1 ${
                      sortBy === 'consistency' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray hover:bg-neutral-darkGray'
                    }`}
                  >
                    <Target size={14} />
                    Consistency
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {sortedCandidates.map((candidate, idx) => (
                  <div key={candidate.studentId} className="p-6 bg-primary-black rounded-lg border border-neutral-mediumGray/20 hover:border-accent-crimson/40 transition-all">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="w-14 h-14 bg-accent-crimson/20 rounded-full flex items-center justify-center">
                            <span className="text-xl font-semibold text-accent-crimson">
                              {candidate.name.charAt(0)}
                            </span>
                          </div>
                          {idx < 3 && (
                            <div className="absolute -top-1 -right-1 w-6 h-6 bg-status-medium rounded-full flex items-center justify-center">
                              <Award size={14} className="text-primary-black" />
                            </div>
                          )}
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-lg">{candidate.name}</h4>
                          <p className="text-sm text-neutral-mediumGray flex items-center">
                            <Building size={14} className="mr-1" />
                            {candidate.collegeName}
                          </p>
                          <p className="text-xs text-neutral-mediumGray mt-1">
                            Last active: {candidate.lastActive.toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button className="btn-secondary py-2 px-4">
                          View Profile
                        </button>
                        <button className="btn-primary py-2 px-4">
                          <Star size={16} className="inline mr-1" />
                          Shortlist
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      <div className="text-center p-3 bg-neutral-darkGray/50 rounded-lg">
                        <div className="text-2xl font-bold text-accent-crimson mb-1">
                          {candidate.employabilityScore}
                        </div>
                        <div className="text-xs text-neutral-mediumGray">Employability</div>
                      </div>

                      <div className="text-center p-3 bg-neutral-darkGray/50 rounded-lg">
                        <div className="text-2xl font-bold text-status-high mb-1">
                          {candidate.skillMatch}%
                        </div>
                        <div className="text-xs text-neutral-mediumGray">Skill Match</div>
                      </div>

                      <div className="text-center p-3 bg-neutral-darkGray/50 rounded-lg">
                        <div className="text-2xl font-bold mb-1">
                          {candidate.consistencyScore}
                        </div>
                        <div className="text-xs text-neutral-mediumGray">Consistency</div>
                      </div>

                      <div className="text-center p-3 bg-neutral-darkGray/50 rounded-lg">
                        <div className="text-2xl font-bold mb-1">
                          {candidate.learningVelocity}
                        </div>
                        <div className="text-xs text-neutral-mediumGray">Velocity</div>
                      </div>

                      <div className="text-center p-3 bg-neutral-darkGray/50 rounded-lg">
                        <div className="text-2xl font-bold mb-1">
                          {candidate.executionQuality}
                        </div>
                        <div className="text-xs text-neutral-mediumGray">Execution</div>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h5 className="text-sm font-semibold mb-2">Employability Signals</h5>
                      <div className="space-y-2">
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-neutral-mediumGray">Overall Employability</span>
                            <span>{candidate.employabilityScore}%</span>
                          </div>
                          <ProgressBar value={candidate.employabilityScore} height="sm" color="red" />
                        </div>
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span className="text-neutral-mediumGray">Consistency Score</span>
                            <span>{candidate.consistencyScore}%</span>
                          </div>
                          <ProgressBar value={candidate.consistencyScore} height="sm" color="green" />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Trust Notice */}
            <motion.div variants={itemVariants} className="bg-accent-crimson/10 border border-accent-crimson/30 rounded-xl p-6">
              <h4 className="font-semibold mb-2 text-accent-crimson flex items-center">
                <CheckCircle size={20} className="mr-2" />
                Why Trust SkillFi Signals
              </h4>
              <p className="text-sm text-neutral-lightGray">
                Unlike resumes and CGPAs, SkillFi provides <strong>time-based employability signals</strong> verified by colleges. 
                You see <strong>consistency</strong>, <strong>learning velocity</strong>, and <strong>execution quality</strong>—not self-reported achievements. 
                Every candidate is college-verified, reducing hiring risk significantly.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
