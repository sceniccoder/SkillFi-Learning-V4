'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { Clock, Award, Target, CheckCircle, Code, Users } from 'lucide-react';
import { format, formatDistanceToNow } from 'date-fns';

interface Activity {
  id: string;
  event_type: string;
  title: string;
  description: string;
  credits_earned: number;
  impact: string;
  created_at: string;
}

interface StudentProfile {
  name: string;
  email: string;
}

export default function TimelinePage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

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
      const [profileRes, activitiesRes] = await Promise.all([
        apiClient.getStudentProfile(),
        apiClient.getStudentActivities(),
      ]);
      setProfile(profileRes.profile);
      setActivities(activitiesRes.activities);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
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

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'technical_task': return <Code className="text-accent-crimson" size={20} />;
      case 'aptitude': return <Award className="text-blue-500" size={20} />;
      case 'interview_sim': return <Target className="text-yellow-500" size={20} />;
      case 'peer_learning': return <Users className="text-green-500" size={20} />;
      default: return <CheckCircle className="text-accent-crimson" size={20} />;
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'text-green-500 bg-green-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/20';
      case 'low': return 'text-blue-500 bg-blue-500/20';
      default: return 'text-neutral-mediumGray bg-neutral-charcoal';
    }
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Activity Timeline</h1>
            <p className="text-neutral-mediumGray">
              Your complete history of verified employability signals.
            </p>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <div className="card text-center">
              <p className="text-neutral-mediumGray text-sm mb-2">Total Activities</p>
              <p className="text-3xl font-bold">{activities.length}</p>
            </div>
            <div className="card text-center">
              <p className="text-neutral-mediumGray text-sm mb-2">Credits Earned</p>
              <p className="text-3xl font-bold text-accent-crimson">
                {activities.reduce((sum, a) => sum + a.credits_earned, 0)}
              </p>
            </div>
            <div className="card text-center">
              <p className="text-neutral-mediumGray text-sm mb-2">High Impact</p>
              <p className="text-3xl font-bold text-green-500">
                {activities.filter(a => a.impact === 'high').length}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="space-y-6">
            {activities.length === 0 ? (
              <div className="card text-center py-12">
                <p className="text-neutral-mediumGray">No activities yet. Start completing tasks to build your timeline!</p>
              </div>
            ) : (
              activities.map((activity, index) => (
                <div key={activity.id} className="relative">
                  {/* Timeline Line */}
                  {index !== activities.length - 1 && (
                    <div className="absolute left-8 top-16 w-0.5 h-full bg-neutral-mediumGray/20"></div>
                  )}
                  
                  {/* Activity Card */}
                  <div className="card hover:border-accent-crimson/50 transition-all">
                    <div className="flex items-start space-x-4">
                      {/* Icon */}
                      <div className="w-16 h-16 bg-neutral-charcoal rounded-lg flex items-center justify-center flex-shrink-0 relative z-10">
                        {getActivityIcon(activity.event_type)}
                      </div>
                      
                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-lg font-semibold mb-1">{activity.title}</h3>
                            <p className="text-sm text-neutral-mediumGray">{activity.description}</p>
                          </div>
                          <div className="flex items-center space-x-2 ml-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${getImpactColor(activity.impact)}`}>
                              {activity.impact} Impact
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-6 text-sm">
                          <div className="flex items-center space-x-2 text-accent-crimson">
                            <Award size={16} />
                            <span className="font-medium">+{activity.credits_earned} credits</span>
                          </div>
                          <div className="flex items-center space-x-2 text-neutral-mediumGray">
                            <Clock size={16} />
                            <span>{formatDistanceToNow(new Date(activity.created_at), { addSuffix: true })}</span>
                          </div>
                          <div className="text-neutral-mediumGray">
                            {format(new Date(activity.created_at), 'MMM dd, yyyy • HH:mm')}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
