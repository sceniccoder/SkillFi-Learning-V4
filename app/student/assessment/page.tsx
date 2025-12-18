'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { Sidebar } from '@/components/layout/Sidebar';
import { motion } from 'framer-motion';
import { 
  Brain, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles,
  Target,
  Zap,
  TrendingUp
} from 'lucide-react';

interface Question {
  id: number;
  question_number: number;
  question_text: string;
  question_type: string;
  options: { value: string; label: string; weight: number }[];
  scoring_category: string;
}

export default function AssessmentPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [responses, setResponses] = useState<{ [key: number]: { value: string; weight: number } }>({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    loadQuestions();
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await fetch('/api/student/profile', {
        headers: {
          'x-user-id': user?.id?.toString() || ''
        }
      });
      if (response.ok) {
        const data = await response.json();
        setProfile(data.profile);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const loadQuestions = async () => {
    try {
      const response = await fetch('/api/assessment/questions', {
        headers: {
          'x-user-id': user?.id?.toString() || ''
        }
      });

      if (response.ok) {
        const data = await response.json();
        
        if (data.alreadyCompleted) {
          router.push('/student');
          return;
        }

        setQuestions(data.questions);
      }
    } catch (error) {
      console.error('Failed to load questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (questionId: number, value: string, weight: number) => {
    setResponses(prev => ({
      ...prev,
      [questionId]: { value, weight }
    }));
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      setSubmitting(true);

      const formattedResponses = questions.map(q => ({
        question_id: q.id,
        selected_option: responses[q.id]?.value || '',
        option_weight: responses[q.id]?.weight || 0
      }));

      const response = await fetch('/api/assessment/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-user-id': user?.id?.toString() || ''
        },
        body: JSON.stringify({ responses: formattedResponses })
      });

      if (response.ok) {
        const result = await response.json();
        router.push('/student/assessment/results');
      }
    } catch (error) {
      console.error('Failed to submit assessment:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const isAnswered = currentQ && responses[currentQ.id];
  const allAnswered = questions.every(q => responses[q.id]);

  if (loading) {
    return (
      <div className="flex min-h-screen bg-primary-black items-center justify-center">
        <div className="text-center">
          <Brain size={48} className="mx-auto mb-4 text-accent-crimson animate-pulse" />
          <p className="text-neutral-mediumGray">Loading assessment...</p>
        </div>
      </div>
    );
  }

  if (!user || !profile) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-primary-black">
      <Sidebar role="student" userName={profile.name} userEmail={profile.email} />
      
      <main className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent-crimson/10 border border-accent-crimson/30 rounded-full mb-6">
              <Sparkles size={16} className="text-accent-crimson" />
              <span className="text-sm font-medium text-accent-crimson">Personalization Assessment</span>
            </div>
            
            <h1 className="text-4xl font-bold mb-4">Let's Personalize Your Learning</h1>
            <p className="text-neutral-lightGray text-lg max-w-2xl mx-auto">
              Answer 15 quick questions to help us tailor your learning experience to your unique style and goals.
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-neutral-mediumGray">
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span className="text-sm text-accent-crimson font-semibold">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <div className="w-full h-2 bg-neutral-charcoal rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-red-gradient"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Question Card */}
          {currentQ && (
            <motion.div
              key={currentQ.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="card mb-8"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-12 h-12 bg-accent-crimson/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  {currentQ.question_type === 'experience' && <Target className="text-accent-crimson" size={24} />}
                  {currentQ.question_type === 'style' && <Brain className="text-accent-crimson" size={24} />}
                  {currentQ.question_type === 'preference' && <Zap className="text-accent-crimson" size={24} />}
                  {currentQ.question_type === 'goal' && <TrendingUp className="text-accent-crimson" size={24} />}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold mb-2">{currentQ.question_text}</h2>
                  <p className="text-sm text-neutral-mediumGray capitalize">
                    {currentQ.question_type.replace('-', ' ')} Question
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {currentQ.options.map((option, idx) => (
                  <motion.button
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(currentQ.id, option.value, option.weight)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      responses[currentQ.id]?.value === option.value
                        ? 'border-accent-crimson bg-accent-crimson/10'
                        : 'border-neutral-mediumGray/20 hover:border-accent-crimson/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex-1">{option.label}</span>
                      {responses[currentQ.id]?.value === option.value && (
                        <CheckCircle className="text-accent-crimson flex-shrink-0 ml-2" size={20} />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="btn-secondary inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft size={20} />
              <span>Previous</span>
            </button>

            {currentQuestion === questions.length - 1 ? (
              <button
                onClick={handleSubmit}
                disabled={!allAnswered || submitting}
                className="btn-primary inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>{submitting ? 'Analyzing...' : 'Complete Assessment'}</span>
                <Sparkles size={20} />
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!isAnswered}
                className="btn-primary inline-flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>Next</span>
                <ArrowRight size={20} />
              </button>
            )}
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-3 gap-4 mt-12">
            <div className="card bg-accent-crimson/5 border-accent-crimson/20">
              <h4 className="font-semibold mb-2 text-sm">Personalized Pathways</h4>
              <p className="text-xs text-neutral-mediumGray">
                Get custom learning paths based on your experience and goals
              </p>
            </div>
            <div className="card bg-accent-neonBlue/5 border-accent-neonBlue/20">
              <h4 className="font-semibold mb-2 text-sm">Adaptive Difficulty</h4>
              <p className="text-xs text-neutral-mediumGray">
                Challenge levels that adjust to your skill progression
              </p>
            </div>
            <div className="card bg-status-high/5 border-status-high/20">
              <h4 className="font-semibold mb-2 text-sm">Smart Recommendations</h4>
              <p className="text-xs text-neutral-mediumGray">
                Language and course suggestions tailored to you
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
