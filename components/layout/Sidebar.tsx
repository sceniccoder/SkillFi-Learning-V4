'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Target, 
  Calendar,
  Settings,
  LogOut,
  Users,
  Shield,
  Briefcase,
  BarChart3,
  UserCheck,
  MessageCircle,
  Brain,
} from 'lucide-react';

interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  role: 'student' | 'placement_cell' | 'recruiter';
  userName: string;
  userEmail: string;
}

export function Sidebar({ role, userName, userEmail }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/auth/login');
  };

  const studentNavItems: NavItem[] = [
    { label: 'Dashboard', href: '/student', icon: <LayoutDashboard size={20} /> },
    { label: 'My Profile', href: '/student/profile', icon: <UserCheck size={20} /> },
    { label: 'Employability', href: '/student/employability', icon: <TrendingUp size={20} /> },
    { label: 'Tasks & Opportunities', href: '/student/tasks', icon: <Target size={20} /> },
    { label: 'Aptitude Training', href: '/student/aptitude', icon: <Brain size={20} /> },
    { label: 'Talent Pools', href: '/student/pools', icon: <Users size={20} /> },
    { label: 'Activity Timeline', href: '/student/timeline', icon: <Calendar size={20} /> },
  ];

  const placementCellNavItems: NavItem[] = [
    { label: 'Dashboard', href: '/placement', icon: <LayoutDashboard size={20} /> },
    { label: 'Skill Matcher', href: '/placement/skill-matcher', icon: <Target size={20} /> },
    { label: 'Student Verification', href: '/placement/verification', icon: <UserCheck size={20} /> },
    { label: 'Talent Pools', href: '/placement/pools', icon: <Users size={20} /> },
    { label: 'Analytics', href: '/placement/analytics', icon: <BarChart3 size={20} /> },
    { label: 'Recruiters', href: '/placement/recruiters', icon: <Briefcase size={20} /> },
  ];

  const recruiterNavItems: NavItem[] = [
    { label: 'Dashboard', href: '/recruiter', icon: <LayoutDashboard size={20} /> },
    { label: 'Talent Pools', href: '/recruiter/pools', icon: <Users size={20} /> },
    { label: 'Active Roles', href: '/recruiter/roles', icon: <Briefcase size={20} /> },
    { label: 'Shortlisted', href: '/recruiter/shortlisted', icon: <Target size={20} /> },
    { label: 'Analytics', href: '/recruiter/analytics', icon: <BarChart3 size={20} /> },
  ];

  const navItems = 
    role === 'student' ? studentNavItems :
    role === 'placement_cell' ? placementCellNavItems :
    recruiterNavItems;

  return (
    <div className="w-64 h-screen bg-neutral-darkGray border-r border-neutral-mediumGray/20 flex flex-col sticky top-0">
      {/* Logo */}
      <div className="p-6 border-b border-neutral-mediumGray/20 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-red-gradient rounded-lg flex items-center justify-center">
            <span className="text-2xl font-bold">S</span>
          </div>
          <span className="text-2xl font-bold">SkillFi</span>
        </div>
      </div>

      {/* User Info */}
      <div className="p-6 border-b border-neutral-mediumGray/20 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-accent-crimson/20 rounded-full flex items-center justify-center">
            <span className="text-lg font-semibold text-accent-crimson">
              {userName.charAt(0)}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{userName}</p>
            <p className="text-xs text-neutral-mediumGray truncate">{userEmail}</p>
          </div>
        </div>
        
        {role === 'student' && (
          <div className="mt-3 flex items-center space-x-2">
            <Shield className="text-status-high" size={14} />
            <span className="text-xs text-status-high">Verified</span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto minimal-scrollbar p-4">
        <ul className="space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`
                    flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-accent-crimson text-white' 
                      : 'text-neutral-lightGray hover:bg-neutral-mediumGray/10 hover:text-white'
                    }
                  `}
                >
                  {item.icon}
                  <span className="font-medium">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-neutral-mediumGray/20 space-y-2 flex-shrink-0">
        <Link
          href={role === 'placement_cell' ? '/placement/settings' : '/settings'}
          className="flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-lightGray hover:bg-neutral-mediumGray/10 hover:text-white transition-all duration-200"
        >
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </Link>
        
        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-neutral-lightGray hover:bg-accent-crimson/20 hover:text-accent-crimson transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}
