'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { 
  Code, 
  Lock, 
  CheckCircle, 
  Zap, 
  TrendingUp, 
  Clock,
  Award,
  Sparkles,
  ArrowRight,
  Trophy
} from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';

// Conditional monaco-editor import - will be installed separately
let Editor: any;
try {
  Editor = require('@monaco-editor/react').default;
} catch {
  // Fallback to textarea if monaco not installed
  Editor = ({ value, onChange, language }: any) => (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-96 bg-neutral-charcoal text-white font-mono p-4 rounded-lg"
      placeholder={`Write your ${language} code here...`}
    />
  );
}

interface Question {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  max_credits: number;
  level_name: string;
  level_number: number;
  position: number;
  student_efficiency?: number;
  student_credits?: number;
  submitted_at?: string;
}

interface Level {
  id: string;
  level_number: number;
  level_name: string;
  total_credits_available: number;
  credits_required_to_unlock: number;
}

interface Progress {
  currentLevel: number;
  currentLevelCredits: number;
  totalCredits: number;
  unlockedLevels: number[];
}

export default function PoolQuestionsPage() {
  const params = useParams();
  const router = useRouter();
  const poolId = params?.poolId as string;
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [selectedQuestion, setSelectedQuestion] = useState<Question | null>(null);
  const [code, setCode] = useState('// Write your solution here\n');
  const [language, setLanguage] = useState('javascript');
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions();
  }, [poolId]);

  const fetchQuestions = async () => {
    try {
      const response = await fetch(`/api/pool/questions/${poolId}`);
      const data = await response.json();
      
      if (data.success) {
        setQuestions(data.questions);
        setLevels(data.levels);
        setProgress(data.progress);
      }
    } catch (error) {
      console.error('Error fetching questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedQuestion || !code.trim()) return;
    
    setSubmitting(true);
    setResult(null);
    
    try {
      const response = await fetch('/api/pool/submit-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: selectedQuestion.id,
          code,
          language,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setResult(data);
        // Refresh questions to update submission status
        await fetchQuestions();
      } else {
        setResult({ error: data.error || 'Submission failed' });
      }
    } catch (error) {
      setResult({ error: 'Network error. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  const isQuestionLocked = (question: Question) => {
    return !progress?.unlockedLevels.includes(question.level_number);
  };

  const isQuestionSolved = (question: Question) => {
    return !!question.submitted_at;
  };

  const getNextLevelProgress = () => {
    if (!progress || !levels.length) return null;
    
    const currentLevel = levels.find(l => l.level_number === progress.currentLevel);
    const nextLevel = levels.find(l => l.level_number === progress.currentLevel + 1);
    
    if (!currentLevel || !nextLevel) return null;
    
    const progressPercent = (progress.currentLevelCredits / nextLevel.credits_required_to_unlock) * 100;
    
    return {
      currentLevel: currentLevel.level_name,
      nextLevel: nextLevel.level_name,
      current: progress.currentLevelCredits,
      required: nextLevel.credits_required_to_unlock,
      percent: Math.min(progressPercent, 100),
    };
  };

  const nextLevelProgress = getNextLevelProgress();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-primary-black">
        <div className="text-neutral-mediumGray">Loading questions...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName="Student" userEmail="student@university.edu" />
      
      <main className="flex-1 overflow-y-auto minimal-scrollbar">
        <div className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="dashboard-header flex items-center gap-3">
              <Code className="text-accent-neonBlue" />
              Pool Challenge Questions
            </h1>
            <p className="text-neutral-mediumGray">
              Solve questions efficiently to earn credits. Higher efficiency = More credits!
            </p>
          </div>

          {/* Progress Overview */}
          {progress && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="metric-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-mediumGray">Total Credits</span>
                  <Zap className="text-accent-brightYellow" size={20} />
                </div>
                <p className="text-3xl font-bold">{progress.totalCredits}</p>
              </div>

              <div className="metric-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-mediumGray">Current Level</span>
                  <Award className="text-accent-neonPurple" size={20} />
                </div>
                <p className="text-3xl font-bold">Level {progress.currentLevel}</p>
              </div>

              <div className="metric-card">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-mediumGray">Questions Solved</span>
                  <CheckCircle className="text-status-high" size={20} />
                </div>
                <p className="text-3xl font-bold">
                  {questions.filter(q => q.submitted_at).length}/{questions.length}
                </p>
              </div>
            </div>
          )}

          {/* Next Level Progress */}
          {nextLevelProgress && (
            <div className="card mb-8">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold">Progress to {nextLevelProgress.nextLevel}</h3>
                  <p className="text-sm text-neutral-mediumGray">
                    {nextLevelProgress.current} / {nextLevelProgress.required} credits
                  </p>
                </div>
                <TrendingUp className="text-accent-neonBlue" size={24} />
              </div>
              <div className="w-full bg-neutral-darkGray rounded-full h-4 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent-neonBlue to-accent-neonPurple transition-all duration-500"
                  style={{ width: `${nextLevelProgress.percent}%` }}
                />
              </div>
              <p className="text-xs text-neutral-mediumGray mt-2">
                {Math.round(nextLevelProgress.percent)}% complete
              </p>
            </div>
          )}

          {/* Leaderboard Button */}
          <button
            onClick={() => router.push(`/student/pools/leaderboard/${poolId}`)}
            className="btn-primary mb-8 flex items-center gap-2"
          >
            <Trophy size={20} />
            View Leaderboard
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Questions List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold mb-4">Available Questions</h2>
              
              {levels.map(level => {
                const levelQuestions = questions.filter(q => q.level_number === level.level_number);
                const isLevelLocked = !progress?.unlockedLevels.includes(level.level_number);
                
                return (
                  <div key={level.id} className="space-y-3">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold text-accent-neonBlue">
                        {level.level_name}
                      </h3>
                      {isLevelLocked && <Lock size={16} className="text-neutral-mediumGray" />}
                    </div>
                    
                    {levelQuestions.map(question => {
                      const locked = isQuestionLocked(question);
                      const solved = isQuestionSolved(question);
                      
                      return (
                        <div
                          key={question.id}
                          onClick={() => !locked && setSelectedQuestion(question)}
                          className={`card cursor-pointer transition-all ${
                            selectedQuestion?.id === question.id
                              ? 'border-2 border-accent-neonBlue'
                              : 'border border-transparent hover:border-neutral-mediumGray'
                          } ${locked ? 'opacity-50 cursor-not-allowed' : ''}`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {solved ? (
                                  <CheckCircle className="text-status-high" size={20} />
                                ) : locked ? (
                                  <Lock className="text-neutral-mediumGray" size={20} />
                                ) : (
                                  <Code className="text-accent-neonBlue" size={20} />
                                )}
                                <h4 className="font-semibold">{question.title}</h4>
                              </div>
                              
                              <div className="flex items-center gap-4 text-sm">
                                <span className={`px-2 py-1 rounded text-xs ${
                                  question.difficulty === 'easy'
                                    ? 'bg-status-high/20 text-status-high'
                                    : question.difficulty === 'medium'
                                    ? 'bg-status-medium/20 text-status-medium'
                                    : 'bg-status-low/20 text-status-low'
                                }`}>
                                  {question.difficulty}
                                </span>
                                
                                <span className="text-neutral-mediumGray flex items-center gap-1">
                                  <Zap size={14} className="text-accent-brightYellow" />
                                  {solved ? question.student_credits : question.max_credits} credits
                                </span>
                                
                                {solved && question.student_efficiency && (
                                  <span className="text-status-high flex items-center gap-1">
                                    <Sparkles size={14} />
                                    {question.student_efficiency}% efficient
                                  </span>
                                )}
                              </div>
                            </div>
                            
                            {!locked && !solved && (
                              <ArrowRight className="text-accent-neonBlue" size={20} />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Code Editor */}
            <div className="card sticky top-8 h-fit">
              {selectedQuestion ? (
                <>
                  <div className="mb-4">
                    <h3 className="text-xl font-semibold mb-2">{selectedQuestion.title}</h3>
                    <p className="text-neutral-mediumGray text-sm mb-4">
                      {selectedQuestion.description}
                    </p>
                    
                    <div className="flex items-center gap-4 text-sm mb-4">
                      <span className="text-accent-brightYellow flex items-center gap-1">
                        <Zap size={14} />
                        Max {selectedQuestion.max_credits} credits
                      </span>
                      <span className="text-neutral-mediumGray">
                        Based on code efficiency
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium mb-2">Language</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full px-4 py-2 bg-neutral-darkGray rounded-lg text-neutral-lightGray"
                      disabled={submitting}
                    >
                      <option value="javascript">JavaScript</option>
                      <option value="python">Python</option>
                      <option value="java">Java</option>
                      <option value="cpp">C++</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <Editor
                      height="400px"
                      language={language}
                      value={code}
                      onChange={(value: string | undefined) => setCode(value || '')}
                      theme="vs-dark"
                      options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: 'on',
                        scrollBeyondLastLine: false,
                      }}
                    />
                  </div>

                  <button
                    onClick={handleSubmit}
                    disabled={submitting || !code.trim() || isQuestionSolved(selectedQuestion)}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <>
                        <Clock className="animate-spin" size={20} />
                        Analyzing Code...
                      </>
                    ) : isQuestionSolved(selectedQuestion) ? (
                      <>
                        <CheckCircle size={20} />
                        Already Submitted
                      </>
                    ) : (
                      <>
                        <Sparkles size={20} />
                        Submit & Check Efficiency
                      </>
                    )}
                  </button>

                  {/* Results */}
                  {result && (
                    <div className={`mt-4 p-4 rounded-lg ${
                      result.error
                        ? 'bg-status-low/20 border border-status-low'
                        : 'bg-status-high/20 border border-status-high'
                    }`}>
                      {result.error ? (
                        <p className="text-status-low">{result.error}</p>
                      ) : (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-semibold">Efficiency Score:</span>
                            <span className="text-2xl font-bold text-status-high">
                              {result.efficiency.efficiencyScore}%
                            </span>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <span className="font-semibold">Credits Earned:</span>
                            <span className="text-xl font-bold text-accent-brightYellow flex items-center gap-1">
                              <Zap size={18} />
                              {result.efficiency.creditsEarned}
                            </span>
                          </div>

                          <div className="text-sm space-y-1">
                            <p>Time Complexity: <span className="font-mono">{result.efficiency.timeComplexity}</span></p>
                            <p>Space Complexity: <span className="font-mono">{result.efficiency.spaceComplexity}</span></p>
                          </div>

                          {result.levelUnlocked && (
                            <div className="bg-accent-neonBlue/20 border border-accent-neonBlue p-3 rounded-lg mt-3">
                              <p className="font-semibold text-accent-neonBlue">
                                🎉 {result.message}
                              </p>
                            </div>
                          )}

                          {result.aiReview?.suggestions && (
                            <div className="mt-3">
                              <p className="font-semibold mb-2">Suggestions:</p>
                              <ul className="list-disc list-inside space-y-1 text-sm text-neutral-mediumGray">
                                {result.efficiency.suggestions.map((suggestion: string, i: number) => (
                                  <li key={i}>{suggestion}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-12 text-neutral-mediumGray">
                  <Code size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Select a question to start coding</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
