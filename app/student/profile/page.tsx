'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { User, Mail, GraduationCap, Award, TrendingUp, Calendar, MapPin, Code, Trophy, Target, Flame, Star, Edit, Save, X } from 'lucide-react';

interface StudentProfile {
  id: number;
  user_id: number;
  student_id: string;
  name: string;
  email: string;
  college_id: number;
  college_name: string;
  college_location: string;
  branch: string;
  year: number;
  cgpa: number;
  employability_score: number;
  consistency_score: number;
  learning_velocity: number;
  execution_quality: number;
  credits_earned: number;
  tasks_completed: number;
  pools_joined: number;
  bio?: string;
  skills?: string[];
  linkedin?: string;
  github?: string;
  portfolio?: string;
  phone?: string;
  created_at: string;
  updated_at: string;
}

export default function ProfilePage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState<Partial<StudentProfile>>({});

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
      const profileRes = (await apiClient.getStudentProfile()) as any;
      setProfile(profileRes.profile);
      setFormData(profileRes.profile);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      // In production, this would call the API to update profile
      console.log('Saving profile:', formData);
      setProfile({ ...profile!, ...formData });
      setEditMode(false);
      alert('Profile updated successfully!');
    } catch (error) {
      console.error('Failed to save profile:', error);
      alert('Failed to update profile');
    }
  };

  const handleCancel = () => {
    setFormData(profile || {});
    setEditMode(false);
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
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold mb-2">My Profile</h1>
              <p className="text-neutral-mediumGray">
                Manage your profile information and track your progress
              </p>
            </div>
            
            {!editMode ? (
              <button
                onClick={() => setEditMode(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Edit size={18} />
                <span>Edit Profile</span>
              </button>
            ) : (
              <div className="flex space-x-3">
                <button
                  onClick={handleCancel}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <X size={18} />
                  <span>Cancel</span>
                </button>
                <button
                  onClick={handleSave}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Save size={18} />
                  <span>Save Changes</span>
                </button>
              </div>
            )}
          </div>

          {/* Profile Card */}
          <div className="card mb-6">
            <div className="flex items-start space-x-6">
              <div className="w-32 h-32 bg-accent-crimson/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <span className="text-5xl font-bold text-accent-crimson">
                  {profile.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h2 className="text-3xl font-bold">{profile.name}</h2>
                  <div className="bg-status-high/20 text-status-high px-3 py-1 rounded-full text-sm font-medium">
                    Verified
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center space-x-2 text-neutral-mediumGray">
                    <Mail size={16} />
                    <span>{profile.email}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-neutral-mediumGray">
                    <User size={16} />
                    <span>{profile.student_id}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-neutral-mediumGray">
                    <GraduationCap size={16} />
                    <span>{profile.college_name}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-neutral-mediumGray">
                    <MapPin size={16} />
                    <span>{profile.college_location}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="card text-center">
              <div className="w-16 h-16 bg-accent-crimson/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Trophy className="text-accent-crimson" size={28} />
              </div>
              <p className="text-3xl font-bold mb-1">{profile.employability_score}</p>
              <p className="text-sm text-neutral-mediumGray">Employability Score</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="text-yellow-500" size={28} />
              </div>
              <p className="text-3xl font-bold mb-1">{profile.credits_earned}</p>
              <p className="text-sm text-neutral-mediumGray">Credits Earned</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Target className="text-green-500" size={28} />
              </div>
              <p className="text-3xl font-bold mb-1">{profile.tasks_completed}</p>
              <p className="text-sm text-neutral-mediumGray">Tasks Completed</p>
            </div>
            
            <div className="card text-center">
              <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Star className="text-blue-500" size={28} />
              </div>
              <p className="text-3xl font-bold mb-1">{profile.pools_joined}</p>
              <p className="text-sm text-neutral-mediumGray">Talent Pools</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Academic Information */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <GraduationCap className="text-accent-crimson" size={24} />
                <span>Academic Information</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Branch</label>
                  {editMode ? (
                    <input
                      type="text"
                      value={formData.branch || ''}
                      onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-crimson"
                    />
                  ) : (
                    <p className="text-white font-medium">{profile.branch}</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">Year</label>
                  {editMode ? (
                    <select
                      value={formData.year || 1}
                      onChange={(e) => setFormData({ ...formData, year: Number(e.target.value) })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-crimson"
                    >
                      <option value={1}>1st Year</option>
                      <option value={2}>2nd Year</option>
                      <option value={3}>3rd Year</option>
                      <option value={4}>4th Year</option>
                    </select>
                  ) : (
                    <p className="text-white font-medium">{profile.year}{profile.year === 1 ? 'st' : profile.year === 2 ? 'nd' : profile.year === 3 ? 'rd' : 'th'} Year</p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm text-neutral-mediumGray mb-1">CGPA</label>
                  {editMode ? (
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      max="10"
                      value={formData.cgpa || 0}
                      onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent-crimson"
                    />
                  ) : (
                    <p className="text-white font-medium">{profile.cgpa.toFixed(2)} / 10.0</p>
                  )}
                </div>
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="card">
              <h3 className="text-xl font-bold mb-4 flex items-center space-x-2">
                <TrendingUp className="text-accent-crimson" size={24} />
                <span>Performance Metrics</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-mediumGray">Consistency Score</span>
                    <span className="text-white font-bold">{profile.consistency_score}%</span>
                  </div>
                  <div className="w-full bg-neutral-charcoal rounded-full h-2">
                    <div 
                      className="h-full bg-accent-crimson rounded-full transition-all duration-300"
                      style={{ width: `${profile.consistency_score}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-mediumGray">Learning Velocity</span>
                    <span className="text-white font-bold">{profile.learning_velocity}%</span>
                  </div>
                  <div className="w-full bg-neutral-charcoal rounded-full h-2">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all duration-300"
                      style={{ width: `${profile.learning_velocity}%` }}
                    />
                  </div>
                </div>
                
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-neutral-mediumGray">Execution Quality</span>
                    <span className="text-white font-bold">{profile.execution_quality}%</span>
                  </div>
                  <div className="w-full bg-neutral-charcoal rounded-full h-2">
                    <div 
                      className="h-full bg-green-500 rounded-full transition-all duration-300"
                      style={{ width: `${profile.execution_quality}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Section */}
          <div className="card mt-6">
            <h3 className="text-xl font-bold mb-4">About Me</h3>
            {editMode ? (
              <textarea
                value={formData.bio || ''}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                placeholder="Tell us about yourself, your interests, and career goals..."
                rows={4}
                className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson resize-none"
              />
            ) : (
              <p className="text-neutral-mediumGray">
                {profile.bio || 'No bio added yet. Click Edit Profile to add information about yourself.'}
              </p>
            )}
          </div>

          {/* Social Links */}
          <div className="card mt-6">
            <h3 className="text-xl font-bold mb-4">Social Links</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">LinkedIn</label>
                {editMode ? (
                  <input
                    type="url"
                    value={formData.linkedin || ''}
                    onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                ) : (
                  <p className="text-white">{profile.linkedin || 'Not added'}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">GitHub</label>
                {editMode ? (
                  <input
                    type="url"
                    value={formData.github || ''}
                    onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                    placeholder="https://github.com/yourusername"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                ) : (
                  <p className="text-white">{profile.github || 'Not added'}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">Portfolio</label>
                {editMode ? (
                  <input
                    type="url"
                    value={formData.portfolio || ''}
                    onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                    placeholder="https://yourportfolio.com"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                ) : (
                  <p className="text-white">{profile.portfolio || 'Not added'}</p>
                )}
              </div>
              
              <div>
                <label className="block text-sm text-neutral-mediumGray mb-2">Phone</label>
                {editMode ? (
                  <input
                    type="tel"
                    value={formData.phone || ''}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-2 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                  />
                ) : (
                  <p className="text-white">{profile.phone || 'Not added'}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
