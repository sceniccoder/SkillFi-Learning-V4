'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import {
  TrendingUp,
  Users,
  Award,
  Target,
  Calendar,
  Briefcase,
  LineChart,
  PieChart,
  BarChart3,
  Download
} from 'lucide-react';

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Mock data for analytics
  const overallStats = {
    totalStudents: 1247,
    activeStudents: 892,
    avgEmployability: 78,
    totalPlacements: 156,
    placementRate: 67,
    topCompanies: 24
  };

  const placementTrends = [
    { month: 'Jul', placements: 18 },
    { month: 'Aug', placements: 24 },
    { month: 'Sep', placements: 31 },
    { month: 'Oct', placements: 28 },
    { month: 'Nov', placements: 32 },
    { month: 'Dec', placements: 23 }
  ];

  const skillDemand = [
    { skill: 'JavaScript', count: 245, trend: '+12%' },
    { skill: 'Python', count: 198, trend: '+8%' },
    { skill: 'React', count: 187, trend: '+15%' },
    { skill: 'Java', count: 156, trend: '+5%' },
    { skill: 'AWS', count: 143, trend: '+18%' },
    { skill: 'Node.js', count: 134, trend: '+10%' },
    { skill: 'Machine Learning', count: 121, trend: '+22%' },
    { skill: 'Docker', count: 98, trend: '+14%' }
  ];

  const branchWise = [
    { branch: 'Computer Science', students: 456, avgEmployability: 82, placed: 98 },
    { branch: 'IT', students: 342, avgEmployability: 79, placed: 76 },
    { branch: 'Electronics', students: 234, avgEmployability: 74, placed: 52 },
    { branch: 'Mechanical', students: 215, avgEmployability: 71, placed: 48 }
  ];

  const topRecruiters = [
    { name: 'Google', offers: 12, avgPackage: '₹45 LPA' },
    { name: 'Microsoft', offers: 10, avgPackage: '₹42 LPA' },
    { name: 'Amazon', offers: 15, avgPackage: '₹38 LPA' },
    { name: 'Meta', offers: 8, avgPackage: '₹40 LPA' },
    { name: 'Flipkart', offers: 18, avgPackage: '₹28 LPA' }
  ];

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Dr. Rajesh Kumar" userEmail="placement@dtu.ac.in" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Analytics Dashboard</h1>
              <p className="text-neutral-mediumGray">
                Comprehensive insights into placement trends and student performance
              </p>
            </div>
            <div className="flex items-center space-x-4">
              {/* Time Range Filter */}
              <div className="flex bg-neutral-darkGray rounded-lg p-1">
                {(['week', 'month', 'year'] as const).map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-4 py-2 rounded-lg capitalize font-medium transition-all ${
                      timeRange === range
                        ? 'bg-accent-crimson text-white'
                        : 'text-neutral-mediumGray hover:text-white'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
              <button className="btn-primary flex items-center space-x-2">
                <Download size={18} />
                <span>Export Report</span>
              </button>
            </div>
          </div>

          {/* Overall Stats */}
          <div className="grid grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-blue-500" size={24} />
              <p className="text-2xl font-bold">{overallStats.totalStudents}</p>
              <p className="text-xs text-neutral-mediumGray">Total Students</p>
            </div>
            <div className="card text-center">
              <TrendingUp className="mx-auto mb-2 text-green-500" size={24} />
              <p className="text-2xl font-bold">{overallStats.activeStudents}</p>
              <p className="text-xs text-neutral-mediumGray">Active Students</p>
            </div>
            <div className="card text-center">
              <Award className="mx-auto mb-2 text-accent-crimson" size={24} />
              <p className="text-2xl font-bold">{overallStats.avgEmployability}</p>
              <p className="text-xs text-neutral-mediumGray">Avg Score</p>
            </div>
            <div className="card text-center">
              <Target className="mx-auto mb-2 text-purple-500" size={24} />
              <p className="text-2xl font-bold">{overallStats.totalPlacements}</p>
              <p className="text-xs text-neutral-mediumGray">Placements</p>
            </div>
            <div className="card text-center">
              <PieChart className="mx-auto mb-2 text-yellow-500" size={24} />
              <p className="text-2xl font-bold">{overallStats.placementRate}%</p>
              <p className="text-xs text-neutral-mediumGray">Placement Rate</p>
            </div>
            <div className="card text-center">
              <Briefcase className="mx-auto mb-2 text-orange-500" size={24} />
              <p className="text-2xl font-bold">{overallStats.topCompanies}</p>
              <p className="text-xs text-neutral-mediumGray">Companies</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Placement Trends */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center space-x-2">
                  <LineChart className="text-accent-crimson" size={24} />
                  <span>Placement Trends</span>
                </h3>
              </div>
              <div className="space-y-3">
                {placementTrends.map((item, idx) => (
                  <div key={item.month} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <span className="text-neutral-mediumGray font-medium w-12">{item.month}</span>
                      <div className="flex-1 h-8 bg-neutral-charcoal rounded-lg overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-accent-crimson to-red-600 flex items-center justify-end pr-3"
                          style={{ width: `${(item.placements / 35) * 100}%` }}
                        >
                          <span className="text-xs font-bold">{item.placements}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skill Demand */}
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center space-x-2">
                  <BarChart3 className="text-accent-crimson" size={24} />
                  <span>In-Demand Skills</span>
                </h3>
              </div>
              <div className="space-y-3">
                {skillDemand.map((item) => (
                  <div key={item.skill} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{item.skill}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-neutral-mediumGray">{item.count}</span>
                          <span className="text-xs text-green-500 font-semibold">{item.trend}</span>
                        </div>
                      </div>
                      <div className="h-2 bg-neutral-charcoal rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-accent-crimson to-red-600"
                          style={{ width: `${(item.count / 250) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Branch-wise Analysis */}
          <div className="card mb-8">
            <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <Target className="text-accent-crimson" size={24} />
              <span>Branch-wise Performance</span>
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-mediumGray/20">
                    <th className="text-left py-3 px-4 text-neutral-mediumGray font-semibold">Branch</th>
                    <th className="text-center py-3 px-4 text-neutral-mediumGray font-semibold">Students</th>
                    <th className="text-center py-3 px-4 text-neutral-mediumGray font-semibold">Avg Score</th>
                    <th className="text-center py-3 px-4 text-neutral-mediumGray font-semibold">Placed</th>
                    <th className="text-center py-3 px-4 text-neutral-mediumGray font-semibold">Placement %</th>
                  </tr>
                </thead>
                <tbody>
                  {branchWise.map((branch) => (
                    <tr key={branch.branch} className="border-b border-neutral-mediumGray/10 hover:bg-neutral-charcoal/50">
                      <td className="py-4 px-4 font-medium">{branch.branch}</td>
                      <td className="py-4 px-4 text-center">{branch.students}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="px-3 py-1 bg-accent-crimson/20 text-accent-crimson rounded-lg font-semibold">
                          {branch.avgEmployability}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">{branch.placed}</td>
                      <td className="py-4 px-4 text-center">
                        <span className="font-semibold text-green-500">
                          {Math.round((branch.placed / branch.students) * 100)}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Top Recruiters */}
          <div className="card">
            <h3 className="text-xl font-bold mb-6 flex items-center space-x-2">
              <Briefcase className="text-accent-crimson" size={24} />
              <span>Top Recruiters</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              {topRecruiters.map((recruiter, idx) => (
                <div key={recruiter.name} className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <div className="w-12 h-12 bg-accent-crimson/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                    <span className="text-xl font-bold text-accent-crimson">#{idx + 1}</span>
                  </div>
                  <h4 className="font-bold mb-1">{recruiter.name}</h4>
                  <p className="text-2xl font-bold text-accent-crimson mb-1">{recruiter.offers}</p>
                  <p className="text-xs text-neutral-mediumGray">Offers</p>
                  <p className="text-sm font-semibold text-green-500 mt-2">{recruiter.avgPackage}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
