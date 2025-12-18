'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Mail, Lock, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      await login(formData.email, formData.password);
      
      // Get updated user from localStorage
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      
      // Redirect based on role
      if (user.role === 'student') router.push('/student');
      else if (user.role === 'placement_cell') router.push('/placement');
      else router.push('/recruiter');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-black via-neutral-darkGray to-primary-black flex items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-crimson/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-crimson/5 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <Link href="/" className="flex items-center justify-center space-x-3 mb-10 group">
          <div className="w-14 h-14 bg-red-gradient rounded-xl flex items-center justify-center shadow-lg shadow-accent-crimson/20 group-hover:shadow-accent-crimson/40 transition-all">
            <span className="text-2xl font-bold">S</span>
          </div>
          <span className="text-4xl font-bold tracking-tight">SkillFi</span>
        </Link>

        {/* Login Form Card */}
        <div className="card bg-neutral-darkGray border-neutral-mediumGray/30 shadow-2xl">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-white to-neutral-mediumGray bg-clip-text text-transparent">
              Welcome Back
            </h1>
            <p className="text-neutral-mediumGray text-lg">
              Continue building your employability
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start space-x-3 animate-shake">
              <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={20} />
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-neutral-lightGray">
                Email Address
              </label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-mediumGray group-focus-within:text-accent-crimson transition-colors z-10" size={20} />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-neutral-mediumGray/20 rounded-xl text-black placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson/50 transition-all font-medium"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-semibold text-neutral-lightGray">
                  Password
                </label>
                <Link 
                  href="/auth/forgot-password" 
                  className="text-sm text-accent-crimson hover:text-accent-crimson/80 transition-colors"
                >
                  Forgot?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-mediumGray group-focus-within:text-accent-crimson transition-colors z-10" size={20} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  className="w-full pl-12 pr-12 py-3.5 bg-white border-2 border-neutral-mediumGray/20 rounded-xl text-black placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson/50 transition-all font-medium"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-mediumGray hover:text-black transition-colors z-10"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 rounded border-neutral-mediumGray/30 bg-neutral-charcoal/50 text-accent-crimson focus:ring-accent-crimson focus:ring-offset-0"
              />
              <label htmlFor="remember" className="ml-2 text-sm text-neutral-mediumGray cursor-pointer">
                Remember me for 30 days
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full group relative overflow-hidden bg-red-gradient hover:shadow-lg hover:shadow-accent-crimson/30 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <span>{loading ? 'Signing in...' : 'Sign In'}</span>
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </form>

          {/* Register Link */}
          <div className="mt-8 pt-6 border-t border-neutral-mediumGray/20 text-center">
            <p className="text-neutral-mediumGray">
              Don't have an account?{' '}
              <Link 
                href="/auth/register" 
                className="text-accent-crimson hover:text-accent-crimson/80 font-semibold transition-colors"
              >
                Create Account
              </Link>
            </p>
          </div>
        </div>

        {/* Tagline */}
        <div className="mt-8 text-center">
          <p className="text-sm text-neutral-mediumGray italic">
            Where Employability Is Earned, Not Claimed.
          </p>
        </div>
      </div>
    </div>
  );
}
