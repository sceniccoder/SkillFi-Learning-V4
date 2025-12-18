'use client';

import React, { useEffect, useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { apiClient } from '@/lib/apiClient';
import { useRouter } from 'next/navigation';
import { Target, Clock, Award, CheckCircle, XCircle, AlertCircle, Code, BookOpen, TrendingUp, Zap, Trophy, Flame, Star, Swords, Users, Plus } from 'lucide-react';
import { format } from 'date-fns';

interface Task {
  id: string;
  title: string;
  description: string;
  task_type: string;
  credits: number;
  difficulty: string;
  estimated_time: number;
  deadline: string;
  skills: string[];
  submission_status?: string;
  submitted_at?: string;
  score?: number;
}

interface LearningPathway {
  id: string;
  title: string;
  language: string;
  totalLessons: number;
  completedLessons: number;
  credits: number;
  efficiency: number;
  streak: number;
  icon: string;
  color: string;
}

interface StudentProfile {
  name: string;
  email: string;
}

interface Friend {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'in-battle';
  rating: number;
  wins: number;
  losses: number;
  avatar: string;
}

interface BattleRoom {
  id: string;
  name: string;
  language: string;
  difficulty: 'easy' | 'medium' | 'hard';
  players: number;
  maxPlayers: number;
  status: 'waiting' | 'in-progress' | 'completed';
  createdBy: string;
}

export default function TasksPage() {
  // Student tasks and learning pathways component
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'pathways' | 'tasks' | 'battle'>('pathways');
  const [filter, setFilter] = useState<'all' | 'available' | 'submitted'>('all');
  const [submittingTaskId, setSubmittingTaskId] = useState<string | null>(null);
  const [showCreateRoom, setShowCreateRoom] = useState(false);
  const [roomConfig, setRoomConfig] = useState({
    name: '',
    language: 'javascript',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    maxPlayers: 2
  });

  // Mock learning pathways data
  const [learningPathways] = useState<LearningPathway[]>([
    {
      id: '1',
      title: 'JavaScript Mastery',
      language: 'JavaScript',
      totalLessons: 50,
      completedLessons: 23,
      credits: 230,
      efficiency: 87,
      streak: 12,
      icon: 'JS',
      color: 'bg-yellow-500'
    },
    {
      id: '2',
      title: 'Python Professional',
      language: 'Python',
      totalLessons: 45,
      completedLessons: 15,
      credits: 150,
      efficiency: 92,
      streak: 7,
      icon: 'PY',
      color: 'bg-blue-500'
    },
    {
      id: '3',
      title: 'React Development',
      language: 'React',
      totalLessons: 40,
      completedLessons: 8,
      credits: 80,
      efficiency: 78,
      streak: 3,
      icon: 'RX',
      color: 'bg-cyan-500'
    },
    {
      id: '4',
      title: 'Java Foundations',
      language: 'Java',
      totalLessons: 60,
      completedLessons: 0,
      credits: 0,
      efficiency: 0,
      streak: 0,
      icon: 'JV',
      color: 'bg-orange-500'
    }
  ]);

  // Mock friends data
  const [friends] = useState<Friend[]>([
    { id: '1', name: 'Rahul Kumar', status: 'online', rating: 1450, wins: 23, losses: 12, avatar: 'RK' },
    { id: '2', name: 'Ananya Singh', status: 'in-battle', rating: 1680, wins: 34, losses: 8, avatar: 'AS' },
    { id: '3', name: 'Arjun Patel', status: 'online', rating: 1320, wins: 18, losses: 15, avatar: 'AP' },
    { id: '4', name: 'Sneha Reddy', status: 'offline', rating: 1550, wins: 27, losses: 11, avatar: 'SR' },
    { id: '5', name: 'Vikram Mehta', status: 'online', rating: 1890, wins: 45, losses: 7, avatar: 'VM' },
  ]);

  // Mock battle rooms
  const [battleRooms] = useState<BattleRoom[]>([
    { id: '1', name: 'Quick JS Battle', language: 'JavaScript', difficulty: 'medium', players: 1, maxPlayers: 2, status: 'waiting', createdBy: 'Rahul Kumar' },
    { id: '2', name: 'Python Pro Arena', language: 'Python', difficulty: 'hard', players: 2, maxPlayers: 2, status: 'in-progress', createdBy: 'Ananya Singh' },
    { id: '3', name: 'Java Beginners', language: 'Java', difficulty: 'easy', players: 1, maxPlayers: 4, status: 'waiting', createdBy: 'Arjun Patel' },
  ]);

  const createBattleRoom = () => {
    if (!roomConfig.name) {
      alert('Please enter a room name');
      return;
    }
    // In production, this would call the API
    console.log('Creating battle room:', roomConfig);
    router.push('/student/battle-room/new');
    setShowCreateRoom(false);
  };

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth/login');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user]);

  const loadData = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        apiClient.setToken(token);
      }
      const [profileRes, tasksRes] = (await Promise.all([
        apiClient.getStudentProfile(),
        apiClient.getStudentTasks(),
      ])) as any[];
      setProfile(profileRes.profile);
      setTasks(tasksRes.tasks);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitTask = async (taskId: string) => {
    if (!confirm('Submit this task? Make sure you have completed all requirements.')) {
      return;
    }

    setSubmittingTaskId(taskId);
    try {
      await apiClient.submitTask(taskId, { 
        completedAt: new Date().toISOString(),
        notes: 'Task completed'
      });
      alert('Task submitted successfully! It will be reviewed by your placement cell.');
      await loadData();
    } catch (error: any) {
      alert(error.message || 'Failed to submit task');
    } finally {
      setSubmittingTaskId(null);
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

  const filteredTasks = tasks.filter(task => {
    if (filter === 'available') return !task.submission_status;
    if (filter === 'submitted') return task.submission_status;
    return true;
  });

  const getTaskTypeIcon = (type: string) => {
    switch (type) {
      case 'technical_task': return <Target className="text-accent-crimson" size={20} />;
      case 'aptitude': return <Award className="text-blue-500" size={20} />;
      case 'interview_sim': return <AlertCircle className="text-yellow-500" size={20} />;
      default: return <Target className="text-accent-crimson" size={20} />;
    }
  };

  const getStatusBadge = (status?: string) => {
    if (!status) return null;
    
    const badges = {
      pending: { icon: <Clock size={14} />, text: 'Under Review', color: 'bg-yellow-500/20 text-yellow-500' },
      approved: { icon: <CheckCircle size={14} />, text: 'Approved', color: 'bg-green-500/20 text-green-500' },
      rejected: { icon: <XCircle size={14} />, text: 'Rejected', color: 'bg-red-500/20 text-red-500' },
    };
    
    const badge = badges[status as keyof typeof badges];
    if (!badge) return null;
    
    return (
      <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${badge.color}`}>
        {badge.icon}
        <span className="text-sm font-medium">{badge.text}</span>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Learning & Opportunities</h1>
            <p className="text-neutral-mediumGray">
              Master programming languages through interactive pathways with credit tracking and efficiency metrics.
            </p>
          </div>

          {/* Main Tabs */}
          <div className="flex space-x-4 mb-8 border-b border-neutral-mediumGray/20">
            <button
              onClick={() => setActiveTab('pathways')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'pathways'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <BookOpen size={20} />
              <span>Learning Pathways</span>
            </button>
            <button
              onClick={() => setActiveTab('battle')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'battle'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <Swords size={20} />
              <span>Battle Room</span>
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className={`px-6 py-3 font-semibold transition-colors flex items-center space-x-2 ${
                activeTab === 'tasks'
                  ? 'border-b-2 border-accent-crimson text-accent-crimson'
                  : 'text-neutral-mediumGray hover:text-white'
              }`}
            >
              <Target size={20} />
              <span>One-Time Tasks</span>
            </button>
          </div>

          {/* Learning Pathways Section */}
          {activeTab === 'pathways' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {learningPathways.map((pathway) => {
                  const progress = (pathway.completedLessons / pathway.totalLessons) * 100;
                  
                  return (
                    <div key={pathway.id} className="card hover:border-accent-crimson/50 transition-all cursor-pointer">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className={`w-16 h-16 ${pathway.color} rounded-xl flex items-center justify-center`}>
                            <span className="text-2xl font-bold text-white">{pathway.icon}</span>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold mb-1">{pathway.title}</h3>
                            <p className="text-neutral-mediumGray text-sm mb-3">
                              {pathway.completedLessons}/{pathway.totalLessons} lessons completed
                            </p>
                            
                            {/* Progress Bar */}
                            <div className="w-full bg-neutral-charcoal rounded-full h-2 mb-4">
                              <div 
                                className={`h-full ${pathway.color} rounded-full transition-all duration-300`}
                                style={{ width: `${progress}%` }}
                              />
                            </div>
                            
                            {/* Stats */}
                            <div className="grid grid-cols-3 gap-3">
                              <div className="bg-neutral-charcoal rounded-lg p-3">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Award className="text-accent-crimson" size={16} />
                                  <span className="text-xs text-neutral-mediumGray">Credits</span>
                                </div>
                                <p className="text-lg font-bold">{pathway.credits}</p>
                              </div>
                              
                              <div className="bg-neutral-charcoal rounded-lg p-3">
                                <div className="flex items-center space-x-2 mb-1">
                                  <TrendingUp className="text-green-500" size={16} />
                                  <span className="text-xs text-neutral-mediumGray">Efficiency</span>
                                </div>
                                <p className="text-lg font-bold">{pathway.efficiency}%</p>
                              </div>
                              
                              <div className="bg-neutral-charcoal rounded-lg p-3">
                                <div className="flex items-center space-x-2 mb-1">
                                  <Flame className="text-orange-500" size={16} />
                                  <span className="text-xs text-neutral-mediumGray">Streak</span>
                                </div>
                                <p className="text-lg font-bold">{pathway.streak} days</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        onClick={() => router.push(`/student/coding-platform/${pathway.id}`)}
                        className="w-full btn-primary flex items-center justify-center space-x-2"
                      >
                        <Code size={18} />
                        <span>{pathway.completedLessons > 0 ? 'Continue Learning' : 'Start Pathway'}</span>
                      </button>
                    </div>
                  );
                })}
              </div>
              
              {/* Gamification Stats */}
              <div className="card bg-gradient-to-r from-accent-crimson/10 to-purple-500/10 border-accent-crimson/30">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">Your Learning Stats</h3>
                    <p className="text-neutral-mediumGray">Track your progress and achievements</p>
                  </div>
                  <Trophy className="text-accent-crimson" size={48} />
                </div>
                
                <div className="grid grid-cols-4 gap-4 mt-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-accent-crimson/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Star className="text-accent-crimson" size={28} />
                    </div>
                    <p className="text-2xl font-bold">46</p>
                    <p className="text-sm text-neutral-mediumGray">Total Lessons</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Award className="text-yellow-500" size={28} />
                    </div>
                    <p className="text-2xl font-bold">460</p>
                    <p className="text-sm text-neutral-mediumGray">Credits Earned</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Zap className="text-green-500" size={28} />
                    </div>
                    <p className="text-2xl font-bold">86%</p>
                    <p className="text-sm text-neutral-mediumGray">Avg Efficiency</p>
                  </div>
                  
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      <Flame className="text-orange-500" size={28} />
                    </div>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-sm text-neutral-mediumGray">Day Streak</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Battle Room Section */}
          {activeTab === 'battle' && (
            <div className="grid grid-cols-3 gap-6">
              {/* Friends List */}
              <div className="col-span-1 space-y-4">
                <div className="card">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold flex items-center space-x-2">
                      <Users size={20} />
                      <span>Friends</span>
                    </h3>
                    <span className="text-sm text-neutral-mediumGray">{friends.filter(f => f.status === 'online').length} online</span>
                  </div>
                  
                  <div className="space-y-2">
                    {friends.map((friend) => (
                      <div key={friend.id} className="p-3 bg-neutral-charcoal rounded-lg hover:bg-neutral-darkGray/50 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="relative">
                              <div className="w-10 h-10 bg-accent-crimson/20 rounded-full flex items-center justify-center">
                                <span className="font-semibold text-sm">{friend.avatar}</span>
                              </div>
                              <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-neutral-charcoal ${
                                friend.status === 'online' ? 'bg-green-500' :
                                friend.status === 'in-battle' ? 'bg-yellow-500' :
                                'bg-neutral-mediumGray'
                              }`} />
                            </div>
                            <div>
                              <p className="font-semibold text-sm">{friend.name}</p>
                              <p className="text-xs text-neutral-mediumGray">Rating: {friend.rating}</p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-neutral-mediumGray">
                          <span>{friend.wins}W - {friend.losses}L</span>
                          {friend.status === 'online' && (
                            <button 
                              onClick={() => router.push('/student/battle-room/new')}
                              className="text-accent-crimson hover:text-accent-darkCrimson"
                            >
                              Challenge
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Create Room Button */}
                <button
                  onClick={() => setShowCreateRoom(true)}
                  className="w-full btn-primary flex items-center justify-center space-x-2"
                >
                  <Plus size={18} />
                  <span>Create Battle Room</span>
                </button>
              </div>

              {/* Battle Rooms */}
              <div className="col-span-2 space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold flex items-center space-x-2">
                    <Swords size={24} />
                    <span>Active Battle Rooms</span>
                  </h3>
                </div>

                <div className="space-y-4">
                  {battleRooms.map((room) => (
                    <div key={room.id} className="card hover:border-accent-crimson/50 transition-all">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h4 className="text-xl font-semibold">{room.name}</h4>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                              room.status === 'waiting' ? 'bg-green-500/20 text-green-500' :
                              room.status === 'in-progress' ? 'bg-yellow-500/20 text-yellow-500' :
                              'bg-neutral-mediumGray/20 text-neutral-mediumGray'
                            }`}>
                              {room.status === 'waiting' ? 'Waiting' : room.status === 'in-progress' ? 'In Progress' : 'Completed'}
                            </span>
                          </div>
                          
                          <p className="text-sm text-neutral-mediumGray mb-3">Created by {room.createdBy}</p>
                          
                          <div className="flex items-center space-x-6 text-sm">
                            <div className="flex items-center space-x-2">
                              <Code size={16} className="text-accent-crimson" />
                              <span>{room.language}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-0.5 rounded text-xs ${
                                room.difficulty === 'hard' ? 'bg-red-500/20 text-red-500' :
                                room.difficulty === 'medium' ? 'bg-yellow-500/20 text-yellow-500' :
                                'bg-green-500/20 text-green-500'
                              }`}>
                                {room.difficulty}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Users size={16} />
                              <span>{room.players}/{room.maxPlayers} Players</span>
                            </div>
                          </div>
                        </div>
                        
                        {room.status === 'waiting' && (
                          <button
                            onClick={() => router.push(`/student/battle-room/${room.id}`)}
                            className="btn-primary ml-4"
                          >
                            Join Battle
                          </button>
                        )}
                        {room.status === 'in-progress' && (
                          <button
                            disabled
                            className="btn-secondary ml-4 opacity-50 cursor-not-allowed"
                          >
                            In Progress
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Battle Stats */}
                <div className="card bg-gradient-to-r from-purple-500/10 to-accent-crimson/10 border-purple-500/30">
                  <h3 className="text-xl font-bold mb-4">Your Battle Stats</h3>
                  
                  <div className="grid grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Trophy className="text-green-500" size={28} />
                      </div>
                      <p className="text-2xl font-bold">18</p>
                      <p className="text-sm text-neutral-mediumGray">Total Wins</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <XCircle className="text-red-500" size={28} />
                      </div>
                      <p className="text-2xl font-bold">7</p>
                      <p className="text-sm text-neutral-mediumGray">Losses</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Star className="text-yellow-500" size={28} />
                      </div>
                      <p className="text-2xl font-bold">1520</p>
                      <p className="text-sm text-neutral-mediumGray">Rating</p>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-16 h-16 bg-accent-crimson/20 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Flame className="text-accent-crimson" size={28} />
                      </div>
                      <p className="text-2xl font-bold">5</p>
                      <p className="text-sm text-neutral-mediumGray">Win Streak</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Create Room Modal */}
          {showCreateRoom && (
            <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50">
              <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl p-8 max-w-md w-full">
                <h2 className="text-2xl font-bold mb-6">Create Battle Room</h2>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Room Name</label>
                    <input
                      type="text"
                      value={roomConfig.name}
                      onChange={(e) => setRoomConfig({ ...roomConfig, name: e.target.value })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white placeholder:text-neutral-mediumGray focus:outline-none focus:border-accent-crimson"
                      placeholder="Enter room name"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Programming Language</label>
                    <select
                      value={roomConfig.language}
                      onChange={(e) => setRoomConfig({ ...roomConfig, language: e.target.value })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-crimson"
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                      <option value="react">React</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Difficulty Level</label>
                    <div className="grid grid-cols-3 gap-3">
                      {(['easy', 'medium', 'hard'] as const).map((diff) => (
                        <button
                          key={diff}
                          onClick={() => setRoomConfig({ ...roomConfig, difficulty: diff })}
                          className={`py-2 rounded-lg font-medium transition-colors ${
                            roomConfig.difficulty === diff
                              ? diff === 'easy' ? 'bg-green-500 text-white' :
                                diff === 'medium' ? 'bg-yellow-500 text-black' :
                                'bg-red-500 text-white'
                              : 'bg-neutral-charcoal text-neutral-mediumGray hover:bg-neutral-charcoal/70'
                          }`}
                        >
                          {diff.charAt(0).toUpperCase() + diff.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2">Max Players</label>
                    <select
                      value={roomConfig.maxPlayers}
                      onChange={(e) => setRoomConfig({ ...roomConfig, maxPlayers: Number(e.target.value) })}
                      className="w-full bg-neutral-charcoal border border-neutral-mediumGray/20 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-crimson"
                    >
                      <option value={2}>2 Players (1v1)</option>
                      <option value={4}>4 Players</option>
                      <option value={8}>8 Players</option>
                    </select>
                  </div>
                </div>
                
                <div className="flex space-x-3">
                  <button
                    onClick={() => setShowCreateRoom(false)}
                    className="flex-1 btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={createBattleRoom}
                    className="flex-1 btn-primary"
                  >
                    Create Room
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Tasks Section */}
          {activeTab === 'tasks' && (
            <>
              {/* Filter Tabs */}
              <div className="flex space-x-4 mb-6 border-b border-neutral-mediumGray/20">
                {['all', 'available', 'submitted'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setFilter(tab as any)}
                    className={`px-4 py-2 font-medium capitalize transition-colors ${
                      filter === tab
                        ? 'border-b-2 border-accent-crimson text-accent-crimson'
                        : 'text-neutral-mediumGray hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tasks Grid */}
              <div className="space-y-6">
                {filteredTasks.length === 0 ? (
                  <div className="card text-center py-12">
                    <p className="text-neutral-mediumGray">No tasks found.</p>
                  </div>
                ) : (
                  filteredTasks.map((task) => (
                    <div key={task.id} className="card hover:border-accent-crimson/50 transition-all">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-start space-x-4 flex-1">
                          <div className="w-12 h-12 bg-neutral-charcoal rounded-lg flex items-center justify-center">
                            {getTaskTypeIcon(task.task_type)}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-xl font-semibold">{task.title}</h3>
                              {getStatusBadge(task.submission_status)}
                            </div>
                            <p className="text-neutral-mediumGray mb-3">{task.description}</p>
                            
                            {/* Skills */}
                            {task.skills && task.skills.length > 0 && (
                              <div className="flex flex-wrap gap-2 mb-3">
                                {task.skills.map((skill, idx) => (
                                  <span
                                    key={idx}
                                    className="px-2 py-1 bg-neutral-charcoal rounded text-xs text-neutral-mediumGray"
                                  >
                                    {skill}
                                  </span>
                                ))}
                              </div>
                            )}

                            {/* Meta Info */}
                            <div className="flex items-center space-x-6 text-sm text-neutral-mediumGray">
                              <div className="flex items-center space-x-2">
                                <Award size={16} />
                                <span>{task.credits} credits</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Clock size={16} />
                                <span>{task.estimated_time} min</span>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className={`px-2 py-0.5 rounded text-xs ${
                                  task.difficulty === 'advanced' ? 'bg-red-500/20 text-red-500' :
                                  task.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-500' :
                                  'bg-green-500/20 text-green-500'
                                }`}>
                                  {task.difficulty}
                                </span>
                              </div>
                              {task.deadline && (
                                <div className="flex items-center space-x-2">
                                  <span>Due: {format(new Date(task.deadline), 'MMM dd, yyyy')}</span>
                                </div>
                              )}
                            </div>

                            {task.submission_status === 'approved' && task.score && (
                              <div className="mt-3 p-3 bg-green-500/10 border border-green-500/20 rounded">
                                <p className="text-sm text-green-500">
                                  Score: {task.score}/100 - Credits earned!
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {!task.submission_status && (
                          <button
                            onClick={() => handleSubmitTask(task.id)}
                            disabled={submittingTaskId === task.id}
                            className="btn-primary ml-4"
                          >
                            {submittingTaskId === task.id ? 'Submitting...' : 'Submit Task'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
