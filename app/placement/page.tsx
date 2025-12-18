'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { 
  Users, 
  TrendingUp, 
  Shield, 
  Briefcase,
  CheckCircle,
  XCircle,
  Clock,
  Eye,
  BarChart3,
  Plus,
  MessageCircle,
  Brain,
} from 'lucide-react';
import { CircularProgress, ProgressBar } from '@/components/ui/ProgressBar';
import { mockPlacementCell, mockCollegeAnalytics } from '@/lib/mockData';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

export default function PlacementDashboard() {
  const placementCell = mockPlacementCell;
  const analytics = mockCollegeAnalytics;

  const [verificationFilter, setVerificationFilter] = useState<'all' | 'pending' | 'verified'>('all');

  // Mock verification requests
  const mockVerifications = [
    { id: '1', name: 'Rahul Kumar', email: 'rahul.k@university.edu', status: 'pending', date: '2024-12-15' },
    { id: '2', name: 'Ananya Singh', email: 'ananya.s@university.edu', status: 'pending', date: '2024-12-15' },
    { id: '3', name: 'Vikram Patel', email: 'vikram.p@university.edu', status: 'verified', date: '2024-12-14' },
    { id: '4', name: 'Neha Sharma', email: 'neha.s@university.edu', status: 'pending', date: '2024-12-14' },
  ];

  const engagementData = [
    { name: 'Mon', students: 840 },
    { name: 'Tue', students: 920 },
    { name: 'Wed', students: 1050 },
    { name: 'Thu', students: 1100 },
    { name: 'Fri', students: 980 },
    { name: 'Sat', students: 650 },
    { name: 'Sun', students: 720 },
  ];

  const visibilityDistribution = [
    { name: 'High', value: 520, color: '#22C55E' },
    { name: 'Medium', value: 480, color: '#F59E0B' },
    { name: 'Low', value: 180, color: '#EF4444' },
  ];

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
        role="placement_cell" 
        userName={placementCell.name} 
        userEmail={placementCell.email}
      />

      <main className="flex-1 overflow-y-auto minimal-scrollbar">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="dashboard-header">
              Placement Cell Dashboard
            </h1>
            <p className="text-neutral-mediumGray">
              {placementCell.collegeName} — Manage student verification, talent pools, and recruiter engagement
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {/* Key Metrics */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Verified Students
                    </h3>
                  </div>
                  <Shield className="text-status-high" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{placementCell.verifiedStudents.toLocaleString()}</div>
                  <p className="text-xs text-status-high">
                    +42 this week
                  </p>
                </div>
                
                <ProgressBar value={85} height="sm" color="green" />
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Active Students
                    </h3>
                  </div>
                  <Users className="text-accent-crimson" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{analytics.activeStudents.toLocaleString()}</div>
                  <p className="text-xs text-neutral-mediumGray">
                    {analytics.weeklyActivity}% weekly activity rate
                  </p>
                </div>
                
                <ProgressBar value={analytics.weeklyActivity} height="sm" color="red" />
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Talent Pools
                    </h3>
                  </div>
                  <TrendingUp className="text-status-medium" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{placementCell.activePools}</div>
                  <p className="text-xs text-neutral-mediumGray">
                    Across multiple domains
                  </p>
                </div>
                
                <button className="btn-secondary w-full text-sm py-2">
                  <Plus size={16} className="inline mr-1" />
                  Create New Pool
                </button>
              </div>

              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Recruiter Engagement
                    </h3>
                  </div>
                  <Briefcase className="text-accent-crimson" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{placementCell.totalRecruiters}</div>
                  <p className="text-xs text-status-high">
                    {analytics.recruiterEngagement}% engagement rate
                  </p>
                </div>
                
                <ProgressBar value={analytics.recruiterEngagement} height="sm" color="green" />
              </div>
            </motion.div>

            {/* College Analytics Overview */}
            <motion.div variants={itemVariants} className="card">
              <h3 className="section-title">College-wide Employability Analytics</h3>
              <p className="text-sm text-neutral-mediumGray mb-6">
                Average employability score and distribution across all verified students
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center justify-center mb-4">
                    <CircularProgress value={analytics.averageEmployability} size={160} />
                  </div>
                  <div className="text-center">
                    <h4 className="text-lg font-semibold mb-1">Average Employability</h4>
                    <p className="text-sm text-neutral-mediumGray">
                      +6 points from last semester
                    </p>
                  </div>
                </div>

                <div>
                  <h4 className="text-lg font-semibold mb-4">Visibility Distribution</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={visibilityDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {visibilityDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#1A1A1A', 
                          border: '1px solid #C1121F',
                          borderRadius: '8px',
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-6 mt-4">
                    {visibilityDistribution.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-sm">{item.name}: {item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Weekly Student Engagement */}
            <motion.div variants={itemVariants} className="card">
              <h3 className="section-title">Weekly Student Engagement</h3>
              <p className="text-sm text-neutral-mediumGray mb-6">
                Daily active students over the past week
              </p>
              
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                  <XAxis dataKey="name" stroke="#808080" />
                  <YAxis stroke="#808080" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1A1A1A', 
                      border: '1px solid #C1121F',
                      borderRadius: '8px',
                    }}
                  />
                  <Bar dataKey="students" fill="#C1121F" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Non-Technical Training Insights */}
            <motion.div variants={itemVariants}>
              {/* Aptitude Training Insights */}
              <div className="card bg-gradient-to-br from-accent-crimson/10 to-transparent border-accent-crimson/30">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="section-title mb-2 flex items-center space-x-2">
                      <Brain className="text-accent-crimson" size={24} />
                      <span>Aptitude Training</span>
                    </h3>
                    <p className="text-sm text-neutral-mediumGray">
                      Performance metrics and mock test scores
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-primary-black rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent-crimson">742</p>
                    <p className="text-xs text-neutral-mediumGray mt-1">Active Learners</p>
                  </div>
                  <div className="bg-primary-black rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent-crimson">76%</p>
                    <p className="text-xs text-neutral-mediumGray mt-1">Avg Score</p>
                  </div>
                  <div className="bg-primary-black rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-green-500">489</p>
                    <p className="text-xs text-neutral-mediumGray mt-1">Tests Taken</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-neutral-mediumGray">Quantitative Aptitude</span>
                      <span className="font-semibold">78% avg</span>
                    </div>
                    <ProgressBar value={78} height="sm" color="red" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-neutral-mediumGray">Logical Reasoning</span>
                      <span className="font-semibold">82% avg</span>
                    </div>
                    <ProgressBar value={82} height="sm" color="red" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-neutral-mediumGray">Verbal Ability</span>
                      <span className="font-semibold">74% avg</span>
                    </div>
                    <ProgressBar value={74} height="sm" color="red" />
                  </div>
                </div>

                <button className="btn-secondary w-full text-sm">
                  View Mock Test Reports
                </button>
              </div>
            </motion.div>

            {/* Pool Performance */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="section-title mb-0">Talent Pool Performance</h3>
                <button className="text-sm text-accent-crimson hover:underline">View All Pools</button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-neutral-mediumGray/20">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-mediumGray">Pool Name</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-mediumGray">Students</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-mediumGray">Avg Employability</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-mediumGray">Recruiter Views</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-neutral-mediumGray">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {analytics.poolPerformance.map((pool, idx) => (
                      <tr key={idx} className="border-b border-neutral-mediumGray/20 hover:bg-neutral-darkGray/50">
                        <td className="py-4 px-4 font-medium">{pool.poolName}</td>
                        <td className="py-4 px-4">{pool.students}</td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold">{pool.avgEmployability}</span>
                            <ProgressBar value={pool.avgEmployability} height="sm" color="green" />
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <Eye size={16} className="text-neutral-mediumGray" />
                            {pool.recruiterViews.toLocaleString()}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className="status-badge-high">Active</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Student Verification Queue */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="section-title mb-0">Student Verification Queue</h3>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setVerificationFilter('all')}
                    className={`px-3 py-1 rounded text-sm ${verificationFilter === 'all' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray'}`}
                  >
                    All
                  </button>
                  <button 
                    onClick={() => setVerificationFilter('pending')}
                    className={`px-3 py-1 rounded text-sm ${verificationFilter === 'pending' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray'}`}
                  >
                    Pending
                  </button>
                  <button 
                    onClick={() => setVerificationFilter('verified')}
                    className={`px-3 py-1 rounded text-sm ${verificationFilter === 'verified' ? 'bg-accent-crimson text-white' : 'text-neutral-mediumGray'}`}
                  >
                    Verified
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {mockVerifications
                  .filter(v => verificationFilter === 'all' || v.status === verificationFilter)
                  .map((verification) => (
                    <div key={verification.id} className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-neutral-mediumGray/20">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-accent-crimson/20 rounded-full flex items-center justify-center">
                          <span className="text-lg font-semibold text-accent-crimson">
                            {verification.name.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-semibold">{verification.name}</h4>
                          <p className="text-sm text-neutral-mediumGray">{verification.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-xs text-neutral-mediumGray">Requested</p>
                          <p className="text-sm">{new Date(verification.date).toLocaleDateString()}</p>
                        </div>

                        {verification.status === 'pending' ? (
                          <div className="flex gap-2">
                            <button className="p-2 bg-status-high/20 text-status-high rounded-lg hover:bg-status-high/30 transition-all">
                              <CheckCircle size={20} />
                            </button>
                            <button className="p-2 bg-status-low/20 text-status-low rounded-lg hover:bg-status-low/30 transition-all">
                              <XCircle size={20} />
                            </button>
                          </div>
                        ) : (
                          <span className="status-badge-high">Verified</span>
                        )}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>

            {/* Trust Notice */}
            <motion.div variants={itemVariants} className="bg-accent-crimson/10 border border-accent-crimson/30 rounded-xl p-6">
              <h4 className="font-semibold mb-2 text-accent-crimson flex items-center">
                <Shield size={20} className="mr-2" />
                Your Role as a Trust Anchor
              </h4>
              <p className="text-sm text-neutral-lightGray">
                As a placement cell administrator, you serve as the <strong>trust anchor</strong> for your institution. 
                Your student verifications enable recruiters to confidently engage with your talent pools. 
                Maintain high verification standards to preserve institutional credibility and student opportunities.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
