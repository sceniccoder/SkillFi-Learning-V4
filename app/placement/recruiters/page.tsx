'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import {
  Building2,
  Mail,
  Phone,
  Calendar,
  Users,
  Briefcase,
  TrendingUp,
  Plus,
  Eye,
  Edit,
  Trash2,
  ExternalLink,
  MapPin
} from 'lucide-react';

interface Recruiter {
  id: string;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  location: string;
  industry: string;
  activePositions: number;
  totalHires: number;
  lastEngagement: string;
  status: 'active' | 'inactive' | 'pending';
  website?: string;
}

const MOCK_RECRUITERS: Recruiter[] = [
  {
    id: '1',
    companyName: 'Google India',
    contactPerson: 'Amit Sharma',
    email: 'amit.sharma@google.com',
    phone: '+91 98765 43210',
    location: 'Bangalore, India',
    industry: 'Technology',
    activePositions: 5,
    totalHires: 12,
    lastEngagement: '2024-12-14',
    status: 'active',
    website: 'https://careers.google.com'
  },
  {
    id: '2',
    companyName: 'Microsoft',
    contactPerson: 'Priya Reddy',
    email: 'priya.reddy@microsoft.com',
    phone: '+91 98765 43211',
    location: 'Hyderabad, India',
    industry: 'Technology',
    activePositions: 8,
    totalHires: 10,
    lastEngagement: '2024-12-13',
    status: 'active',
    website: 'https://careers.microsoft.com'
  },
  {
    id: '3',
    companyName: 'Amazon',
    contactPerson: 'Rahul Singh',
    email: 'rahul.singh@amazon.com',
    phone: '+91 98765 43212',
    location: 'Mumbai, India',
    industry: 'E-commerce',
    activePositions: 12,
    totalHires: 15,
    lastEngagement: '2024-12-12',
    status: 'active',
    website: 'https://www.amazon.jobs'
  },
  {
    id: '4',
    companyName: 'Flipkart',
    contactPerson: 'Sneha Patel',
    email: 'sneha.patel@flipkart.com',
    phone: '+91 98765 43213',
    location: 'Bangalore, India',
    industry: 'E-commerce',
    activePositions: 6,
    totalHires: 18,
    lastEngagement: '2024-12-10',
    status: 'active'
  },
  {
    id: '5',
    companyName: 'Infosys',
    contactPerson: 'Vikram Kumar',
    email: 'vikram.kumar@infosys.com',
    phone: '+91 98765 43214',
    location: 'Pune, India',
    industry: 'IT Services',
    activePositions: 0,
    totalHires: 8,
    lastEngagement: '2024-11-15',
    status: 'inactive'
  },
  {
    id: '6',
    companyName: 'TCS',
    contactPerson: 'Ananya Gupta',
    email: 'ananya.gupta@tcs.com',
    phone: '+91 98765 43215',
    location: 'Delhi, India',
    industry: 'IT Services',
    activePositions: 3,
    totalHires: 0,
    lastEngagement: '2024-12-15',
    status: 'pending'
  }
];

export default function RecruitersPage() {
  const [recruiters, setRecruiters] = useState<Recruiter[]>(MOCK_RECRUITERS);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive' | 'pending'>('all');
  const [selectedRecruiter, setSelectedRecruiter] = useState<Recruiter | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredRecruiters = recruiters.filter(r =>
    filter === 'all' ? true : r.status === filter
  );

  const activeCount = recruiters.filter(r => r.status === 'active').length;
  const totalPositions = recruiters.reduce((sum, r) => sum + r.activePositions, 0);
  const totalHires = recruiters.reduce((sum, r) => sum + r.totalHires, 0);

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to remove this recruiter?')) {
      setRecruiters(recruiters.filter(r => r.id !== id));
      alert('Recruiter removed successfully!');
    }
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Dr. Rajesh Kumar" userEmail="placement@dtu.ac.in" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">Recruiters</h1>
              <p className="text-neutral-mediumGray">
                Manage company partnerships and recruitment relationships
              </p>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="btn-primary flex items-center space-x-2"
            >
              <Plus size={18} />
              <span>Add Recruiter</span>
            </button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="card text-center">
              <Building2 className="mx-auto mb-2 text-accent-crimson" size={28} />
              <p className="text-3xl font-bold">{recruiters.length}</p>
              <p className="text-sm text-neutral-mediumGray">Total Recruiters</p>
            </div>
            <div className="card text-center">
              <TrendingUp className="mx-auto mb-2 text-green-500" size={28} />
              <p className="text-3xl font-bold">{activeCount}</p>
              <p className="text-sm text-neutral-mediumGray">Active Recruiters</p>
            </div>
            <div className="card text-center">
              <Briefcase className="mx-auto mb-2 text-blue-500" size={28} />
              <p className="text-3xl font-bold">{totalPositions}</p>
              <p className="text-sm text-neutral-mediumGray">Open Positions</p>
            </div>
            <div className="card text-center">
              <Users className="mx-auto mb-2 text-purple-500" size={28} />
              <p className="text-3xl font-bold">{totalHires}</p>
              <p className="text-sm text-neutral-mediumGray">Total Hires</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex space-x-4 mb-6 border-b border-neutral-mediumGray/20">
            {(['all', 'active', 'inactive', 'pending'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-3 font-semibold capitalize transition-colors ${
                  filter === tab
                    ? 'border-b-2 border-accent-crimson text-accent-crimson'
                    : 'text-neutral-mediumGray hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Recruiters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredRecruiters.map((recruiter) => (
              <div key={recruiter.id} className="card hover:border-accent-crimson/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-14 h-14 bg-accent-crimson/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Building2 className="text-accent-crimson" size={28} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="text-xl font-bold">{recruiter.companyName}</h3>
                        {recruiter.website && (
                          <a
                            href={recruiter.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-crimson hover:text-red-400"
                          >
                            <ExternalLink size={16} />
                          </a>
                        )}
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          recruiter.status === 'active' ? 'bg-green-500/20 text-green-500' :
                          recruiter.status === 'inactive' ? 'bg-gray-500/20 text-gray-500' :
                          'bg-yellow-500/20 text-yellow-500'
                        }`}>
                          {recruiter.status}
                        </span>
                        <span className="text-sm text-neutral-mediumGray">{recruiter.industry}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm text-neutral-mediumGray">
                  <div className="flex items-center space-x-2">
                    <Users size={14} />
                    <span>{recruiter.contactPerson}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail size={14} />
                    <span>{recruiter.email}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone size={14} />
                    <span>{recruiter.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin size={14} />
                    <span>{recruiter.location}</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-xl font-bold text-accent-crimson">{recruiter.activePositions}</p>
                    <p className="text-xs text-neutral-mediumGray">Positions</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-xl font-bold">{recruiter.totalHires}</p>
                    <p className="text-xs text-neutral-mediumGray">Hires</p>
                  </div>
                  <div className="bg-neutral-charcoal rounded-lg p-3 text-center">
                    <p className="text-xs text-neutral-mediumGray mb-1">Last Active</p>
                    <p className="text-xs font-semibold">
                      {new Date(recruiter.lastEngagement).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </p>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setSelectedRecruiter(recruiter)}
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
                    onClick={() => handleDelete(recruiter.id)}
                    className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredRecruiters.length === 0 && (
            <div className="card text-center py-12">
              <Building2 className="mx-auto mb-4 text-neutral-mediumGray" size={48} />
              <h3 className="text-xl font-bold mb-2">No Recruiters Found</h3>
              <p className="text-neutral-mediumGray mb-4">
                No {filter !== 'all' ? filter : ''} recruiters at this time
              </p>
              <button
                onClick={() => setShowAddModal(true)}
                className="btn-primary"
              >
                Add Recruiter
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-neutral-mediumGray/20">
              <h2 className="text-2xl font-bold">Add Recruiter</h2>
            </div>

            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Company Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Google India"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Industry</label>
                  <input
                    type="text"
                    placeholder="e.g., Technology"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Contact Person</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="email@company.com"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="City, Country"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">Website (Optional)</label>
                <input
                  type="url"
                  placeholder="https://company.com"
                  className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                />
              </div>
            </div>

            <div className="p-6 border-t border-neutral-mediumGray/20 flex space-x-3">
              <button
                onClick={() => setShowAddModal(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Recruiter added successfully!');
                  setShowAddModal(false);
                }}
                className="flex-1 btn-primary"
              >
                Add Recruiter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {selectedRecruiter && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-neutral-mediumGray/20">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{selectedRecruiter.companyName}</h2>
                {selectedRecruiter.website && (
                  <a
                    href={selectedRecruiter.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent-crimson hover:text-red-400 flex items-center space-x-1"
                  >
                    <span className="text-sm">Visit Website</span>
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Industry</label>
                  <p className="font-semibold">{selectedRecruiter.industry}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Status</label>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedRecruiter.status === 'active' ? 'bg-green-500/20 text-green-500' :
                    selectedRecruiter.status === 'inactive' ? 'bg-gray-500/20 text-gray-500' :
                    'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {selectedRecruiter.status}
                  </span>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Contact Person</label>
                  <p className="font-semibold">{selectedRecruiter.contactPerson}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Email</label>
                  <p className="font-semibold">{selectedRecruiter.email}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Phone</label>
                  <p className="font-semibold">{selectedRecruiter.phone}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Location</label>
                  <p className="font-semibold">{selectedRecruiter.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-accent-crimson">{selectedRecruiter.activePositions}</p>
                  <p className="text-sm text-neutral-mediumGray">Active Positions</p>
                </div>
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold">{selectedRecruiter.totalHires}</p>
                  <p className="text-sm text-neutral-mediumGray">Total Hires</p>
                </div>
                <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                  <p className="text-sm text-neutral-mediumGray mb-1">Last Engagement</p>
                  <p className="font-semibold">
                    {new Date(selectedRecruiter.lastEngagement).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-mediumGray/20">
              <button
                onClick={() => setSelectedRecruiter(null)}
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
