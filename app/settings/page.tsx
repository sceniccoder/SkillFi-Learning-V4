'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { Settings, Bell, Lock, Eye, EyeOff, Shield, Trash2, Save, User } from 'lucide-react';

interface StudentProfile {
  name: string;
  email: string;
}

export default function SettingsPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'privacy'>('account');
  
  // Account settings
  const [displayName, setDisplayName] = useState('');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [taskReminders, setTaskReminders] = useState(true);
  const [poolUpdates, setPoolUpdates] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  
  // Security settings
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Privacy settings
  const [profileVisibility, setProfileVisibility] = useState<'public' | 'verified-only' | 'private'>('verified-only');
  const [showEmail, setShowEmail] = useState(false);
  const [showProgress, setShowProgress] = useState(true);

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
      setDisplayName(profileRes.profile.name);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAccount = () => {
    // In production, this would call the API
    console.log('Saving account settings:', { displayName });
    alert('Account settings saved successfully!');
  };

  const handleChangePassword = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert('Please fill in all password fields');
      return;
    }
    
    if (newPassword !== confirmPassword) {
      alert('New passwords do not match');
      return;
    }
    
    if (newPassword.length < 8) {
      alert('Password must be at least 8 characters long');
      return;
    }
    
    // In production, this would call the API
    console.log('Changing password');
    alert('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSaveNotifications = () => {
    console.log('Saving notification settings:', { emailNotifications, taskReminders, poolUpdates, weeklyDigest });
    alert('Notification settings saved successfully!');
  };

  const handleSavePrivacy = () => {
    console.log('Saving privacy settings:', { profileVisibility, showEmail, showProgress });
    alert('Privacy settings saved successfully!');
  };

  const handleDeleteAccount = () => {
    if (confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      console.log('Deleting account');
      alert('Account deletion requested. Please contact support to complete this process.');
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
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Settings</h1>
            <p className="text-neutral-mediumGray">
              Manage your account preferences and security settings
            </p>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-8 border-b border-neutral-mediumGray/20">
            <button
              onClick={() => setActiveTab('account')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'account'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <User size={20} />
              <span>Account</span>
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'security'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <Lock size={20} />
              <span>Security</span>
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'notifications'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <Bell size={20} />
              <span>Notifications</span>
            </button>
            <button
              onClick={() => setActiveTab('privacy')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'privacy'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <Shield size={20} />
              <span>Privacy</span>
            </button>
          </div>

          {/* Account Settings */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Account Information</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Display Name</label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-crimson"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      disabled
                      className="w-full bg-neutral-charcoal/50 border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-neutral-mediumGray cursor-not-allowed"
                    />
                    <p className="text-xs text-neutral-mediumGray mt-1">Email cannot be changed. Contact support if needed.</p>
                  </div>
                  
                  <button
                    onClick={handleSaveAccount}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save size={18} />
                    <span>Save Changes</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Change Password</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Current Password</label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 pr-12 text-white focus:outline-none focus:border-accent-crimson"
                        placeholder="Enter current password"
                      />
                      <button
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray hover:text-white"
                      >
                        {showCurrentPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">New Password</label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 pr-12 text-white focus:outline-none focus:border-accent-crimson"
                        placeholder="Enter new password"
                      />
                      <button
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray hover:text-white"
                      >
                        {showNewPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    <p className="text-xs text-neutral-mediumGray mt-1">Must be at least 8 characters long</p>
                  </div>
                  
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Confirm New Password</label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 pr-12 text-white focus:outline-none focus:border-accent-crimson"
                        placeholder="Confirm new password"
                      />
                      <button
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray hover:text-white"
                      >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleChangePassword}
                    className="btn-primary"
                  >
                    Update Password
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Email Notifications</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-neutral-mediumGray/20">
                    <div>
                      <p className="font-medium">Email Notifications</p>
                      <p className="text-sm text-neutral-mediumGray">Receive email updates about your account</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emailNotifications}
                        onChange={(e) => setEmailNotifications(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-neutral-mediumGray/20">
                    <div>
                      <p className="font-medium">Task Reminders</p>
                      <p className="text-sm text-neutral-mediumGray">Get reminded about upcoming task deadlines</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={taskReminders}
                        onChange={(e) => setTaskReminders(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-neutral-mediumGray/20">
                    <div>
                      <p className="font-medium">Talent Pool Updates</p>
                      <p className="text-sm text-neutral-mediumGray">Stay updated on talent pool activities</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={poolUpdates}
                        onChange={(e) => setPoolUpdates(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium">Weekly Digest</p>
                      <p className="text-sm text-neutral-mediumGray">Receive a weekly summary of your progress</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={weeklyDigest}
                        onChange={(e) => setWeeklyDigest(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <button
                    onClick={handleSaveNotifications}
                    className="btn-primary flex items-center space-x-2 mt-4"
                  >
                    <Save size={18} />
                    <span>Save Preferences</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Settings */}
          {activeTab === 'privacy' && (
            <div className="space-y-6">
              <div className="card">
                <h3 className="text-xl font-bold mb-4">Privacy Controls</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-neutral-mediumGray mb-2">Profile Visibility</label>
                    <select
                      value={profileVisibility}
                      onChange={(e) => setProfileVisibility(e.target.value as any)}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-crimson"
                    >
                      <option value="public">Public - Everyone can see</option>
                      <option value="verified-only">Verified Users Only</option>
                      <option value="private">Private - Only you</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center justify-between py-3 border-b border-neutral-mediumGray/20">
                    <div>
                      <p className="font-medium">Show Email Address</p>
                      <p className="text-sm text-neutral-mediumGray">Make your email visible to recruiters</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showEmail}
                        onChange={(e) => setShowEmail(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium">Show Progress & Stats</p>
                      <p className="text-sm text-neutral-mediumGray">Display your learning metrics publicly</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showProgress}
                        onChange={(e) => setShowProgress(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-neutral-charcoal peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                  
                  <button
                    onClick={handleSavePrivacy}
                    className="btn-primary flex items-center space-x-2 mt-4"
                  >
                    <Save size={18} />
                    <span>Save Privacy Settings</span>
                  </button>
                </div>
              </div>
              
              <div className="card border-red-500/20">
                <h3 className="text-xl font-bold mb-4 text-red-500">Danger Zone</h3>
                <p className="text-neutral-mediumGray mb-4">
                  Once you delete your account, there is no going back. Please be certain.
                </p>
                <button
                  onClick={handleDeleteAccount}
                  className="bg-red-500/20 text-red-500 hover:bg-red-500 hover:text-white px-6 py-3 rounded-lg font-semibold transition-colors flex items-center space-x-2"
                >
                  <Trash2 size={18} />
                  <span>Delete Account</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
