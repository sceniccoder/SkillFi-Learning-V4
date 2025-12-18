'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { CheckCircle, XCircle, Clock, Mail, Phone, User, GraduationCap, FileText, AlertCircle, Eye } from 'lucide-react';

interface VerificationRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  student_id: string;
  branch: string;
  year: number;
  cgpa: number;
  status: 'pending' | 'verified' | 'rejected';
  submitted_at: string;
  documents: {
    id_proof: boolean;
    enrollment: boolean;
    marksheet: boolean;
  };
}

const MOCK_REQUESTS: VerificationRequest[] = [
  {
    id: '1',
    name: 'Rahul Kumar',
    email: 'rahul.kumar@dtu.ac.in',
    phone: '+91 98765 43210',
    student_id: 'DTU2021001',
    branch: 'Computer Science',
    year: 3,
    cgpa: 8.7,
    status: 'pending',
    submitted_at: '2024-12-15T10:30:00Z',
    documents: { id_proof: true, enrollment: true, marksheet: true }
  },
  {
    id: '2',
    name: 'Ananya Singh',
    email: 'ananya.singh@dtu.ac.in',
    phone: '+91 98765 43211',
    student_id: 'DTU2021002',
    branch: 'Information Technology',
    year: 2,
    cgpa: 9.2,
    status: 'pending',
    submitted_at: '2024-12-15T09:15:00Z',
    documents: { id_proof: true, enrollment: true, marksheet: false }
  },
  {
    id: '3',
    name: 'Vikram Patel',
    email: 'vikram.patel@dtu.ac.in',
    phone: '+91 98765 43212',
    student_id: 'DTU2021003',
    branch: 'Electronics',
    year: 4,
    cgpa: 8.5,
    status: 'verified',
    submitted_at: '2024-12-14T14:20:00Z',
    documents: { id_proof: true, enrollment: true, marksheet: true }
  },
  {
    id: '4',
    name: 'Priya Sharma',
    email: 'priya.sharma@dtu.ac.in',
    phone: '+91 98765 43213',
    student_id: 'DTU2021004',
    branch: 'Computer Science',
    year: 3,
    cgpa: 8.9,
    status: 'rejected',
    submitted_at: '2024-12-14T11:45:00Z',
    documents: { id_proof: true, enrollment: false, marksheet: true }
  },
  {
    id: '5',
    name: 'Arjun Mehta',
    email: 'arjun.mehta@dtu.ac.in',
    phone: '+91 98765 43214',
    student_id: 'DTU2021005',
    branch: 'Mechanical',
    year: 3,
    cgpa: 8.3,
    status: 'pending',
    submitted_at: '2024-12-15T08:00:00Z',
    documents: { id_proof: true, enrollment: true, marksheet: true }
  }
];

export default function VerificationPage() {
  const [requests, setRequests] = useState<VerificationRequest[]>(MOCK_REQUESTS);
  const [filter, setFilter] = useState<'all' | 'pending' | 'verified' | 'rejected'>('pending');
  const [selectedRequest, setSelectedRequest] = useState<VerificationRequest | null>(null);

  const handleVerify = (id: string) => {
    setRequests(requests.map(req =>
      req.id === id ? { ...req, status: 'verified' as const } : req
    ));
    alert('Student verified successfully!');
    setSelectedRequest(null);
  };

  const handleReject = (id: string) => {
    const reason = prompt('Enter reason for rejection:');
    if (reason) {
      setRequests(requests.map(req =>
        req.id === id ? { ...req, status: 'rejected' as const } : req
      ));
      alert('Student verification rejected.');
      setSelectedRequest(null);
    }
  };

  const filteredRequests = requests.filter(req =>
    filter === 'all' ? true : req.status === filter
  );

  const pendingCount = requests.filter(r => r.status === 'pending').length;
  const verifiedCount = requests.filter(r => r.status === 'verified').length;
  const rejectedCount = requests.filter(r => r.status === 'rejected').length;

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Dr. Rajesh Kumar" userEmail="placement@dtu.ac.in" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Student Verification</h1>
            <p className="text-neutral-mediumGray">
              Review and verify student registration requests
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="card">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-neutral-mediumGray">Pending</h3>
                <Clock className="text-yellow-500" size={20} />
              </div>
              <p className="text-3xl font-bold">{pendingCount}</p>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-neutral-mediumGray">Verified</h3>
                <CheckCircle className="text-green-500" size={20} />
              </div>
              <p className="text-3xl font-bold">{verifiedCount}</p>
            </div>

            <div className="card">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-neutral-mediumGray">Rejected</h3>
                <XCircle className="text-red-500" size={20} />
              </div>
              <p className="text-3xl font-bold">{rejectedCount}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="flex space-x-4 mb-6 border-b border-neutral-mediumGray/20">
            {(['all', 'pending', 'verified', 'rejected'] as const).map((tab) => (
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

          {/* Requests List */}
          <div className="space-y-4">
            {filteredRequests.map((request) => (
              <div key={request.id} className="card hover:border-accent-crimson/50 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-accent-crimson/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-xl font-bold text-accent-crimson">
                        {request.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-bold">{request.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          request.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                          request.status === 'verified' ? 'bg-green-500/20 text-green-500' :
                          'bg-red-500/20 text-red-500'
                        }`}>
                          {request.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm text-neutral-mediumGray mb-3">
                        <div className="flex items-center space-x-2">
                          <User size={14} />
                          <span>{request.student_id}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Mail size={14} />
                          <span>{request.email}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <GraduationCap size={14} />
                          <span>{request.branch}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span>CGPA: {request.cgpa}</span>
                        </div>
                      </div>

                      {/* Documents Status */}
                      <div className="flex items-center space-x-4 text-sm">
                        <div className={`flex items-center space-x-1 ${request.documents.id_proof ? 'text-green-500' : 'text-red-500'}`}>
                          {request.documents.id_proof ? <CheckCircle size={14} /> : <XCircle size={14} />}
                          <span>ID Proof</span>
                        </div>
                        <div className={`flex items-center space-x-1 ${request.documents.enrollment ? 'text-green-500' : 'text-red-500'}`}>
                          {request.documents.enrollment ? <CheckCircle size={14} /> : <XCircle size={14} />}
                          <span>Enrollment</span>
                        </div>
                        <div className={`flex items-center space-x-1 ${request.documents.marksheet ? 'text-green-500' : 'text-red-500'}`}>
                          {request.documents.marksheet ? <CheckCircle size={14} /> : <XCircle size={14} />}
                          <span>Marksheet</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 ml-4">
                    <button
                      onClick={() => setSelectedRequest(request)}
                      className="btn-secondary text-sm py-2 px-4 flex items-center space-x-1"
                    >
                      <Eye size={14} />
                      <span>Review</span>
                    </button>
                    {request.status === 'pending' && (
                      <>
                        <button
                          onClick={() => handleVerify(request.id)}
                          className="bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        >
                          Verify
                        </button>
                        <button
                          onClick={() => handleReject(request.id)}
                          className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredRequests.length === 0 && (
            <div className="card text-center py-12">
              <AlertCircle className="mx-auto mb-4 text-neutral-mediumGray" size={48} />
              <h3 className="text-xl font-bold mb-2">No Requests Found</h3>
              <p className="text-neutral-mediumGray">
                No {filter !== 'all' ? filter : ''} verification requests at this time
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Detail Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl max-w-2xl w-full">
            <div className="p-6 border-b border-neutral-mediumGray/20">
              <h2 className="text-2xl font-bold">Verification Details</h2>
            </div>

            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Name</label>
                  <p className="font-semibold">{selectedRequest.name}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Student ID</label>
                  <p className="font-semibold">{selectedRequest.student_id}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Email</label>
                  <p className="font-semibold">{selectedRequest.email}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Phone</label>
                  <p className="font-semibold">{selectedRequest.phone}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Branch</label>
                  <p className="font-semibold">{selectedRequest.branch}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Year</label>
                  <p className="font-semibold">{selectedRequest.year}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">CGPA</label>
                  <p className="font-semibold">{selectedRequest.cgpa}</p>
                </div>
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Status</label>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    selectedRequest.status === 'pending' ? 'bg-yellow-500/20 text-yellow-500' :
                    selectedRequest.status === 'verified' ? 'bg-green-500/20 text-green-500' :
                    'bg-red-500/20 text-red-500'
                  }`}>
                    {selectedRequest.status}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-3">Documents Submitted</h3>
                <div className="space-y-2">
                  {Object.entries(selectedRequest.documents).map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between bg-neutral-charcoal rounded-lg p-3">
                      <span className="capitalize">{key.replace('_', ' ')}</span>
                      {value ? (
                        <CheckCircle className="text-green-500" size={20} />
                      ) : (
                        <XCircle className="text-red-500" size={20} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-neutral-mediumGray/20 flex space-x-3">
              <button
                onClick={() => setSelectedRequest(null)}
                className="flex-1 btn-secondary"
              >
                Close
              </button>
              {selectedRequest.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleReject(selectedRequest.id)}
                    className="flex-1 bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleVerify(selectedRequest.id)}
                    className="flex-1 bg-green-500/20 text-green-500 hover:bg-green-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Verify
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
