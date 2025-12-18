'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { TrendingUp, TrendingDown, Minus, ArrowRight } from 'lucide-react';

interface StudentProfile {
  employability_score: number;
  visibility_score: number;
  weekly_credits: number;
  consistency_score: number;
  learning_velocity: number;
  execution_quality: number;
  name: string;
  email: string;
  college_name: string;
}

export default function EmployabilityPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadProfile();
    }
  }, [user]);

  const loadProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        apiClient.setToken(token);
      }
      const response = await apiClient.getStudentProfile();
      setProfile(response.profile);
    } catch (error) {
      console.error('Failed to load profile:', error);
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

  const getScoreStatus = (current: number, previous: number = current - 5) => {
    const diff = current - previous;
    if (diff > 0) return { icon: <TrendingUp size={16} />, color: 'text-green-500', text: `+${diff}` };
    if (diff < 0) return { icon: <TrendingDown size={16} />, color: 'text-red-500', text: `${diff}` };
    return { icon: <Minus size={16} />, color: 'text-neutral-mediumGray', text: '0' };
  };

  const metrics = [
    {
      name: 'Consistency',
      score: profile.consistency_score,
      weight: '30%',
      description: 'Regular engagement and task completion',
      status: getScoreStatus(profile.consistency_score),
    },
    {
      name: 'Learning Velocity',
      score: profile.learning_velocity,
      weight: '25%',
      description: 'Speed of skill acquisition and progress',
      status: getScoreStatus(profile.learning_velocity),
    },
    {
      name: 'Execution Quality',
      score: profile.execution_quality,
      weight: '25%',
      description: 'Quality of task submissions and solutions',
      status: getScoreStatus(profile.execution_quality),
    },
    {
      name: 'Weekly Credits',
      score: Math.min(100, (profile.weekly_credits / 200) * 100),
      weight: '20%',
      description: `${profile.weekly_credits} credits this week`,
      status: getScoreStatus(Math.min(100, (profile.weekly_credits / 200) * 100)),
    },
  ];

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Employability Score</h1>
            <p className="text-neutral-mediumGray">
              Your employability is calculated from multiple verified signals, not just one-time tests.
            </p>
          </div>

          {/* Overall Score */}
          <div className="card mb-8 bg-gradient-to-br from-accent-crimson/10 to-primary-black border-accent-crimson/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-neutral-mediumGray mb-2">Overall Employability</p>
                <h2 className="text-6xl font-bold text-accent-crimson">{profile.employability_score}</h2>
                <p className="text-sm text-neutral-mediumGray mt-2">out of 100</p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 text-green-500 mb-2">
                  <TrendingUp size={20} />
                  <span className="text-2xl font-semibold">+8</span>
                </div>
                <p className="text-sm text-neutral-mediumGray">vs last week</p>
              </div>
            </div>
          </div>

          {/* Metric Breakdown */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-6">Score Breakdown</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {metrics.map((metric, index) => (
                <div key={index} className="card">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="font-semibold text-lg mb-1">{metric.name}</h4>
                      <p className="text-sm text-neutral-mediumGray">{metric.description}</p>
                    </div>
                    <div className="flex items-center space-x-1 px-2 py-1 bg-neutral-charcoal/50 rounded">
                      <span className={metric.status.color}>{metric.status.icon}</span>
                      <span className={`text-sm ${metric.status.color}`}>{metric.status.text}</span>
                    </div>
                  </div>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-3xl font-bold">{metric.score}</span>
                    <span className="text-sm text-neutral-mediumGray">Weight: {metric.weight}</span>
                  </div>
                  <ProgressBar 
                    value={metric.score} 
                    color={metric.score >= 80 ? 'green' : metric.score >= 60 ? 'yellow' : 'red'} 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* How It's Calculated */}
          <div className="card bg-neutral-darkGray/50">
            <h3 className="text-xl font-bold mb-4">How Employability is Calculated</h3>
            <div className="space-y-4 text-neutral-mediumGray">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-crimson rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold text-white">Time-Based Signals</p>
                  <p className="text-sm">Your score reflects consistent performance over weeks, not just one test day.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-crimson rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold text-white">College Verified</p>
                  <p className="text-sm">All activities are verified by your placement cell before counting toward your score.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-crimson rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold text-white">Holistic Assessment</p>
                  <p className="text-sm">Multiple dimensions: consistency, learning speed, execution quality, and credits earned.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-accent-crimson rounded-full mt-2"></div>
                <div>
                  <p className="font-semibold text-white">Decay Over Time</p>
                  <p className="text-sm">Recent performance matters more. Scores decay if you stop engaging regularly.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
