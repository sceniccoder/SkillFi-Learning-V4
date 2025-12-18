'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { motion } from 'framer-motion';
import {
  Brain,
  Target,
  TrendingUp,
  Code,
  Award,
  BookOpen,
  Zap,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Clock
} from 'lucide-react';

export default function AssessmentResultsPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [results, setResults] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    loadResults();
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await fetch('/api/student/profile', {
        headers: {
          'x-user-id': user?.id?.toString() || ''
        }
      });
      if (response.ok) {
        const data = await response.json();
        setProfile(data.profile);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const loadResults = async () => {
    try {
      const response = await fetch('/api/student/personalization', {
        headers: {
          'x-user-id': user?.id?.toString() || ''
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (!data.hasProfile) {
          router.push('/student/assessment');
          return;
        }
        setResults(data);
      }
    } catch (error) {
      console.error('Failed to load results:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-primary-black items-center justify-center">
        <div className="text-center">
          <Brain size={48} className="mx-auto mb-4 text-accent-crimson animate-pulse" />
          <p className="text-neutral-mediumGray">Analyzing your responses...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile || !results) {
    return null;
  }

  const { profile: learningProfile, recommendations } = results;

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />

      <main className="flex-1 overflow-auto p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-status-high/20 rounded-full mb-6"
            >
              <Sparkles size={40} className="text-status-high" />
            </motion.div>

            <h1 className="text-4xl font-bold mb-4">Your Personalized Learning Profile</h1>
            <p className="text-neutral-lightGray text-lg max-w-2xl mx-auto">
              Based on your assessment, we've created a customized learning experience just for you.
            </p>
          </div>

          {/* Score Cards */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="card bg-accent-crimson/10 border-accent-crimson/30"
            >
              <div className="flex items-center justify-between mb-4">
                <Target className="text-accent-crimson" size={32} />
                <span className="text-4xl font-bold text-accent-crimson">
                  {learningProfile.technical_readiness_score}
                </span>
              </div>
              <h3 className="font-semibold mb-2">Technical Readiness</h3>
              <p className="text-sm text-neutral-mediumGray">
                Your current skill level and coding experience
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="card bg-accent-neonBlue/10 border-accent-neonBlue/30"
            >
              <div className="flex items-center justify-between mb-4">
                <Zap className="text-accent-neonBlue" size={32} />
                <span className="text-4xl font-bold text-accent-neonBlue">
                  {learningProfile.learning_velocity_potential}
                </span>
              </div>
              <h3 className="font-semibold mb-2">Learning Velocity</h3>
              <p className="text-sm text-neutral-mediumGray">
                Your potential to learn and adapt quickly
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card bg-status-high/10 border-status-high/30"
            >
              <div className="flex items-center justify-between mb-4">
                <TrendingUp className="text-status-high" size={32} />
                <span className="text-4xl font-bold text-status-high">
                  {learningProfile.employability_readiness}
                </span>
              </div>
              <h3 className="font-semibold mb-2">Employability</h3>
              <p className="text-sm text-neutral-mediumGray">
                Your readiness for the job market
              </p>
            </motion.div>
          </div>

          {/* Your Learning Style */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <Brain className="text-accent-crimson" size={28} />
              <span>Your Learning Style</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Preferences</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-status-high" size={20} />
                    <span className="capitalize">{learningProfile.learning_style} Learner</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-status-high" size={20} />
                    <span className="capitalize">{learningProfile.pace_preference} Pace</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="text-status-high" size={20} />
                    <span className="capitalize">{learningProfile.difficulty_preference} Difficulty</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Focus Areas</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Code className="text-accent-neonBlue" size={20} />
                    <span className="capitalize">{learningProfile.domain_interest.replace('-', ' ')}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Target className="text-accent-crimson" size={20} />
                    <span className="capitalize">{learningProfile.career_goal.replace('-', ' ')}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Clock className="text-status-high" size={20} />
                    <span className="capitalize">{learningProfile.time_commitment} Commitment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recommended Languages */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <Code className="text-accent-neonBlue" size={28} />
              <span>Recommended Languages</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {recommendations.languages.map((lang: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-neutral-darkGray rounded-lg border border-neutral-mediumGray/20 hover:border-accent-neonBlue/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-lg">{lang.item_name}</h4>
                    <span className="text-xs px-2 py-1 bg-accent-neonBlue/20 text-accent-neonBlue rounded-full">
                      Priority: {lang.priority}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-mediumGray">{lang.reason}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Recommended Pathways */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <BookOpen className="text-accent-crimson" size={28} />
              <span>Recommended Learning Pathways</span>
            </h2>

            <div className="space-y-4">
              {recommendations.pathways.map((pathway: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-neutral-darkGray rounded-lg border border-neutral-mediumGray/20 hover:border-accent-crimson/50 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1">{pathway.item_name}</h4>
                      <p className="text-sm text-neutral-mediumGray">{pathway.reason}</p>
                    </div>
                    <span className="text-xs px-3 py-1 bg-accent-crimson/20 text-accent-crimson rounded-full ml-4">
                      {pathway.priority}% Match
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Challenge Recommendations */}
          <div className="card mb-8">
            <h2 className="text-2xl font-bold mb-6 flex items-center space-x-2">
              <Award className="text-status-high" size={28} />
              <span>Recommended Challenges</span>
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              {recommendations.challenges.map((challenge: any, idx: number) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="p-4 bg-neutral-darkGray rounded-lg border border-neutral-mediumGray/20 hover:border-status-high/50 transition-all"
                >
                  <h4 className="font-semibold mb-2">{challenge.item_name}</h4>
                  <p className="text-sm text-neutral-mediumGray">{challenge.reason}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="card bg-red-gradient text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your Personalized Journey?</h3>
            <p className="text-neutral-lightGray mb-6 max-w-2xl mx-auto">
              Your learning path has been customized based on your assessment. Let's begin building your employability!
            </p>
            <button
              onClick={() => router.push('/student')}
              className="btn-primary bg-white text-accent-crimson hover:bg-neutral-offWhite inline-flex items-center space-x-2"
            >
              <span>Go to Dashboard</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
