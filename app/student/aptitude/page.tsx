'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Brain, Clock, Trophy, Target, Play, ChevronLeft, ChevronRight, CheckCircle2, X } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  category: string;
  difficulty: string;
  explanation?: string;
}

interface AptitudeModule {
  id: string;
  title: string;
  category: string;
  difficulty: string;
  questions: number;
  timeLimit: string;
  completed: boolean;
  xp: number;
  score?: number;
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 'q1',
    question: 'If a car travels 240 km in 4 hours, what is its average speed?',
    options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
    correctAnswer: 1,
    category: 'quantitative',
    difficulty: 'Easy',
    explanation: 'Average speed = Total distance / Total time = 240 / 4 = 60 km/h'
  },
  {
    id: 'q2',
    question: 'What comes next in the series: 2, 6, 12, 20, 30, __?',
    options: ['40', '42', '44', '46'],
    correctAnswer: 1,
    category: 'logical',
    difficulty: 'Medium',
    explanation: 'The pattern is n(n+1) where n starts from 2. Next is 7(8) = 56... wait, it\'s actually differences of 4,6,8,10,12 so next is 42'
  },
  {
    id: 'q3',
    question: 'Choose the word most similar in meaning to "ELOQUENT":',
    options: ['Silent', 'Articulate', 'Confused', 'Hesitant'],
    correctAnswer: 1,
    category: 'verbal',
    difficulty: 'Easy',
    explanation: 'Eloquent means fluent or persuasive in speaking or writing, similar to articulate'
  },
  {
    id: 'q4',
    question: 'If 15% of x is 45, what is x?',
    options: ['200', '250', '300', '350'],
    correctAnswer: 2,
    category: 'quantitative',
    difficulty: 'Medium',
    explanation: '15% of x = 45, so x = 45 / 0.15 = 300'
  },
  {
    id: 'q5',
    question: 'All roses are flowers. Some flowers fade quickly. Which statement must be true?',
    options: [
      'All roses fade quickly',
      'Some roses may fade quickly',
      'No roses fade quickly',
      'All flowers are roses'
    ],
    correctAnswer: 1,
    category: 'logical',
    difficulty: 'Hard',
    explanation: 'Since some flowers fade quickly and all roses are flowers, it\'s possible (but not certain) that some roses fade quickly'
  }
];

const MOCK_MODULES: AptitudeModule[] = [
  {
    id: '1',
    title: 'Quantitative Aptitude Basics',
    category: 'quantitative',
    difficulty: 'Easy',
    questions: 20,
    timeLimit: '30 min',
    completed: true,
    xp: 150,
    score: 85
  },
  {
    id: '2',
    title: 'Logical Reasoning - Patterns',
    category: 'logical',
    difficulty: 'Medium',
    questions: 25,
    timeLimit: '40 min',
    completed: true,
    xp: 180,
    score: 92
  },
  {
    id: '3',
    title: 'Verbal Ability - Comprehension',
    category: 'verbal',
    difficulty: 'Easy',
    questions: 15,
    timeLimit: '25 min',
    completed: false,
    xp: 120
  },
  {
    id: '4',
    title: 'Data Interpretation',
    category: 'data',
    difficulty: 'Hard',
    questions: 20,
    timeLimit: '45 min',
    completed: false,
    xp: 200
  },
  {
    id: '5',
    title: 'Advanced Problem Solving',
    category: 'quantitative',
    difficulty: 'Hard',
    questions: 30,
    timeLimit: '50 min',
    completed: false,
    xp: 250
  },
  {
    id: '6',
    title: 'Analytical Reasoning',
    category: 'logical',
    difficulty: 'Hard',
    questions: 30,
    timeLimit: '60 min',
    completed: false,
    xp: 220
  }
];

const MOCK_TESTS = [
  {
    id: '1',
    title: 'TCS National Qualifier Test',
    company: 'TCS',
    sections: 4,
    questions: 80,
    duration: '90 min',
    attempted: true,
    score: 78
  },
  {
    id: '2',
    title: 'Infosys InfyTQ Mock Test',
    company: 'Infosys',
    sections: 3,
    questions: 60,
    duration: '60 min',
    attempted: true,
    score: 85
  },
  {
    id: '3',
    title: 'Wipro Assessment Prep',
    company: 'Wipro',
    sections: 4,
    questions: 70,
    duration: '85 min',
    attempted: true,
    score: 82
  },
  {
    id: '4',
    title: 'Accenture Cognitive Test',
    company: 'Accenture',
    sections: 5,
    questions: 90,
    duration: '100 min',
    attempted: false,
    score: 0
  }
];

export default function AptitudePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [modules, setModules] = useState<AptitudeModule[]>(MOCK_MODULES);
  const [activeTab, setActiveTab] = useState<'modules' | 'tests'>('modules');
  
  // Quiz state
  const [activeQuiz, setActiveQuiz] = useState<AptitudeModule | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [quizStartTime, setQuizStartTime] = useState(0);

  const filteredModules = selectedCategory === 'all' 
    ? modules 
    : modules.filter(m => m.category === selectedCategory);

  const completedModules = modules.filter(m => m.completed).length;
  const totalXP = modules.filter(m => m.completed).reduce((sum, m) => sum + m.xp, 0);
  const avgScore = modules.filter(m => m.completed && m.score).length > 0
    ? Math.round(modules.filter(m => m.completed && m.score).reduce((sum, m) => sum + (m.score || 0), 0) / modules.filter(m => m.completed && m.score).length)
    : 0;

  const selectAnswer = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < quizQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const submitQuiz = () => {
    const correctCount = quizQuestions.reduce((count, q, idx) => {
      return count + (selectedAnswers[idx] === q.correctAnswer ? 1 : 0);
    }, 0);
    
    const score = Math.round((correctCount / quizQuestions.length) * 100);
    
    // Update module with score
    setModules(modules.map(m => 
      m.id === activeQuiz?.id 
        ? { ...m, completed: true, score }
        : m
    ));
    
    setQuizCompleted(true);
  };

  const startQuiz = (module: AptitudeModule) => {
    // Filter questions by category
    const categoryQuestions = SAMPLE_QUESTIONS.filter(q => 
      module.category === 'all' || q.category === module.category
    );
    
    // Randomize and take required number of questions
    const shuffled = [...categoryQuestions, ...SAMPLE_QUESTIONS]
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(module.questions, 20));
    
    setQuizQuestions(shuffled);
    setActiveQuiz(module);
    setCurrentQuestionIndex(0);
    setSelectedAnswers(new Array(shuffled.length).fill(-1));
    setQuizCompleted(false);
    
    // Parse time limit (e.g., "30 min" to seconds)
    const minutes = parseInt(module.timeLimit);
    setTimeRemaining(minutes * 60);
    setQuizStartTime(Date.now());
  };

  // Timer effect
  useEffect(() => {
    if (activeQuiz && !quizCompleted && timeRemaining > 0) {
      const interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            submitQuiz();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeQuiz, quizCompleted, timeRemaining, submitQuiz]);

  const categories = [
    { value: 'all', label: 'All Topics' },
    { value: 'quantitative', label: 'Quantitative' },
    { value: 'logical', label: 'Logical' },
    { value: 'verbal', label: 'Verbal' },
    { value: 'data', label: 'Data Interpretation' }
  ];

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentQuestion = quizQuestions[currentQuestionIndex];

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName="Rahul Sharma" userEmail="rahul@example.com" />
      
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-3 bg-gradient-to-br from-accent-crimson/20 to-primary-darkRed/20 rounded-xl border border-accent-crimson/30">
                <Brain className="h-6 w-6 text-accent-crimson" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">Aptitude Training</h1>
                <p className="text-gray-400 mt-1">Master problem-solving skills</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Completed Modules</span>
                <Target className="h-5 w-5 text-blue-400" />
              </div>
              <div className="text-2xl font-bold text-white">{completedModules}/{modules.length}</div>
            </div>

            <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Average Score</span>
                <Trophy className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="text-2xl font-bold text-white">{avgScore}%</div>
            </div>

            <div className="bg-dark-lighter rounded-xl p-6 border border-white/5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400">Total XP</span>
                <Brain className="h-5 w-5 text-accent-crimson" />
              </div>
              <div className="text-2xl font-bold text-white">{totalXP} XP</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex space-x-4 mb-6 border-b border-white/10">
            <button
              onClick={() => setActiveTab('modules')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'modules'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Practice Modules
            </button>
            <button
              onClick={() => setActiveTab('tests')}
              className={`pb-3 px-1 border-b-2 transition-colors ${
                activeTab === 'tests'
                  ? 'border-accent-crimson text-accent-crimson'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              Mock Tests
            </button>
          </div>

          {activeTab === 'modules' && (
            <>
              {/* Category Filter */}
              <div className="flex space-x-3 mb-6 overflow-x-auto">
                {categories.map(cat => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-4 py-2 rounded-lg whitespace-nowrap transition-all ${
                      selectedCategory === cat.value
                        ? 'bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white'
                        : 'bg-dark-lighter text-gray-400 hover:text-white border border-white/10'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Modules Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredModules.map(module => (
                  <div
                    key={module.id}
                    className="bg-dark-lighter rounded-xl p-6 border border-white/5 hover:border-accent-crimson/30 transition-all group"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-2">{module.title}</h3>
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs ${
                            module.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                            module.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                            'bg-red-500/20 text-red-400'
                          }`}>
                            {module.difficulty}
                          </span>
                          <span className="px-2 py-1 rounded text-xs bg-accent-crimson/20 text-accent-crimson">
                            {module.category}
                          </span>
                        </div>
                      </div>
                      {module.completed && (
                        <CheckCircle2 className="h-6 w-6 text-green-400" />
                      )}
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-400">
                        <Target className="h-4 w-4 mr-2" />
                        {module.questions} Questions
                      </div>
                      <div className="flex items-center text-sm text-gray-400">
                        <Clock className="h-4 w-4 mr-2" />
                        {module.timeLimit}
                      </div>
                      <div className="flex items-center text-sm text-gray-400">
                        <Trophy className="h-4 w-4 mr-2" />
                        {module.xp} XP
                      </div>
                    </div>

                    {module.completed && module.score && (
                      <div className="mb-4 p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                        <div className="text-sm text-gray-400 mb-1">Score</div>
                        <div className="text-2xl font-bold text-green-400">{module.score}%</div>
                      </div>
                    )}

                    <button
                      onClick={() => startQuiz(module)}
                      className="w-full py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                    >
                      <Play className="h-4 w-4" />
                      <span>{module.completed ? 'Retake' : 'Start'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === 'tests' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {MOCK_TESTS.map(test => (
                <div
                  key={test.id}
                  className="bg-dark-lighter rounded-xl p-6 border border-white/5 hover:border-accent-crimson/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-1">{test.title}</h3>
                      <p className="text-sm text-gray-400">{test.company}</p>
                    </div>
                    {test.attempted && (
                      <CheckCircle2 className="h-6 w-6 text-green-400" />
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Sections</div>
                      <div className="text-lg font-semibold text-white">{test.sections}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Questions</div>
                      <div className="text-lg font-semibold text-white">{test.questions}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Duration</div>
                      <div className="text-lg font-semibold text-white">{test.duration}</div>
                    </div>
                  </div>

                  {test.attempted && test.score > 0 && (
                    <div className="mb-4 p-3 bg-blue-500/10 rounded-lg border border-blue-500/20">
                      <div className="text-sm text-gray-400 mb-1">Your Score</div>
                      <div className="text-2xl font-bold text-blue-400">{test.score}%</div>
                    </div>
                  )}

                  <button
                    className="w-full py-2 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center space-x-2"
                  >
                    <Play className="h-4 w-4" />
                    <span>{test.attempted ? 'Retake Test' : 'Start Test'}</span>
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Quiz Modal */}
      {activeQuiz && !quizCompleted && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-lighter rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            {/* Quiz Header */}
            <div className="sticky top-0 bg-dark-lighter border-b border-white/10 p-6 z-10">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">{activeQuiz.title}</h2>
                <button
                  onClick={() => setActiveQuiz(null)}
                  className="text-gray-400 hover:text-white text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-gray-400" />
                    <span className="text-gray-300">
                      Question {currentQuestionIndex + 1} of {quizQuestions.length}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-5 w-5 text-gray-400" />
                    <span className={`font-mono ${timeRemaining < 60 ? 'text-red-400' : 'text-gray-300'}`}>
                      {formatTime(timeRemaining)}
                    </span>
                  </div>
                </div>
                
                <div className="text-sm text-gray-400">
                  Answered: {selectedAnswers.filter(a => a !== -1).length}/{quizQuestions.length}
                </div>
              </div>
            </div>

            {/* Question Content */}
            {currentQuestion && (
              <div className="p-6">
                <div className="mb-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 rounded-full text-xs bg-accent-crimson/20 text-accent-crimson">
                      {currentQuestion.category}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      currentQuestion.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                      currentQuestion.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {currentQuestion.difficulty}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-6">{currentQuestion.question}</h3>
                </div>

                {/* Options */}
                <div className="space-y-3 mb-8">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      onClick={() => selectAnswer(idx)}
                      className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                        selectedAnswers[currentQuestionIndex] === idx
                          ? 'border-accent-crimson bg-accent-crimson/20 text-white'
                          : 'border-white/10 bg-dark-lighter hover:border-accent-crimson/50 text-gray-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswers[currentQuestionIndex] === idx
                            ? 'border-accent-crimson bg-accent-crimson'
                            : 'border-gray-500'
                        }`}>
                          {selectedAnswers[currentQuestionIndex] === idx && (
                            <div className="w-3 h-3 rounded-full bg-white"></div>
                          )}
                        </div>
                        <span>{option}</span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <button
                    onClick={prevQuestion}
                    disabled={currentQuestionIndex === 0}
                    className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-dark-lighter border border-white/10 text-white hover:border-accent-crimson/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>Previous</span>
                  </button>

                  {currentQuestionIndex === quizQuestions.length - 1 ? (
                    <button
                      onClick={submitQuiz}
                      className="px-6 py-2 rounded-lg bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white hover:opacity-90 transition-opacity"
                    >
                      Submit Quiz
                    </button>
                  ) : (
                    <button
                      onClick={nextQuestion}
                      className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white hover:opacity-90 transition-opacity"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Results Modal */}
      {activeQuiz && quizCompleted && (
        <div className="fixed inset-0 bg-primary-black/95 flex items-center justify-center z-50 p-4">
          <div className="bg-dark-lighter rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-white/10">
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-accent-crimson/20 to-primary-darkRed/20 border border-accent-crimson/30 mb-4">
                  <Trophy className="h-10 w-10 text-accent-crimson" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Quiz Completed!</h2>
                <p className="text-gray-400">{activeQuiz.title}</p>
              </div>

              {/* Score Display */}
              <div className="bg-gradient-to-br from-accent-crimson/10 to-primary-darkRed/10 rounded-xl p-8 border border-accent-crimson/20 mb-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent-crimson to-primary-darkRed mb-2">
                    {Math.round((selectedAnswers.filter((a, idx) => a === quizQuestions[idx].correctAnswer).length / quizQuestions.length) * 100)}%
                  </div>
                  <div className="text-gray-300 text-lg">
                    {selectedAnswers.filter((a, idx) => a === quizQuestions[idx].correctAnswer).length} out of {quizQuestions.length} correct
                  </div>
                </div>
              </div>

              {/* Answer Review */}
              <div className="space-y-4 mb-8">
                <h3 className="text-xl font-semibold text-white mb-4">Answer Review</h3>
                {quizQuestions.map((question, idx) => {
                  const isCorrect = selectedAnswers[idx] === question.correctAnswer;
                  return (
                    <div key={question.id} className={`p-4 rounded-lg border ${
                      isCorrect ? 'border-green-500/30 bg-green-500/10' : 'border-red-500/30 bg-red-500/10'
                    }`}>
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {isCorrect ? (
                              <CheckCircle2 className="h-5 w-5 text-green-400" />
                            ) : (
                              <X className="h-5 w-5 text-red-400" />
                            )}
                            <span className="font-semibold text-white">Question {idx + 1}</span>
                          </div>
                          <p className="text-gray-300 mb-2">{question.question}</p>
                          <div className="space-y-1">
                            <p className="text-sm">
                              <span className="text-gray-400">Your answer: </span>
                              <span className={isCorrect ? 'text-green-400' : 'text-red-400'}>
                                {selectedAnswers[idx] !== -1 ? question.options[selectedAnswers[idx]] : 'Not answered'}
                              </span>
                            </p>
                            {!isCorrect && (
                              <p className="text-sm">
                                <span className="text-gray-400">Correct answer: </span>
                                <span className="text-green-400">{question.options[question.correctAnswer]}</span>
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => {
                    setActiveQuiz(null);
                    setQuizCompleted(false);
                  }}
                  className="flex-1 py-3 bg-dark-lighter border border-white/10 text-white rounded-lg hover:border-accent-crimson/50 transition-all"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    startQuiz(activeQuiz);
                  }}
                  className="flex-1 py-3 bg-gradient-to-r from-accent-crimson to-primary-darkRed text-white rounded-lg hover:opacity-90 transition-opacity"
                >
                  Retake Quiz
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
