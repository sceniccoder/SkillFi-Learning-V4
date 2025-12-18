'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Sidebar } from '@/components/layout/Sidebar';
import { useAuth } from '@/contexts/AuthContext';
import { Play, CheckCircle, Trophy, Flame, Star, Award, TrendingUp, ArrowLeft, Code, BookOpen, Lightbulb, Target } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  credits: number;
  completed: boolean;
  locked: boolean;
  xp: number;
}

export default function CodingPlatformPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [code, setCode] = useState('// Write your code here...');
  const [output, setOutput] = useState('');
  const [testsPassed, setTestsPassed] = useState(0);
  const [totalTests, setTotalTests] = useState(5);
  const [showCongrats, setShowCongrats] = useState(false);

  const pathwayData = {
    '1': { name: 'JavaScript Mastery', language: 'javascript', color: 'bg-yellow-500' },
    '2': { name: 'Python Professional', language: 'python', color: 'bg-blue-500' },
    '3': { name: 'React Development', language: 'react', color: 'bg-cyan-500' },
    '4': { name: 'Java Foundations', language: 'java', color: 'bg-orange-500' },
  };

  const pathway = pathwayData[params.pathwayId as keyof typeof pathwayData] || pathwayData['1'];

  const lessons: Lesson[] = [
    { id: '1', title: 'Variables & Data Types', description: 'Learn about declaring variables and basic data types', difficulty: 'beginner', credits: 10, completed: true, locked: false, xp: 50 },
    { id: '2', title: 'Control Flow - If/Else', description: 'Master conditional statements and logical operators', difficulty: 'beginner', credits: 10, completed: true, locked: false, xp: 50 },
    { id: '3', title: 'Loops & Iterations', description: 'Practice for, while, and do-while loops', difficulty: 'beginner', credits: 15, completed: false, locked: false, xp: 75 },
    { id: '4', title: 'Functions & Scope', description: 'Create reusable code with functions', difficulty: 'intermediate', credits: 20, completed: false, locked: false, xp: 100 },
    { id: '5', title: 'Arrays & Objects', description: 'Work with collections and data structures', difficulty: 'intermediate', credits: 20, completed: false, locked: true, xp: 100 },
    { id: '6', title: 'Async Programming', description: 'Handle asynchronous operations', difficulty: 'advanced', credits: 30, completed: false, locked: true, xp: 150 },
  ];

  const currentLesson = lessons.find(l => l.id === '3') || lessons[2];

  const runCode = () => {
    // Simulate code execution
    setOutput('Running tests...\n');
    setTimeout(() => {
      const passed = Math.floor(Math.random() * 3) + 3;
      setTestsPassed(passed);
      setOutput(prev => prev + `✓ Test 1: PASSED\n✓ Test 2: PASSED\n✓ Test 3: PASSED\n${passed > 3 ? '✓ Test 4: PASSED\n' : '✗ Test 4: FAILED - Expected output mismatch\n'}${passed > 4 ? '✓ Test 5: PASSED\n' : '✗ Test 5: FAILED - Edge case not handled\n'}\n\n${passed === totalTests ? '🎉 All tests passed! +75 XP, +15 Credits' : `${passed}/${totalTests} tests passed. Keep trying!`}`);
      
      if (passed === totalTests) {
        setTimeout(() => setShowCongrats(true), 500);
      }
    }, 1500);
  };

  const completedLessons = lessons.filter(l => l.completed).length;
  const totalXP = lessons.filter(l => l.completed).reduce((sum, l) => sum + l.xp, 0);
  const currentStreak = 12;

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={user?.name || 'Student'} userEmail={user?.email || ''} />
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="border-b border-neutral-mediumGray/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/student/tasks')}
                className="p-2 hover:bg-neutral-darkGray rounded-lg transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold">{pathway.name}</h1>
                <p className="text-neutral-mediumGray">Lesson {currentLesson.id}: {currentLesson.title}</p>
              </div>
            </div>
            
            {/* Stats Bar */}
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Flame className="text-orange-500" size={20} />
                <span className="font-semibold">{currentStreak} Day Streak</span>
              </div>
              <div className="flex items-center space-x-2">
                <Star className="text-yellow-500" size={20} />
                <span className="font-semibold">{totalXP} XP</span>
              </div>
              <div className="flex items-center space-x-2">
                <Trophy className="text-accent-crimson" size={20} />
                <span className="font-semibold">{completedLessons}/{lessons.length}</span>
              </div>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-neutral-charcoal rounded-full h-2">
            <div 
              className={`h-full ${pathway.color} rounded-full transition-all duration-300`}
              style={{ width: `${(completedLessons / lessons.length) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex-1 flex overflow-hidden">
          {/* Lesson Sidebar */}
          <div className="w-80 border-r border-neutral-mediumGray/20 overflow-y-auto p-4">
            <h3 className="text-lg font-semibold mb-4 flex items-center space-x-2">
              <BookOpen size={20} />
              <span>Lessons</span>
            </h3>
            
            <div className="space-y-2">
              {lessons.map((lesson, idx) => (
                <button
                  key={lesson.id}
                  onClick={() => !lesson.locked && setActiveLesson(lesson)}
                  disabled={lesson.locked}
                  className={`w-full text-left p-4 rounded-lg transition-all ${
                    currentLesson.id === lesson.id
                      ? 'bg-accent-crimson/20 border border-accent-crimson/50'
                      : lesson.locked
                      ? 'bg-neutral-darkGray/50 opacity-50 cursor-not-allowed'
                      : 'bg-neutral-darkGray hover:bg-neutral-charcoal'
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-neutral-mediumGray">#{idx + 1}</span>
                      {lesson.completed && <CheckCircle className="text-green-500" size={16} />}
                    </div>
                    <div className="flex items-center space-x-1 text-xs">
                      <Award size={12} className="text-accent-crimson" />
                      <span>{lesson.credits}</span>
                    </div>
                  </div>
                  
                  <h4 className="font-semibold mb-1">{lesson.title}</h4>
                  <p className="text-xs text-neutral-mediumGray mb-2">{lesson.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      lesson.difficulty === 'beginner' ? 'bg-green-500/20 text-green-500' :
                      lesson.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}>
                      {lesson.difficulty}
                    </span>
                    <span className="text-xs text-neutral-mediumGray">{lesson.xp} XP</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Instructions Panel */}
            <div className="h-1/3 border-b border-neutral-mediumGray/20 p-6 overflow-y-auto">
              <div className="flex items-center space-x-2 mb-4">
                <Lightbulb className="text-yellow-500" size={24} />
                <h2 className="text-xl font-bold">Instructions</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Challenge:</h3>
                  <p className="text-neutral-mediumGray">
                    Write a function that prints numbers from 1 to 10 using a for loop. 
                    Then modify it to print only even numbers.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold mb-2">Learning Objectives:</h3>
                  <ul className="list-disc list-inside text-neutral-mediumGray space-y-1">
                    <li>Understand loop syntax and iteration</li>
                    <li>Practice conditional logic inside loops</li>
                    <li>Master the modulo operator for even/odd checks</li>
                  </ul>
                </div>
                
                <div className="bg-neutral-darkGray rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center space-x-2">
                    <Target className="text-accent-crimson" size={18} />
                    <span>Hints:</span>
                  </h3>
                  <ul className="text-sm text-neutral-mediumGray space-y-1">
                    <li>• Use <code className="bg-neutral-charcoal px-2 py-0.5 rounded">for (let i = 1; i &lt;= 10; i++)</code></li>
                    <li>• Check if a number is even with <code className="bg-neutral-charcoal px-2 py-0.5 rounded">i % 2 === 0</code></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Code Editor & Output */}
            <div className="flex-1 flex overflow-hidden">
              {/* Code Editor */}
              <div className="flex-1 flex flex-col border-r border-neutral-mediumGray/20">
                <div className="flex items-center justify-between p-4 border-b border-neutral-mediumGray/20">
                  <div className="flex items-center space-x-2">
                    <Code className="text-accent-crimson" size={20} />
                    <span className="font-semibold">Code Editor</span>
                  </div>
                  <button
                    onClick={runCode}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Play size={16} />
                    <span>Run Code</span>
                  </button>
                </div>
                
                <textarea
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  className="flex-1 bg-neutral-darkGray text-neutral-offWhite p-6 font-mono text-sm resize-none focus:outline-none"
                  spellCheck={false}
                />
              </div>

              {/* Output Panel */}
              <div className="w-96 flex flex-col">
                <div className="p-4 border-b border-neutral-mediumGray/20">
                  <h3 className="font-semibold">Output & Tests</h3>
                </div>
                
                <div className="flex-1 p-6 bg-neutral-darkGray overflow-y-auto">
                  {/* Test Results */}
                  {testsPassed > 0 && (
                    <div className="mb-4 p-4 bg-neutral-charcoal rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-semibold">Test Results</span>
                        <span className={`text-sm ${testsPassed === totalTests ? 'text-green-500' : 'text-yellow-500'}`}>
                          {testsPassed}/{totalTests}
                        </span>
                      </div>
                      <div className="w-full bg-neutral-darkGray rounded-full h-2">
                        <div 
                          className={`h-full rounded-full ${testsPassed === totalTests ? 'bg-green-500' : 'bg-yellow-500'}`}
                          style={{ width: `${(testsPassed / totalTests) * 100}%` }}
                        />
                      </div>
                    </div>
                  )}
                  
                  <pre className="text-sm font-mono text-neutral-mediumGray whitespace-pre-wrap">
                    {output || 'Run your code to see output...'}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Congratulations Modal */}
        {showCongrats && (
          <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50">
            <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl p-8 max-w-md text-center">
              <div className="w-20 h-20 bg-accent-crimson/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="text-accent-crimson" size={40} />
              </div>
              
              <h2 className="text-3xl font-bold mb-2">🎉 Lesson Complete!</h2>
              <p className="text-neutral-mediumGray mb-6">
                Excellent work! You've mastered loops and iterations.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-neutral-charcoal rounded-lg p-4">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <Star className="text-yellow-500" size={20} />
                  </div>
                  <p className="text-2xl font-bold">+75</p>
                  <p className="text-sm text-neutral-mediumGray">XP Earned</p>
                </div>
                
                <div className="bg-neutral-charcoal rounded-lg p-4">
                  <div className="flex items-center justify-center space-x-2 mb-1">
                    <Award className="text-accent-crimson" size={20} />
                  </div>
                  <p className="text-2xl font-bold">+15</p>
                  <p className="text-sm text-neutral-mediumGray">Credits</p>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  onClick={() => setShowCongrats(false)}
                  className="flex-1 btn-secondary"
                >
                  Review Code
                </button>
                <button
                  onClick={() => {
                    setShowCongrats(false);
                    // Move to next lesson
                  }}
                  className="flex-1 btn-primary"
                >
                  Next Lesson →
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
