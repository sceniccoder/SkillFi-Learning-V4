'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Sidebar } from '@/components/layout/Sidebar';
import SecurityMonitor from '@/components/security/SecurityMonitor';
import { 
  TrendingUp, 
  Eye, 
  Zap, 
  Target, 
  Award,
  Calendar,
  ArrowUpRight,
  Clock,
  MessageCircle,
  Brain,
  Play,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { CircularProgress, ProgressBar } from '@/components/ui/ProgressBar';
import { MetricTooltip } from '@/components/ui/Tooltip';
import { mockStudent, mockWeeklyProgress, getVisibilityLevel } from '@/lib/mockData';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

export default function StudentDashboard() {
  const router = useRouter();
  const { user } = useAuth();
  const [personalization, setPersonalization] = useState<any>(null);
  const [showAssessmentPrompt, setShowAssessmentPrompt] = useState(false);

  useEffect(() => {
    checkPersonalization();
  }, []);

  const checkPersonalization = async () => {
    try {
      const response = await fetch('/api/student/personalization', {
        headers: {
          'x-user-id': user?.id?.toString() || ''
        }
      });

      if (response.ok) {
        const data = await response.json();
        if (!data.hasProfile) {
          setShowAssessmentPrompt(true);
        } else {
          setPersonalization(data);
        }
      }
    } catch (error) {
      console.error('Failed to check personalization:', error);
    }
  };

  const student = mockStudent;
  const visibilityLevel = getVisibilityLevel(student.visibilityScore);

  const getVisibilityColor = () => {
    if (visibilityLevel === 'high') return 'text-status-high';
    if (visibilityLevel === 'medium') return 'text-status-medium';
    return 'text-status-low';
  };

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
        role="student" 
        userName={student.name} 
        userEmail={student.email}
      />

      <main className="flex-1 overflow-y-auto minimal-scrollbar">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="dashboard-header">
              Welcome back, {student.name.split(' ')[0]}
            </h1>
            <p className="text-neutral-mediumGray">
              Your employability compounds with every action. Keep building your career signals.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="space-y-8"
          >
            {/* Personalization Assessment Prompt */}
            {showAssessmentPrompt && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card bg-gradient-to-r from-accent-crimson/20 to-accent-neonBlue/20 border-accent-crimson/50"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4 flex-1">
                    <div className="w-12 h-12 bg-accent-crimson/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles className="text-accent-crimson" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">Personalize Your Learning Experience</h3>
                      <p className="text-neutral-lightGray mb-4">
                        Take our 15-question assessment to get personalized course recommendations, 
                        adaptive difficulty levels, and learning paths tailored to your experience and goals.
                      </p>
                      <ul className="grid md:grid-cols-2 gap-2 text-sm text-neutral-mediumGray mb-4">
                        <li className="flex items-center space-x-2">
                          <Sparkles size={14} className="text-accent-crimson" />
                          <span>Custom learning pathways</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Sparkles size={14} className="text-accent-neonBlue" />
                          <span>Adaptive difficulty levels</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Sparkles size={14} className="text-status-high" />
                          <span>Language recommendations</span>
                        </li>
                        <li className="flex items-center space-x-2">
                          <Sparkles size={14} className="text-accent-electricPurple" />
                          <span>Personalized study plans</span>
                        </li>
                      </ul>
                      <button
                        onClick={() => router.push('/student/assessment')}
                        className="btn-primary inline-flex items-center space-x-2"
                      >
                        <span>Start Assessment (15 Questions)</span>
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Personalized Recommendations */}
            {personalization && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card bg-neutral-darkGray"
              >
                <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                  <Brain className="text-accent-crimson" size={24} />
                  <span>Recommended For You</span>
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {personalization.recommendations.languages.slice(0, 3).map((lang: any, idx: number) => (
                    <div key={idx} className="p-3 bg-primary-black rounded-lg border border-neutral-mediumGray/20">
                      <h4 className="font-semibold mb-1 text-sm">{lang.item_name}</h4>
                      <p className="text-xs text-neutral-mediumGray">{lang.reason}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Main Metrics Grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Employability Score */}
              <div className="metric-card col-span-1 md:col-span-2 lg:col-span-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Employability Score
                      <MetricTooltip 
                        title="Employability Score"
                        description="Overall career readiness based on consistency, learning velocity, and execution quality"
                        impact="Primary signal for recruiter visibility"
                      />
                    </h3>
                  </div>
                  <TrendingUp className="text-status-high" size={20} />
                </div>
                
                <div className="flex justify-center mb-4">
                  <CircularProgress value={student.employabilityScore} />
                </div>
                
                <div className="text-center">
                  <p className="text-xs text-neutral-mediumGray">
                    +5 from last week
                  </p>
                </div>
              </div>

              {/* Visibility Score */}
              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Recruiter Visibility
                      <MetricTooltip 
                        title="Visibility Score"
                        description="How prominently you appear in recruiter searches"
                        impact="Determines placement in talent pools"
                      />
                    </h3>
                  </div>
                  <Eye className={getVisibilityColor()} size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-2">{student.visibilityScore}</div>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                    visibilityLevel === 'high' ? 'bg-status-high/20 text-status-high' :
                    visibilityLevel === 'medium' ? 'bg-status-medium/20 text-status-medium' :
                    'bg-status-low/20 text-status-low'
                  }`}>
                    {visibilityLevel.toUpperCase()}
                  </div>
                </div>
                
                <ProgressBar value={student.visibilityScore} height="sm" color={
                  visibilityLevel === 'high' ? 'green' : visibilityLevel === 'medium' ? 'yellow' : 'red'
                } />
              </div>

              {/* Weekly Credits */}
              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Weekly Credits
                      <MetricTooltip 
                        title="Weekly Credits"
                        description="Credits earned this week through tasks and activities"
                        impact="Contributes to visibility and employability"
                      />
                    </h3>
                  </div>
                  <Zap className="text-accent-crimson" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{student.weeklyCredits}</div>
                  <p className="text-xs text-neutral-mediumGray">
                    125 credits needed for high visibility
                  </p>
                </div>
                
                <ProgressBar value={student.weeklyCredits} max={200} height="sm" showLabel={false} />
              </div>

              {/* Learning Velocity */}
              <div className="metric-card">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-sm font-medium text-neutral-mediumGray mb-1">
                      Learning Velocity
                      <MetricTooltip 
                        title="Learning Velocity"
                        description="Rate of new skill acquisition and knowledge growth"
                        impact="Shows adaptability to recruiters"
                      />
                    </h3>
                  </div>
                  <ArrowUpRight className="text-status-high" size={20} />
                </div>
                
                <div className="mb-3">
                  <div className="text-4xl font-bold mb-1">{student.learningVelocity}%</div>
                  <p className="text-xs text-status-high">
                    +12% this month
                  </p>
                </div>
                
                <ProgressBar value={student.learningVelocity} height="sm" color="green" />
              </div>
            </motion.div>

            {/* Secondary Metrics */}
            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-neutral-mediumGray">
                    Consistency Score
                  </h3>
                  <Target size={18} className="text-neutral-mediumGray" />
                </div>
                <div className="text-3xl font-bold mb-2">{student.consistencyScore}%</div>
                <ProgressBar value={student.consistencyScore} height="sm" color="green" />
                <p className="text-xs text-neutral-mediumGray mt-2">
                  Week-over-week engagement tracking
                </p>
              </div>

              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-neutral-mediumGray">
                    Execution Quality
                  </h3>
                  <Award size={18} className="text-neutral-mediumGray" />
                </div>
                <div className="text-3xl font-bold mb-2">{student.executionQuality}%</div>
                <ProgressBar value={student.executionQuality} height="sm" color="yellow" />
                <p className="text-xs text-neutral-mediumGray mt-2">
                  Task completion quality average
                </p>
              </div>

              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-neutral-mediumGray">
                    Active Pools
                  </h3>
                  <Award size={18} className="text-neutral-mediumGray" />
                </div>
                <div className="text-3xl font-bold mb-2">{student.activePools.length}</div>
                <div className="space-y-1 mt-2">
                  {student.activePools.map((pool, idx) => (
                    <div key={idx} className="text-xs text-neutral-lightGray">• {pool}</div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Weekly Progress Chart */}
            <motion.div variants={itemVariants} className="card">
              <h3 className="section-title">Weekly Progress Trend</h3>
              <p className="text-sm text-neutral-mediumGray mb-6">
                Your credit earnings and learning velocity over the past 4 weeks
              </p>
              
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={mockWeeklyProgress}>
                  <defs>
                    <linearGradient id="colorCredits" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C1121F" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#C1121F" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1A1A1A" />
                  <XAxis dataKey="week" stroke="#808080" />
                  <YAxis stroke="#808080" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1A1A1A', 
                      border: '1px solid #C1121F',
                      borderRadius: '8px',
                    }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="creditsEarned" 
                    stroke="#C1121F" 
                    fillOpacity={1}
                    fill="url(#colorCredits)" 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="learningVelocity" 
                    stroke="#22C55E" 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Recent Activity Timeline */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="section-title mb-0">Recent Activity</h3>
                <button className="text-sm text-accent-crimson hover:underline">View All</button>
              </div>

              <div className="space-y-4">
                {student.skillTimeline.slice(0, 4).map((event, idx) => (
                  <div key={event.id} className="flex items-start space-x-4 pb-4 border-b border-neutral-mediumGray/20 last:border-0">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      event.impact === 'high' ? 'bg-status-high/20' :
                      event.impact === 'medium' ? 'bg-status-medium/20' :
                      'bg-status-low/20'
                    }`}>
                      {event.type === 'technical_task' && <Target size={18} className={
                        event.impact === 'high' ? 'text-status-high' :
                        event.impact === 'medium' ? 'text-status-medium' :
                        'text-status-low'
                      } />}
                      {event.type === 'aptitude' && <Award size={18} className={
                        event.impact === 'high' ? 'text-status-high' :
                        event.impact === 'medium' ? 'text-status-medium' :
                        'text-status-low'
                      } />}
                      {event.type === 'interview_sim' && <TrendingUp size={18} className={
                        event.impact === 'high' ? 'text-status-high' :
                        event.impact === 'medium' ? 'text-status-medium' :
                        'text-status-low'
                      } />}
                      {event.type === 'peer_learning' && <Calendar size={18} className={
                        event.impact === 'high' ? 'text-status-high' :
                        event.impact === 'medium' ? 'text-status-medium' :
                        'text-status-low'
                      } />}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold mb-1">{event.title}</h4>
                          <p className="text-xs text-neutral-mediumGray">
                            {event.timestamp.toLocaleDateString()} • {event.type.replace('_', ' ')}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-accent-crimson">+{event.creditsEarned}</div>
                          <p className="text-xs text-neutral-mediumGray">credits</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Placement Preparation Section */}
            <motion.div variants={itemVariants}>
              {/* Aptitude Training Card */}
              <div className="card bg-gradient-to-br from-accent-crimson/10 to-transparent border-accent-crimson/30 hover:border-accent-crimson/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="section-title mb-2 flex items-center space-x-2">
                      <Brain className="text-accent-crimson" size={24} />
                      <span>Aptitude Training</span>
                    </h3>
                    <p className="text-sm text-neutral-mediumGray">
                      Sharpen quantitative and logical reasoning skills
                    </p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="bg-primary-black rounded-lg p-3">
                    <p className="text-2xl font-bold text-accent-crimson">6</p>
                    <p className="text-xs text-neutral-mediumGray">Topics</p>
                  </div>
                  <div className="bg-primary-black rounded-lg p-3">
                    <p className="text-2xl font-bold text-accent-crimson">88%</p>
                    <p className="text-xs text-neutral-mediumGray">Avg Score</p>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-neutral-mediumGray">Mock Tests</span>
                    <span className="font-semibold">2 of 4 completed</span>
                  </div>
                  <ProgressBar value={50} height="sm" color="red" />
                </div>

                <a href="/student/aptitude" className="btn-primary w-full flex items-center justify-center space-x-2">
                  <Play size={16} />
                  <span>Start Practice</span>
                </a>
              </div>
            </motion.div>

            {/* Upcoming Tasks Preview */}
            <motion.div variants={itemVariants} className="card">
              <div className="flex justify-between items-center mb-6">
                <h3 className="section-title mb-0">Upcoming Opportunities</h3>
                <button className="text-sm text-accent-crimson hover:underline">View All Tasks</button>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-primary-black rounded-lg border border-neutral-mediumGray/20 hover:border-accent-crimson/40 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">System Design Challenge</h4>
                    <span className="text-xs px-2 py-1 bg-accent-crimson/20 text-accent-crimson rounded">High Impact</span>
                  </div>
                  <p className="text-sm text-neutral-mediumGray mb-3">
                    Design a scalable microservices architecture
                  </p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-mediumGray flex items-center">
                      <Clock size={14} className="mr-1" />
                      Due in 3 days
                    </span>
                    <span className="text-accent-crimson font-semibold">60 credits</span>
                  </div>
                </div>

                <div className="p-4 bg-primary-black rounded-lg border border-neutral-mediumGray/20 hover:border-accent-crimson/40 transition-all">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="font-semibold">Mock Technical Interview</h4>
                    <span className="text-xs px-2 py-1 bg-status-medium/20 text-status-medium rounded">Medium Impact</span>
                  </div>
                  <p className="text-sm text-neutral-mediumGray mb-3">
                    45-minute interview simulation with feedback
                  </p>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-neutral-mediumGray flex items-center">
                      <Clock size={14} className="mr-1" />
                      Due in 5 days
                    </span>
                    <span className="text-accent-crimson font-semibold">40 credits</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Important Notice */}
            <motion.div variants={itemVariants} className="bg-accent-crimson/10 border border-accent-crimson/30 rounded-xl p-6">
              <h4 className="font-semibold mb-2 text-accent-crimson">Understanding Your Employability</h4>
              <p className="text-sm text-neutral-lightGray">
                Your employability score compounds over time based on <strong>consistency</strong>, <strong>learning velocity</strong>, 
                and <strong>execution quality</strong>. Recruiters see these signals—not raw scores. 
                Stay active to maintain high visibility, but remember: this platform rewards sustainable effort, not daily addiction.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </main>

      {/* Security Monitor Overlay */}
      <SecurityMonitor 
        enabled={true}
        preventCopy={true}
        preventPaste={true}
        preventTabSwitch={true}
        preventContextMenu={true}
        onViolation={(event) => {
          console.log('Security violation detected:', event);
        }}
      />
    </div>
  );
}
