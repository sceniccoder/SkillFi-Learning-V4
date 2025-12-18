'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Mail, Lock, User, Building } from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    collegeName: '',
    company: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock registration - in production, this would call an API
    console.log('Registration data:', formData);
    
    // Redirect based on role
    if (formData.role === 'student') router.push('/student');
    else if (formData.role === 'placement_cell') router.push('/placement');
    else router.push('/recruiter');
  };

  return (
    <div className="min-h-screen bg-primary-black flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center space-x-2 mb-8">
          <div className="w-12 h-12 bg-red-gradient rounded-lg flex items-center justify-center">
            <span className="text-2xl font-bold">S</span>
          </div>
          <span className="text-3xl font-bold">SkillFi</span>
        </Link>

        {/* Registration Form */}
        <div className="card">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Create Account</h1>
            <p className="text-neutral-mediumGray">
              Start building your employability signals today
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray" size={20} />
                <input
                  type="text"
                  className="input-field pl-11 w-full"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray" size={20} />
                <input
                  type="email"
                  className="input-field pl-11 w-full"
                  placeholder="your.email@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray" size={20} />
                <input
                  type="password"
                  className="input-field pl-11 w-full"
                  placeholder="Create a strong password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                />
              </div>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">I am a...</label>
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'student' })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.role === 'student'
                      ? 'border-accent-crimson bg-accent-crimson/10 text-accent-crimson'
                      : 'border-neutral-mediumGray/30 text-neutral-mediumGray hover:border-accent-crimson/50'
                  }`}
                >
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'placement_cell' })}
                  className={`p-3 rounded-lg border-2 transition-all text-sm ${
                    formData.role === 'placement_cell'
                      ? 'border-accent-crimson bg-accent-crimson/10 text-accent-crimson'
                      : 'border-neutral-mediumGray/30 text-neutral-mediumGray hover:border-accent-crimson/50'
                  }`}
                >
                  College
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, role: 'recruiter' })}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    formData.role === 'recruiter'
                      ? 'border-accent-crimson bg-accent-crimson/10 text-accent-crimson'
                      : 'border-neutral-mediumGray/30 text-neutral-mediumGray hover:border-accent-crimson/50'
                  }`}
                >
                  Recruiter
                </button>
              </div>
            </div>

            {/* Conditional Fields */}
            {(formData.role === 'student' || formData.role === 'placement_cell') && (
              <div>
                <label className="block text-sm font-medium mb-2">College/University</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray" size={20} />
                  <input
                    type="text"
                    className="input-field pl-11 w-full"
                    placeholder="Your institution name"
                    value={formData.collegeName}
                    onChange={(e) => setFormData({ ...formData, collegeName: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            {formData.role === 'recruiter' && (
              <div>
                <label className="block text-sm font-medium mb-2">Company Name</label>
                <div className="relative">
                  <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-mediumGray" size={20} />
                  <input
                    type="text"
                    className="input-field pl-11 w-full"
                    placeholder="Your company name"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    required
                  />
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button type="submit" className="btn-primary w-full flex items-center justify-center">
              Create Account
              <ArrowRight className="ml-2" size={20} />
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-neutral-mediumGray">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-accent-crimson hover:underline font-medium">
                Sign In
              </Link>
            </p>
          </div>
        </div>

        {/* Trust Message */}
        <div className="mt-6 text-center">
          <p className="text-sm text-neutral-mediumGray">
            By registering, you agree to build your employability through ethical, consistent effort.
          </p>
        </div>
      </div>
    </div>
  );
}
