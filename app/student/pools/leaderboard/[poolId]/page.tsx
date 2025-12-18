'use client';

import React, { useState, useEffect } from 'react';
import { Trophy, Zap, TrendingUp, Award, Code, Clock } from 'lucide-react';
import { useParams } from 'next/navigation';

interface LeaderboardEntry {
  current_rank: number;
  student_name: string;
  student_id: string;
  total_credits: number;
  average_efficiency: number;
  questions_solved: number;
  employability_score: number;
  consistency_score: number;
  learning_velocity: number;
  last_updated: string;
}

interface PoolStats {
  total_students: number;
  avg_efficiency: number;
  total_questions_solved: number;
  avg_employability: number;
}

export default function PoolLeaderboard() {
  const params = useParams();
  const poolId = params?.poolId as string;
  
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [stats, setStats] = useState<PoolStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'top10' | 'top50'>('all');

  useEffect(() => {
    fetchLeaderboard();
  }, [poolId]);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(`/api/pool/leaderboard/${poolId}`);
      const data = await response.json();
      
      if (data.success) {
        setLeaderboard(data.leaderboard);
        setStats(data.stats);
      }
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFilteredLeaderboard = () => {
    switch (filter) {
      case 'top10':
        return leaderboard.slice(0, 10);
      case 'top50':
        return leaderboard.slice(0, 50);
      default:
        return leaderboard;
    }
  };

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-status-high';
    if (efficiency >= 75) return 'text-status-medium';
    return 'text-status-low';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-primary-black">
        <div className="text-neutral-mediumGray">Loading leaderboard...</div>
      </div>
    );
  }

  const filteredData = getFilteredLeaderboard();

  return (
    <div className="min-h-screen bg-primary-black p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="dashboard-header flex items-center gap-3">
            <Trophy className="text-accent-neonBlue" size={32} />
            Efficiency Leaderboard
          </h1>
          <p className="text-neutral-mediumGray">
            Compete with your peers through code efficiency and earn credits based on performance
          </p>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="metric-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-mediumGray">Total Students</span>
                <Award className="text-accent-neonBlue" size={20} />
              </div>
              <p className="text-3xl font-bold">{stats.total_students}</p>
            </div>

            <div className="metric-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-mediumGray">Avg Efficiency</span>
                <TrendingUp className="text-status-high" size={20} />
              </div>
              <p className="text-3xl font-bold">{stats.avg_efficiency}%</p>
            </div>

            <div className="metric-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-mediumGray">Questions Solved</span>
                <Code className="text-accent-neonPurple" size={20} />
              </div>
              <p className="text-3xl font-bold">{stats.total_questions_solved}</p>
            </div>

            <div className="metric-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-neutral-mediumGray">Avg Employability</span>
                <Zap className="text-accent-brightYellow" size={20} />
              </div>
              <p className="text-3xl font-bold">{stats.avg_employability}</p>
            </div>
          </div>
        )}

        {/* Filter Buttons */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === 'all'
                ? 'bg-accent-neonBlue text-primary-black'
                : 'bg-neutral-darkGray text-neutral-lightGray hover:bg-neutral-mediumGray'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('top10')}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === 'top10'
                ? 'bg-accent-neonBlue text-primary-black'
                : 'bg-neutral-darkGray text-neutral-lightGray hover:bg-neutral-mediumGray'
            }`}
          >
            Top 10
          </button>
          <button
            onClick={() => setFilter('top50')}
            className={`px-4 py-2 rounded-lg transition-all ${
              filter === 'top50'
                ? 'bg-accent-neonBlue text-primary-black'
                : 'bg-neutral-darkGray text-neutral-lightGray hover:bg-neutral-mediumGray'
            }`}
          >
            Top 50
          </button>
        </div>

        {/* Leaderboard Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-neutral-darkGray">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-lightGray">Rank</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-neutral-lightGray">Student</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Efficiency</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Credits</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Questions</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Employability</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Consistency</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-neutral-lightGray">Velocity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-darkGray">
                {filteredData.map((entry) => (
                  <tr
                    key={entry.student_id}
                    className="hover:bg-neutral-darkGray/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <span className="text-2xl font-bold">
                        {getRankBadge(entry.current_rank)}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-neutral-lightGray">
                          {entry.student_name}
                        </p>
                        <p className="text-xs text-neutral-mediumGray">
                          Last active: {new Date(entry.last_updated).toLocaleDateString()}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${getEfficiencyColor(entry.average_efficiency)}`}>
                        {entry.average_efficiency}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <Zap className="text-accent-brightYellow" size={16} />
                        <span className="font-semibold">{entry.total_credits}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold">{entry.questions_solved}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold">{entry.employability_score}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold">{entry.consistency_score}</span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="font-semibold">{entry.learning_velocity}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredData.length === 0 && (
          <div className="text-center py-12 text-neutral-mediumGray">
            No leaderboard data available yet. Start solving questions to appear here!
          </div>
        )}
      </div>
    </div>
  );
}
