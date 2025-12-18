'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Settings, Bell, Lock, Eye, EyeOff, Shield, Save, User, Mail, Building } from 'lucide-react';

export default function PlacementSettingsPage() {
  const [activeTab, setActiveTab] = useState<'account' | 'security' | 'notifications' | 'preferences'>('account');
  
  // Account settings
  const [displayName, setDisplayName] = useState('Placement Cell Admin');
  const [email, setEmail] = useState('placement@university.edu');
  const [department, setDepartment] = useState('Career Services');
  
  // Security settings
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  // Notification settings
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [studentVerifications, setStudentVerifications] = useState(true);
  const [poolUpdates, setPoolUpdates] = useState(true);
  const [recruiterRequests, setRecruiterRequests] = useState(true);
  const [weeklyReports, setWeeklyReports] = useState(true);
  
  // Preferences
  const [autoApproveStudents, setAutoApproveStudents] = useState(false);
  const [requireEmailVerification, setRequireEmailVerification] = useState(true);
  const [showDetailedAnalytics, setShowDetailedAnalytics] = useState(true);

  const handleSaveAccount = () => {
    alert('Account settings saved successfully!');
  };

  const handleChangePassword = () => {
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password changed successfully!');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleSaveNotifications = () => {
    alert('Notification preferences saved!');
  };

  const handleSavePreferences = () => {
    alert('Preferences saved successfully!');
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="placement_cell" userName="Placement Cell" userEmail="placement@university.edu" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-accent-crimson/20 to-primary-darkRed/20 rounded-xl border border-accent-crimson/30">
                <Settings className="h-6 w-6 text-accent-crimson" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Placement Cell Settings</h1>
                <p className="text-gray-400 mt-1">Manage your account and preferences</p>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6 border-b border-white/10">
            <button
              onClick={() => setActiveTab('account')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'account'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Account
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'security'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Security
            </button>
            <button
              onClick={() => setActiveTab('notifications')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'notifications'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Notifications
            </button>
            <button
              onClick={() => setActiveTab('preferences')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'preferences'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Preferences
            </button>
          </div>

          {/* Account Tab */}
          {activeTab === 'account' && (
            <div className="space-y-6">
              <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <User className="h-5 w-5 text-accent-crimson" />
                  <span>Account Information</span>
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Display Name
                    </label>
                    <input
                      type="text"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Department
                    </label>
                    <input
                      type="text"
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  onClick={handleSaveAccount}
                  className="mt-6 px-6 py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="space-y-6">
              <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Lock className="h-5 w-5 text-accent-crimson" />
                  <span>Change Password</span>
                </h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Current Password
                    </label>
                    <div className="relative">
                      <input
                        type={showCurrentPassword ? 'text' : 'password'}
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none pr-12"
                      />
                      <button
                        onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showCurrentPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNewPassword ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none pr-12"
                      />
                      <button
                        onClick={() => setShowNewPassword(!showNewPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showNewPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">
                      Confirm New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2 bg-primary-black border border-white/10 rounded-lg text-white focus:border-accent-crimson focus:outline-none pr-12"
                      />
                      <button
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                      >
                        {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleChangePassword}
                  className="mt-6 px-6 py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
                >
                  <Shield className="h-4 w-4" />
                  <span>Update Password</span>
                </button>
              </div>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Bell className="h-5 w-5 text-accent-crimson" />
                  <span>Notification Preferences</span>
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Email Notifications</p>
                      <p className="text-sm text-gray-400">Receive email updates</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={emailNotifications}
                        onChange={(e) => setEmailNotifications(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Student Verifications</p>
                      <p className="text-sm text-gray-400">New student verification requests</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={studentVerifications}
                        onChange={(e) => setStudentVerifications(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Pool Updates</p>
                      <p className="text-sm text-gray-400">Changes in talent pools</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={poolUpdates}
                        onChange={(e) => setPoolUpdates(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Recruiter Requests</p>
                      <p className="text-sm text-gray-400">New recruiter access requests</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={recruiterRequests}
                        onChange={(e) => setRecruiterRequests(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Weekly Reports</p>
                      <p className="text-sm text-gray-400">Weekly analytics digest</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={weeklyReports}
                        onChange={(e) => setWeeklyReports(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleSaveNotifications}
                  className="mt-6 px-6 py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Preferences</span>
                </button>
              </div>
            </div>
          )}

          {/* Preferences Tab */}
          {activeTab === 'preferences' && (
            <div className="space-y-6">
              <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
                <h2 className="text-xl font-semibold text-white mb-4 flex items-center space-x-2">
                  <Settings className="h-5 w-5 text-accent-crimson" />
                  <span>System Preferences</span>
                </h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Auto-Approve Students</p>
                      <p className="text-sm text-gray-400">Automatically verify eligible students</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={autoApproveStudents}
                        onChange={(e) => setAutoApproveStudents(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Require Email Verification</p>
                      <p className="text-sm text-gray-400">Students must verify email addresses</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={requireEmailVerification}
                        onChange={(e) => setRequireEmailVerification(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-primary-black rounded-lg border border-white/5">
                    <div>
                      <p className="font-medium text-white">Detailed Analytics</p>
                      <p className="text-sm text-gray-400">Show advanced metrics in dashboard</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={showDetailedAnalytics}
                        onChange={(e) => setShowDetailedAnalytics(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-accent-crimson"></div>
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleSavePreferences}
                  className="mt-6 px-6 py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center space-x-2"
                >
                  <Save className="h-4 w-4" />
                  <span>Save Preferences</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
