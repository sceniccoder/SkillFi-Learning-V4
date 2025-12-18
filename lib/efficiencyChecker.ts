/**
 * AI-Powered Code Efficiency Checker
 * Analyzes code for time/space complexity and provides efficiency score
 */

import crypto from 'crypto';

export interface EfficiencyAnalysis {
  efficiencyScore: number; // 0-100
  timeComplexity: string;
  spaceComplexity: string;
  executionTimeMs: number;
  memoryUsedMb: number;
  testCasesPassed: number;
  totalTestCases: number;
  suggestions: string[];
  creditsEarned: number;
}

export interface TestCase {
  input: any;
  expectedOutput: any;
  timeLimit?: number; // milliseconds
}

export interface OptimalSolution {
  timeComplexity: string;
  spaceComplexity: string;
  expectedExecutionTime: number; // milliseconds
  expectedMemoryMb: number;
}

/**
 * Calculate code hash for caching
 */
export function calculateCodeHash(code: string, language: string): string {
  return crypto
    .createHash('sha256')
    .update(`${code}:${language}`)
    .digest('hex');
}

/**
 * Analyze code efficiency using AI and test execution
 */
export async function analyzeCodeEfficiency(
  code: string,
  language: string,
  testCases: TestCase[],
  optimalSolution: OptimalSolution,
  maxCredits: number
): Promise<EfficiencyAnalysis> {
  
  // Execute test cases
  const executionResults = await executeTestCases(code, language, testCases);
  
  // Analyze complexity
  const complexityAnalysis = await analyzeComplexity(code, language, optimalSolution);
  
  // Calculate efficiency score
  const efficiencyScore = calculateEfficiencyScore(
    executionResults,
    complexityAnalysis,
    optimalSolution
  );
  
  // Calculate credits earned (efficiency% of max credits)
  const creditsEarned = Math.floor((efficiencyScore / 100) * maxCredits);
  
  // Generate improvement suggestions
  const suggestions = generateSuggestions(complexityAnalysis, executionResults);
  
  return {
    efficiencyScore,
    timeComplexity: complexityAnalysis.timeComplexity,
    spaceComplexity: complexityAnalysis.spaceComplexity,
    executionTimeMs: executionResults.avgExecutionTime,
    memoryUsedMb: executionResults.avgMemoryUsed,
    testCasesPassed: executionResults.passed,
    totalTestCases: testCases.length,
    suggestions,
    creditsEarned,
  };
}

/**
 * Execute test cases and measure performance
 */
async function executeTestCases(
  code: string,
  language: string,
  testCases: TestCase[]
): Promise<{
  passed: number;
  avgExecutionTime: number;
  avgMemoryUsed: number;
  allPassed: boolean;
}> {
  let passed = 0;
  let totalExecutionTime = 0;
  let totalMemoryUsed = 0;

  // In production, this would execute in sandboxed environment
  // For now, mock the execution
  for (const testCase of testCases) {
    try {
      // Mock execution results
      const executionTime = Math.random() * 100; // ms
      const memoryUsed = Math.random() * 10; // MB
      
      // In production: actually execute code with testCase.input
      // and compare with testCase.expectedOutput
      const testPassed = true; // Mock: assume test passes
      
      if (testPassed) {
        passed++;
        totalExecutionTime += executionTime;
        totalMemoryUsed += memoryUsed;
      }
    } catch (error) {
      // Test failed
      continue;
    }
  }

  return {
    passed,
    avgExecutionTime: testCases.length > 0 ? totalExecutionTime / testCases.length : 0,
    avgMemoryUsed: testCases.length > 0 ? totalMemoryUsed / testCases.length : 0,
    allPassed: passed === testCases.length,
  };
}

/**
 * Analyze time and space complexity using AI
 */
async function analyzeComplexity(
  code: string,
  language: string,
  optimalSolution: OptimalSolution
): Promise<{
  timeComplexity: string;
  spaceComplexity: string;
  complexityScore: number; // 0-100
}> {
  
  // In production, this would call an AI service (OpenAI, Claude, etc.)
  // to analyze the code complexity
  
  // Mock complexity analysis based on code patterns
  const timeComplexity = detectTimeComplexity(code);
  const spaceComplexity = detectSpaceComplexity(code);
  
  // Compare with optimal solution
  const complexityScore = compareComplexity(
    { timeComplexity, spaceComplexity },
    optimalSolution
  );
  
  return {
    timeComplexity,
    spaceComplexity,
    complexityScore,
  };
}

/**
 * Detect time complexity from code patterns
 */
function detectTimeComplexity(code: string): string {
  // Simplified pattern matching
  if (code.includes('while') && code.includes('while')) return 'O(n²)';
  if (code.includes('for') && code.includes('for')) return 'O(n²)';
  if (code.includes('sort')) return 'O(n log n)';
  if (code.includes('for') || code.includes('while')) return 'O(n)';
  return 'O(1)';
}

/**
 * Detect space complexity from code patterns
 */
function detectSpaceComplexity(code: string): string {
  // Simplified pattern matching
  if (code.includes('[]') && code.includes('[]')) return 'O(n²)';
  if (code.includes('[]') || code.includes('{}') || code.includes('new ')) return 'O(n)';
  return 'O(1)';
}

/**
 * Compare detected complexity with optimal solution
 */
function compareComplexity(
  detected: { timeComplexity: string; spaceComplexity: string },
  optimal: OptimalSolution
): number {
  const complexityRanking: { [key: string]: number } = {
    'O(1)': 5,
    'O(log n)': 4,
    'O(n)': 3,
    'O(n log n)': 2,
    'O(n²)': 1,
    'O(n³)': 0,
    'O(2^n)': 0,
  };

  const detectedTimeRank = complexityRanking[detected.timeComplexity] || 0;
  const optimalTimeRank = complexityRanking[optimal.timeComplexity] || 0;
  
  const detectedSpaceRank = complexityRanking[detected.spaceComplexity] || 0;
  const optimalSpaceRank = complexityRanking[optimal.spaceComplexity] || 0;

  // Calculate score (better or equal complexity = 100, worse = reduced score)
  const timeScore = detectedTimeRank >= optimalTimeRank ? 100 : (detectedTimeRank / optimalTimeRank) * 100;
  const spaceScore = detectedSpaceRank >= optimalSpaceRank ? 100 : (detectedSpaceRank / optimalSpaceRank) * 100;

  return Math.round((timeScore * 0.6 + spaceScore * 0.4));
}

/**
 * Calculate overall efficiency score
 */
function calculateEfficiencyScore(
  executionResults: {
    passed: number;
    avgExecutionTime: number;
    avgMemoryUsed: number;
    allPassed: boolean;
  },
  complexityAnalysis: {
    timeComplexity: string;
    spaceComplexity: string;
    complexityScore: number;
  },
  optimalSolution: OptimalSolution
): number {
  
  // If not all test cases passed, maximum score is reduced
  const testPassRate = executionResults.allPassed ? 1.0 : 0.7;
  
  // Execution time score (compared to optimal)
  const timeScore = Math.min(
    (optimalSolution.expectedExecutionTime / executionResults.avgExecutionTime) * 100,
    100
  );
  
  // Memory score (compared to optimal)
  const memoryScore = Math.min(
    (optimalSolution.expectedMemoryMb / executionResults.avgMemoryUsed) * 100,
    100
  );
  
  // Weighted calculation
  const weights = {
    complexity: 0.40,    // Algorithm complexity
    executionTime: 0.30, // Runtime performance
    memory: 0.20,        // Memory efficiency
    correctness: 0.10,   // Test pass rate
  };
  
  const baseScore = 
    complexityAnalysis.complexityScore * weights.complexity +
    timeScore * weights.executionTime +
    memoryScore * weights.memory +
    (executionResults.passed / (executionResults.passed || 1)) * 100 * weights.correctness;
  
  return Math.round(Math.min(baseScore * testPassRate, 100));
}

/**
 * Generate improvement suggestions
 */
function generateSuggestions(
  complexityAnalysis: { timeComplexity: string; spaceComplexity: string; complexityScore: number },
  executionResults: any
): string[] {
  const suggestions: string[] = [];
  
  if (complexityAnalysis.complexityScore < 80) {
    suggestions.push('Consider optimizing your algorithm complexity');
    
    if (complexityAnalysis.timeComplexity === 'O(n²)') {
      suggestions.push('Try to reduce nested loops - consider using hash maps or sets');
    }
    
    if (complexityAnalysis.spaceComplexity === 'O(n²)') {
      suggestions.push('Reduce space usage by using in-place operations or single arrays');
    }
  }
  
  if (executionResults.avgExecutionTime > 100) {
    suggestions.push('Optimize for faster execution time');
  }
  
  if (executionResults.avgMemoryUsed > 50) {
    suggestions.push('Consider reducing memory usage');
  }
  
  if (!executionResults.allPassed) {
    suggestions.push('Ensure all test cases pass before optimizing');
  }
  
  if (suggestions.length === 0) {
    suggestions.push('Great job! Your solution is highly efficient');
  }
  
  return suggestions;
}

/**
 * AI-powered code review (placeholder for actual AI integration)
 */
export async function getAICodeReview(
  code: string,
  language: string,
  efficiency: EfficiencyAnalysis
): Promise<{
  overallFeedback: string;
  strengths: string[];
  improvements: string[];
  learningResources: string[];
}> {
  
  // In production, this would call OpenAI/Claude API
  // For now, return structured feedback based on efficiency score
  
  const strengths: string[] = [];
  const improvements: string[] = [];
  
  if (efficiency.efficiencyScore >= 90) {
    strengths.push('Excellent algorithm choice');
    strengths.push('Optimal time and space complexity');
  } else if (efficiency.efficiencyScore >= 75) {
    strengths.push('Good solution with room for optimization');
  }
  
  if (efficiency.efficiencyScore < 75) {
    improvements.push('Review algorithm design patterns');
    improvements.push('Focus on complexity analysis');
  }
  
  return {
    overallFeedback: efficiency.efficiencyScore >= 80 
      ? 'Strong solution! Keep up the excellent work.' 
      : 'Good attempt. Review the suggestions to improve efficiency.',
    strengths,
    improvements,
    learningResources: [
      'Big O Notation Guide',
      'Data Structures & Algorithms',
      'Code Optimization Techniques',
    ],
  };
}
