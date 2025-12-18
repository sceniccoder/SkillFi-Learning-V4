'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { Users, Shield, TrendingUp, Calendar } from 'lucide-react';

interface StudentProfile {
  name: string;
  email: string;
}

interface TalentPool {
  id: string;
  name: string;
  description?: string;
  college_name: string;
  member_count: number;
  verified: boolean;
  joined_at?: string;
  avg_employability?: number;
}

export default function PoolsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [memberPools, setMemberPools] = useState<TalentPool[]>([]);
  const [availablePools, setAvailablePools] = useState<TalentPool[]>([]);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        apiClient.setToken(token);
      }
      const [profileRes, poolsRes] = await Promise.all([
        apiClient.getStudentProfile(),
        fetch('/api/student/pools', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }),
      ]) as any[];
      
      setProfile(profileRes.profile);
      
      if (poolsRes.ok) {
        const poolsData = await poolsRes.json();
        setMemberPools(poolsData.memberPools || []);
        setAvailablePools(poolsData.availablePools || []);
      }
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinPool = async (poolId: string) => {
    if (!confirm('Join this talent pool?')) return;
    
    setJoining(poolId);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/student/pools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ poolId }),
      });
      
      if (response.ok) {
        alert('Successfully joined the pool!');
        loadData(); // Reload to update the lists
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to join pool');
      }
    } catch (error) {
      console.error('Failed to join pool:', error);
      alert('Failed to join pool');
    } finally {
      setJoining(null);
    }
  };

  const handleLeavePool = async (poolId: string) => {
    if (!confirm('Leave this talent pool?')) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/student/pools?poolId=${poolId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        alert('Successfully left the pool');
        loadData(); // Reload to update the lists
      } else {
        const data = await response.json();
        alert(data.error || 'Failed to leave pool');
      }
    } catch (error) {
      console.error('Failed to leave pool:', error);
      alert('Failed to leave pool');
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-primary-black flex items-center justify-center">
        <div className="text-neutral-mediumGray">Loading...</div>
      </div>
    );
  }

  if (!user || !profile) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Talent Pools</h1>
            <p className="text-neutral-mediumGray">
              Join verified talent pools to increase your visibility to recruiters.
            </p>
          </div>

          {/* Info Card */}
          <div className="card bg-accent-crimson/10 border-accent-crimson/30 mb-8">
            <div className="flex items-start space-x-4">
              <Shield className="text-accent-crimson flex-shrink-0 mt-1" size={24} />
              <div>
                <h3 className="font-semibold mb-2">About Talent Pools</h3>
                <p className="text-sm text-neutral-mediumGray">
                  Talent pools are college-verified groups that showcase students with specific skills to recruiters. 
                  Being in a verified pool increases your visibility and makes it easier for companies to find you.
                </p>
              </div>
            </div>
          </div>

          {/* Your Pools */}
          {memberPools.length > 0 && (
            <div className="space-y-6 mb-12">
              <h2 className="text-2xl font-bold">Your Pools</h2>
              {memberPools.map((pool) => (
                <div key={pool.id} className="card hover:border-accent-crimson/50 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-16 h-16 bg-accent-crimson/20 rounded-lg flex items-center justify-center">
                        <Users className="text-accent-crimson" size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold">{pool.name}</h3>
                          {pool.verified && (
                            <div className="flex items-center space-x-1 px-2 py-1 bg-green-500/20 text-green-500 rounded-full text-xs">
                              <Shield size={12} />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                        <p className="text-neutral-mediumGray mb-3">{pool.college_name}</p>
                        {pool.description && (
                          <p className="text-sm text-neutral-mediumGray mb-3">{pool.description}</p>
                        )}
                        <div className="flex items-center space-x-6 text-sm text-neutral-mediumGray">
                          <div className="flex items-center space-x-2">
                            <Users size={16} />
                            <span>{pool.member_count} members</span>
                          </div>
                          {pool.avg_employability && (
                            <div className="flex items-center space-x-2">
                              <TrendingUp size={16} />
                              <span>Avg: {pool.avg_employability}</span>
                            </div>
                          )}
                          {pool.joined_at && (
                            <div className="flex items-center space-x-2">
                              <Calendar size={16} />
                              <span>Joined {new Date(pool.joined_at).toLocaleDateString()}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <button 
                        onClick={() => router.push(`/student/pools/questions/${pool.id}`)}
                        className="btn-primary"
                      >
                        View Questions
                      </button>
                      <button 
                        onClick={() => router.push(`/student/pools/leaderboard/${pool.id}`)}
                        className="btn-secondary"
                      >
                        Leaderboard
                      </button>
                      <button 
                        onClick={() => handleLeavePool(pool.id)}
                        className="px-4 py-2 text-sm text-neutral-mediumGray hover:text-status-low transition-colors"
                      >
                        Leave Pool
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Available Pools */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold">Available Pools</h2>
            {availablePools.length > 0 ? (
              availablePools.map((pool) => (
                <div key={pool.id} className="card hover:border-accent-neonBlue/50 transition-all">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="w-16 h-16 bg-accent-neonBlue/20 rounded-lg flex items-center justify-center">
                        <Users className="text-accent-neonBlue" size={28} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-xl font-semibold">{pool.name}</h3>
                          {pool.verified && (
                            <div className="flex items-center space-x-1 px-2 py-1 bg-green-500/20 text-green-500 rounded-full text-xs">
                              <Shield size={12} />
                              <span>Verified</span>
                            </div>
                          )}
                        </div>
                        <p className="text-neutral-mediumGray mb-3">{pool.college_name}</p>
                        {pool.description && (
                          <p className="text-sm text-neutral-mediumGray mb-3">{pool.description}</p>
                        )}
                        <div className="flex items-center space-x-6 text-sm text-neutral-mediumGray">
                          <div className="flex items-center space-x-2">
                            <Users size={16} />
                            <span>{pool.member_count} members</span>
                          </div>
                          {pool.avg_employability && (
                            <div className="flex items-center space-x-2">
                              <TrendingUp size={16} />
                              <span>Avg Employability: {pool.avg_employability}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleJoinPool(pool.id)}
                      disabled={joining === pool.id}
                      className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {joining === pool.id ? 'Joining...' : 'Join Pool'}
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="card text-center py-12">
                <p className="text-neutral-mediumGray">{memberPools.length > 0 
                  ? 'No more pools available. You have joined all available pools!'
                  : 'No talent pools available yet. Check back later!'
                }</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
