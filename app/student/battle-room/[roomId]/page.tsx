'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { 
  ArrowLeft, Play, Trophy, Clock, Code, CheckCircle, 
  XCircle, Users, Zap, Target, Flame, Award 
} from 'lucide-react';

interface Player {
  id: string;
  name: string;
  avatar: string;
  score: number;
  testsPassed: number;
  totalTests: number;
  submittedAt?: number;
  rank: number;
}

export default function BattleRoomPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [timeLeft, setTimeLeft] = useState(900); // 15 minutes in seconds
  const [code, setCode] = useState('// Write your solution here...');
  const [output, setOutput] = useState('');
  const [testsPassed, setTestsPassed] = useState(0);
  const [totalTests] = useState(6);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [battleEnded, setBattleEnded] = useState(false);
  
  // Battle room config
  const roomConfig = {
    name: 'Quick JS Battle',
    language: 'JavaScript',
    difficulty: 'medium',
    totalPlayers: 2
  };

  // Mock players
  const [players, setPlayers] = useState<Player[]>([
    { 
      id: '1', 
      name: 'Priya Sharma (You)', 
      avatar: 'PS', 
      score: 0, 
      testsPassed: 0, 
      totalTests: 6,
      rank: 1
    },
    { 
      id: '2', 
      name: 'Rahul Kumar', 
      avatar: 'RK', 
      score: 0, 
      testsPassed: 0, 
      totalTests: 6,
      rank: 2
    },
  ]);

  // Question data
  const question = {
    title: 'Two Sum Problem',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.',
    examples: [
      {
        input: 'nums = [2,7,11,15], target = 9',
        output: '[0,1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].'
      },
      {
        input: 'nums = [3,2,4], target = 6',
        output: '[1,2]',
        explanation: 'nums[1] + nums[2] == 6'
      }
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      'Only one valid answer exists.'
    ]
  };

  // Timer countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setBattleEnded(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Simulate opponent progress
    const progressTimer = setInterval(() => {
      setPlayers(prev => prev.map(p => {
        if (p.id === '2' && !hasSubmitted) {
          const newTests = Math.min(p.testsPassed + Math.floor(Math.random() * 2), totalTests);
          return {
            ...p,
            testsPassed: newTests,
            score: newTests * 100
          };
        }
        return p;
      }));
    }, 5000);

    return () => {
      clearInterval(timer);
      clearInterval(progressTimer);
    };
  }, [hasSubmitted]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const runCode = () => {
    setOutput('Running tests...\n');
    setTimeout(() => {
      const passed = Math.min(totalTests, Math.floor(Math.random() * 3) + 4);
      setTestsPassed(passed);
      
      let testOutput = '';
      for (let i = 1; i <= totalTests; i++) {
        if (i <= passed) {
          testOutput += `✓ Test Case ${i}: PASSED\n`;
        } else {
          testOutput += `✗ Test Case ${i}: FAILED - ${i === totalTests ? 'Time Limit Exceeded' : 'Wrong Answer'}\n`;
        }
      }
      
      setOutput(testOutput + `\n${passed}/${totalTests} tests passed\n${passed === totalTests ? '\n🎉 All tests passed! Ready to submit!' : '\n⚠️ Fix failing tests before submitting'}`);
    }, 1500);
  };

  const submitSolution = () => {
    if (testsPassed < totalTests) {
      alert('Please pass all test cases before submitting!');
      return;
    }

    setHasSubmitted(true);
    const submissionTime = 900 - timeLeft;
    const baseScore = testsPassed * 100;
    const timeBonus = Math.max(0, 500 - submissionTime);
    const finalScore = baseScore + timeBonus;

    setPlayers(prev => prev.map(p => {
      if (p.id === '1') {
        return {
          ...p,
          testsPassed,
          score: finalScore,
          submittedAt: submissionTime,
          rank: finalScore > (prev.find(pl => pl.id === '2')?.score || 0) ? 1 : 2
        };
      }
      return p;
    }));

    setTimeout(() => {
      setBattleEnded(true);
    }, 3000);
  };

  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  return (
    <div className="min-h-screen bg-primary-black flex flex-col">
      {/* Header */}
      <div className="border-b border-neutral-mediumGray/20 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.push('/student/tasks')}
                className="p-2 hover:bg-neutral-darkGray rounded-lg transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              <div>
                <h1 className="text-2xl font-bold flex items-center space-x-2">
                  <Zap className="text-accent-crimson" size={24} />
                  <span>{roomConfig.name}</span>
                </h1>
                <p className="text-neutral-mediumGray">{roomConfig.language} • {roomConfig.difficulty}</p>
              </div>
            </div>
            
            {/* Timer */}
            <div className={`flex items-center space-x-3 px-6 py-3 rounded-xl ${
              timeLeft < 60 ? 'bg-red-500/20 border border-red-500/50' : 
              timeLeft < 300 ? 'bg-yellow-500/20 border border-yellow-500/50' : 
              'bg-neutral-darkGray border border-neutral-mediumGray/20'
            }`}>
              <Clock size={24} className={timeLeft < 60 ? 'text-red-500' : timeLeft < 300 ? 'text-yellow-500' : 'text-white'} />
              <span className={`text-2xl font-bold ${timeLeft < 60 ? 'text-red-500' : ''}`}>
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Question & Leaderboard */}
        <div className="w-96 border-r border-neutral-mediumGray/20 overflow-y-auto p-6 space-y-6">
          {/* Question */}
          <div>
            <h2 className="text-xl font-bold mb-4">{question.title}</h2>
            <p className="text-neutral-mediumGray mb-4">{question.description}</p>
            
            <div className="space-y-4">
              {question.examples.map((ex, idx) => (
                <div key={idx} className="bg-neutral-darkGray rounded-lg p-4">
                  <p className="text-sm font-semibold mb-2">Example {idx + 1}:</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-neutral-mediumGray">Input: <code className="text-accent-crimson">{ex.input}</code></p>
                    <p className="text-neutral-mediumGray">Output: <code className="text-green-500">{ex.output}</code></p>
                    <p className="text-xs text-neutral-mediumGray mt-2">{ex.explanation}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <p className="text-sm font-semibold mb-2">Constraints:</p>
              <ul className="text-sm text-neutral-mediumGray space-y-1">
                {question.constraints.map((c, idx) => (
                  <li key={idx}>• {c}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Live Leaderboard */}
          <div className="card bg-gradient-to-br from-accent-crimson/10 to-purple-500/10 border-accent-crimson/30">
            <h3 className="text-lg font-bold mb-4 flex items-center space-x-2">
              <Trophy className="text-accent-crimson" size={20} />
              <span>Live Rankings</span>
            </h3>
            
            <div className="space-y-3">
              {sortedPlayers.map((player, idx) => (
                <div 
                  key={player.id}
                  className={`p-3 rounded-lg ${
                    player.id === '1' ? 'bg-accent-crimson/20 border border-accent-crimson/50' : 'bg-neutral-charcoal'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        idx === 0 ? 'bg-yellow-500 text-black' :
                        idx === 1 ? 'bg-gray-400 text-black' :
                        'bg-orange-600 text-white'
                      }`}>
                        #{idx + 1}
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{player.name}</p>
                        <p className="text-xs text-neutral-mediumGray">
                          {player.testsPassed}/{player.totalTests} tests
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-accent-crimson">{player.score}</p>
                      {player.submittedAt && (
                        <p className="text-xs text-green-500">✓ Submitted</p>
                      )}
                    </div>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="w-full bg-neutral-darkGray rounded-full h-1.5">
                    <div 
                      className="bg-accent-crimson h-full rounded-full transition-all"
                      style={{ width: `${(player.testsPassed / player.totalTests) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Code Editor & Output */}
        <div className="flex-1 flex flex-col">
          {/* Code Editor */}
          <div className="flex-1 flex flex-col border-b border-neutral-mediumGray/20">
            <div className="flex items-center justify-between p-4 border-b border-neutral-mediumGray/20">
              <div className="flex items-center space-x-2">
                <Code className="text-accent-crimson" size={20} />
                <span className="font-semibold">Solution.js</span>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={runCode}
                  disabled={hasSubmitted}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Play size={16} />
                  <span>Run Tests</span>
                </button>
                <button
                  onClick={submitSolution}
                  disabled={hasSubmitted || testsPassed < totalTests}
                  className={`btn-primary flex items-center space-x-2 ${
                    (hasSubmitted || testsPassed < totalTests) ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <CheckCircle size={16} />
                  <span>{hasSubmitted ? 'Submitted' : 'Submit'}</span>
                </button>
              </div>
            </div>
            
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              disabled={hasSubmitted}
              className="flex-1 bg-neutral-darkGray text-neutral-offWhite p-6 font-mono text-sm resize-none focus:outline-none"
              spellCheck={false}
            />
          </div>

          {/* Output Panel */}
          <div className="h-64 p-6 bg-neutral-charcoal overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Test Results</h3>
              {testsPassed > 0 && (
                <span className={`text-sm font-semibold ${testsPassed === totalTests ? 'text-green-500' : 'text-yellow-500'}`}>
                  {testsPassed}/{totalTests} Passed
                </span>
              )}
            </div>
            
            <pre className="text-sm font-mono text-neutral-mediumGray whitespace-pre-wrap">
              {output || 'Click "Run Tests" to test your solution...'}
            </pre>
          </div>
        </div>
      </div>

      {/* Battle End Modal */}
      {battleEnded && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50">
          <div className="bg-neutral-darkGray border-2 border-accent-crimson rounded-2xl p-8 max-w-2xl w-full">
            <div className="text-center mb-6">
              {sortedPlayers[0]?.id === '1' ? (
                <>
                  <div className="w-24 h-24 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="text-yellow-500" size={48} />
                  </div>
                  <h2 className="text-4xl font-bold mb-2">🎉 Victory!</h2>
                  <p className="text-neutral-mediumGray">You won the battle!</p>
                </>
              ) : (
                <>
                  <div className="w-24 h-24 bg-neutral-charcoal rounded-full flex items-center justify-center mx-auto mb-4">
                    <Target className="text-accent-crimson" size={48} />
                  </div>
                  <h2 className="text-4xl font-bold mb-2">Good Effort!</h2>
                  <p className="text-neutral-mediumGray">Keep practicing to improve your ranking!</p>
                </>
              )}
            </div>

            {/* Final Leaderboard */}
            <div className="space-y-3 mb-6">
              {sortedPlayers.map((player, idx) => (
                <div 
                  key={player.id}
                  className={`p-4 rounded-lg flex items-center justify-between ${
                    idx === 0 ? 'bg-yellow-500/20 border-2 border-yellow-500' :
                    'bg-neutral-charcoal border border-neutral-mediumGray/20'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold ${
                      idx === 0 ? 'bg-yellow-500 text-black' :
                      'bg-neutral-darkGray text-white'
                    }`}>
                      #{idx + 1}
                    </div>
                    <div>
                      <p className="font-bold">{player.name}</p>
                      <p className="text-sm text-neutral-mediumGray">
                        {player.testsPassed}/{player.totalTests} tests • 
                        {player.submittedAt ? ` ${formatTime(player.submittedAt)}` : ' Not submitted'}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-accent-crimson">{player.score}</p>
                    <p className="text-xs text-neutral-mediumGray">points</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Rewards */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                <Award className="text-accent-crimson mx-auto mb-2" size={24} />
                <p className="text-2xl font-bold">+{sortedPlayers[0]?.id === '1' ? '50' : '25'}</p>
                <p className="text-xs text-neutral-mediumGray">Credits</p>
              </div>
              <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                <Zap className="text-yellow-500 mx-auto mb-2" size={24} />
                <p className="text-2xl font-bold">+{sortedPlayers[0]?.id === '1' ? '30' : '15'}</p>
                <p className="text-xs text-neutral-mediumGray">Rating</p>
              </div>
              <div className="bg-neutral-charcoal rounded-lg p-4 text-center">
                <Flame className="text-orange-500 mx-auto mb-2" size={24} />
                <p className="text-2xl font-bold">{sortedPlayers[0]?.id === '1' ? '13' : '1'}</p>
                <p className="text-xs text-neutral-mediumGray">Win Streak</p>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => router.push('/student/tasks')}
                className="flex-1 btn-secondary"
              >
                Back to Lobby
              </button>
              <button
                onClick={() => window.location.reload()}
                className="flex-1 btn-primary"
              >
                Battle Again
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
