'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Users, Plus, Edit, Trash2, Eye, Award, TrendingUp, Target } from 'lucide-react';

interface TalentPool {
  id: string;
  name: string;
  description: string;
  criteria: {
    minCGPA: number;
    minEmployability: number;
    requiredSkills: string[];
  };
  studentCount: number;
  avgEmployability: number;
  createdAt: string;
  recruitersAccess: number;
}

const MOCK_POOLS: TalentPool[] = [
  {
    id: '1',
    name: 'Full Stack Developers',
    description: 'Students skilled in both frontend and backend development',
    criteria: {
      minCGPA: 7.5,
      minEmployability: 80,
      requiredSkills: ['JavaScript', 'React', 'Node.js', 'MongoDB']
    },
    studentCount: 45,
    avgEmployability: 87,
    createdAt: '2024-11-01',
    recruitersAccess: 12
  },
  {
    id: '2',
    name: 'Data Science & AI',
    description: 'Students with expertise in machine learning and data analytics',
    criteria: {
      minCGPA: 8.0,
      minEmployability: 85,
      requiredSkills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Science']
    },
    studentCount: 32,
    avgEmployability: 91,
    createdAt: '2024-10-15',
    recruitersAccess: 18
  },
  {
    id: '3',
    name: 'Cloud & DevOps Engineers',
    description: 'Students specialized in cloud platforms and DevOps practices',
    criteria: {
      minCGPA: 7.0,
      minEmployability: 75,
      requiredSkills: ['AWS', 'Docker', 'Kubernetes', 'CI/CD']
    },
    studentCount: 28,
    avgEmployability: 83,
    createdAt: '2024-11-20',
    recruitersAccess: 8
  },
  {
    id: '4',
    name: 'Mobile App Developers',
    description: 'Cross-platform and native mobile application developers',
    criteria: {
      minCGPA: 7.5,
      minEmployability: 80,
      requiredSkills: ['React Native', 'Flutter', 'Swift', 'Kotlin']
    },
    studentCount: 21,
    avgEmployability: 85,
    createdAt: '2024-12-01',
    recruitersAccess: 5
  }
];

export default function TalentPoolsPage() {
  const [pools, setPools] = useState<TalentPool[]>(MOCK_POOLS);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedPool, setSelectedPool] = useState<TalentPool | null>(null);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this talent pool?')) {
      setPools(pools.filter(p => p.id !== id));
      alert('Talent pool deleted successfully!');
    }
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Dr. Rajesh Kumar" userEmail="placement@dtu.ac.in" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Talent Pools</h1>
              <p className="text-neutral-mediumGray">
                Curated groups of students for targeted recruitment
              </p>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={18} />
              <span>Create Pool</span>
            </button>
          </div>

          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-accent-crimson" size={28} />
              <p className="text-3xl font-bold">{pools.length}</p>
              <p className="text-sm text-neutral-mediumGray">Active Pools</p>
            </div>
            <div className="card text-center">
              <Target className="mx-auto mb-2 text-green-500" size={28} />
              <p className="text-3xl font-bold">{pools.reduce((sum, p) => sum + p.studentCount, 0)}</p>
              <p className="text-sm text-neutral-mediumGray">Total Students</p>
            </div>
            <div className="card text-center">
              <TrendingUp className="mx-auto mb-2 text-blue-500" size={28} />
              <p className="text-3xl font-bold">
                {Math.round(pools.reduce((sum, p) => sum + p.avgEmployability, 0) / pools.length)}
              </p>
              <p className="text-sm text-neutral-mediumGray">Avg Employability</p>
            </div>
            <div className="card text-center">
              <Award className="mx-auto mb-2 text-yellow-500" size={28} />
              <p className="text-3xl font-bold">{pools.reduce((sum, p) => sum + p.recruitersAccess, 0)}</p>
              <p className="text-sm text-neutral-mediumGray">Recruiter Access</p>
            </div>
          </div>

          {/* Pools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pools.map((pool) => (
              <div key={pool.id} className="card hover:border-accent-crimson/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{pool.name}</h3>
                    <p className="text-sm text-neutral-mediumGray mb-4">{pool.description}</p>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{pool.studentCount}</p>
                    <p className="text-xs text-neutral-mediumGray">Students</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold text-accent-crimson">{pool.avgEmployability}</p>
                    <p className="text-xs text-neutral-mediumGray">Avg Score</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-2xl font-bold">{pool.recruitersAccess}</p>
                    <p className="text-xs text-neutral-mediumGray">Recruiters</p>
                  </div>
                </div>

                {/* Criteria */}
                <div className="mb-4 p-3 bg-neutral-charcoal rounded-lg">
                  <p className="text-sm font-semibold mb-2">Criteria</p>
                  <div className="space-y-1 text-xs text-neutral-mediumGray">
                    <p>• Min CGPA: {pool.criteria.minCGPA}</p>
                    <p>• Min Employability: {pool.criteria.minEmployability}%</p>
                    <p>• Skills: {pool.criteria.requiredSkills.join(', ')}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedPool(pool)}
                    className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center space-x-1"
                  >
                    <Eye size={14} />
                    <span>View</span>
                  </button>
                  <button
                    onClick={() => alert('Edit functionality coming soon')}
                    className="flex-1 btn-secondary text-sm py-2 flex items-center justify-center space-x-1"
                  >
                    <Edit size={14} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(pool.id)}
                    className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center space-x-1"
                  >
                    <Trash2 size={14} />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {pools.length === 0 && (
            <div className="card text-center py-12">
              <Users className="mx-auto mb-4 text-neutral-mediumGray" size={48} />
              <h3 className="text-xl font-bold mb-2">No Talent Pools</h3>
              <p className="text-neutral-mediumGray mb-4">
                Create your first talent pool to organize students
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary"
              >
                Create Pool
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-neutral-mediumGray/20">
              <h2 className="text-2xl font-bold">Create Talent Pool</h2>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Pool Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Full Stack Developers"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>

                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Description</label>
                  <textarea
                    rows={3}
                    placeholder="Describe the talent pool criteria and purpose"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Min CGPA</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="10"
                      placeholder="7.5"
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Min Employability</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      placeholder="80"
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Required Skills (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="JavaScript, React, Node.js"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-mediumGray/20 flex space-x-3">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Talent pool created successfully!');
                  setShowCreateModal(false);
                }}
                className="flex-1 btn-primary"
              >
                Create Pool
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {selectedPool && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-neutral-mediumGray/20">
              <h2 className="text-2xl font-bold">{selectedPool.name}</h2>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-1">Description</label>
                <p>{selectedPool.description}</p>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Students</label>
                  <p className="text-2xl font-bold">{selectedPool.studentCount}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Avg Score</label>
                  <p className="text-2xl font-bold text-accent-crimson">{selectedPool.avgEmployability}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Recruiters</label>
                  <p className="text-2xl font-bold">{selectedPool.recruitersAccess}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">Criteria</label>
                <div className="bg-neutral-charcoal rounded-lg p-4 space-y-2">
                  <p>• Minimum CGPA: <span className="font-semibold">{selectedPool.criteria.minCGPA}</span></p>
                  <p>• Minimum Employability: <span className="font-semibold">{selectedPool.criteria.minEmployability}%</span></p>
                  <div>
                    <p className="mb-2">• Required Skills:</p>
                    <div className="flex flex-wrap gap-2 ml-4">
                      {selectedPool.criteria.requiredSkills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-accent-crimson/20 text-accent-crimson rounded-lg text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-mediumGray mb-1">Created</label>
                <p>{new Date(selectedPool.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-mediumGray/20">
              <button
                onClick={() => setSelectedPool(null)}
                className="w-full btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
