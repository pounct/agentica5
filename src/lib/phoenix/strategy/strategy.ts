/**
 * Phoenix v4 - Strategy Layer
 * 
 * STRATEGY = THINKING MODE
 * 
 * Strategy determines HOW Phoenix reasons, not WHAT it does.
 * This is the key to adaptive intelligence.
 * 
 * Key Principle: Strategy modifies execution approach, not core agent.
 * Strategies are plug-ins that change reasoning patterns.
 */

import type { Task, AgentState, Decision } from '../types';
import type { Plan } from '../planning/planner';

// ============================================
// GOAL ANALYSIS (Input to Strategy Selection)
// ============================================

export interface GoalAnalysis {
  // Original goal
  goal: string;
  
  // Complexity metrics (0-1)
  complexity: number;           // Overall complexity score
  estimatedSteps: number;       // How many steps needed
  uncertainty: number;          // How unknown the solution is
  
  // Characteristics
  requiresResearch: boolean;    // Needs information gathering
  requiresVerification: boolean;// Needs quality assurance
  requiresAnalysis: boolean;    // Needs deep thinking
  isTimeSensitive: boolean;     // Speed matters
  isCritical: boolean;          // Failure has high cost
  
  // Pattern detection
  pattern: GoalPattern;         // Recognized pattern type
  
  // Reasoning
  analysisReason: string;       // Why this analysis was made
}

export type GoalPattern = 
  | 'simple_query'      // Direct question, simple answer
  | 'complex_analysis'  // Multi-step reasoning needed
  | 'exploration'       // Unknown territory, try things
  | 'research'          // Information gathering
  | 'creation'          // Building something new
  | 'verification'      // Checking/validating
  | 'optimization'      // Improving existing
  | 'unknown';          // Cannot determine

// ============================================
// STRATEGY INTERFACE
// ============================================

export interface Strategy {
  // Identity
  name: StrategyName;
  description: string;
  
  // Selection
  canHandle(analysis: GoalAnalysis): boolean;
  getScore(analysis: GoalAnalysis): number; // 0-1, higher = better fit
  
  // Execution configuration
  configure(analysis: GoalAnalysis): StrategyConfig;
  
  // Optional: Custom execution hooks
  beforeExecute?(context: StrategyContext): Promise<void>;
  afterExecute?(context: StrategyContext, result: StrategyResult): Promise<void>;
}

export type StrategyName = 
  | 'fast'
  | 'deep'
  | 'react'
  | 'research'
  | 'verification';

// ============================================
// STRATEGY CONFIGURATION
// ============================================

export interface StrategyConfig {
  // Reasoning parameters
  maxIterations: number;        // Max reasoning iterations
  reflectionEnabled: boolean;   // Should Phoenix reflect?
  improvementEnabled: boolean;  // Should Phoenix try to improve?
  
  // Planning parameters
  planningDepth: 'shallow' | 'medium' | 'deep';
  decompositionEnabled: boolean;
  maxSubtasks: number;
  
  // Execution parameters
  parallelExecution: boolean;   // Allow parallel execution?
  retryOnFailure: boolean;
  maxRetries: number;
  
  // Evaluation parameters
  qualityThreshold: number;     // Minimum acceptable score (0-1)
  evaluationDepth: 'quick' | 'standard' | 'thorough';
  
  // Strategy-specific settings
  customSettings: Record<string, unknown>;
  
  // Reasoning for selection (for logging)
  selectionReason: string;
}

// ============================================
// STRATEGY CONTEXT
// ============================================

export interface StrategyContext {
  // Goal information
  goal: string;
  analysis: GoalAnalysis;
  config: StrategyConfig;
  
  // Agent state
  state: AgentState;
  currentTask?: Task;
  currentPlan?: Plan;
  
  // Execution tracking
  startTime: Date;
  iteration: number;
  previousResults: StrategyResult[];
}

// ============================================
// STRATEGY RESULT
// ============================================

export interface StrategyResult {
  // Outcome
  success: boolean;
  decision?: Decision;
  result?: unknown;
  
  // Metrics
  iterations: number;
  stepsCompleted: number;
  qualityScore: number;
  
  // Learning
  lessonsLearned: string[];
  patterns: string[];
  
  // Timing
  duration: number;
  
  // Strategy info
  strategyUsed: StrategyName;
  strategyReason: string;
}

// ============================================
// STRATEGY SELECTION RESULT
// ============================================

export interface StrategySelection {
  selected: StrategyName;
  confidence: number;           // How confident in selection
  reason: string;               // Why this strategy was chosen
  alternatives: Array<{
    strategy: StrategyName;
    score: number;
    reason: string;
  }>;
  
  // Full analysis for logging
  analysis: GoalAnalysis;
}

// ============================================
// DEFAULT CONFIGURATIONS BY STRATEGY
// ============================================

export const DEFAULT_STRATEGY_CONFIGS: Record<StrategyName, Omit<StrategyConfig, 'selectionReason'>> = {
  fast: {
    maxIterations: 3,
    reflectionEnabled: false,
    improvementEnabled: false,
    planningDepth: 'shallow',
    decompositionEnabled: false,
    maxSubtasks: 1,
    parallelExecution: false,
    retryOnFailure: false,
    maxRetries: 0,
    qualityThreshold: 0.5,
    evaluationDepth: 'quick',
    customSettings: {},
  },
  
  deep: {
    maxIterations: 10,
    reflectionEnabled: true,
    improvementEnabled: true,
    planningDepth: 'deep',
    decompositionEnabled: true,
    maxSubtasks: 5,
    parallelExecution: false,
    retryOnFailure: true,
    maxRetries: 3,
    qualityThreshold: 0.8,
    evaluationDepth: 'thorough',
    customSettings: {},
  },
  
  react: {
    maxIterations: 15,
    reflectionEnabled: true,
    improvementEnabled: false,
    planningDepth: 'medium',
    decompositionEnabled: false,
    maxSubtasks: 3,
    parallelExecution: false,
    retryOnFailure: true,
    maxRetries: 2,
    qualityThreshold: 0.6,
    evaluationDepth: 'standard',
    customSettings: {
      observeOnEachStep: true,
      adaptOnFailure: true,
    },
  },
  
  research: {
    maxIterations: 12,
    reflectionEnabled: true,
    improvementEnabled: false,
    planningDepth: 'medium',
    decompositionEnabled: true,
    maxSubtasks: 5,
    parallelExecution: true,
    retryOnFailure: true,
    maxRetries: 2,
    qualityThreshold: 0.7,
    evaluationDepth: 'standard',
    customSettings: {
      gatherFirst: true,
      synthesizeAtEnd: true,
    },
  },
  
  verification: {
    maxIterations: 8,
    reflectionEnabled: true,
    improvementEnabled: true,
    planningDepth: 'medium',
    decompositionEnabled: true,
    maxSubtasks: 3,
    parallelExecution: false,
    retryOnFailure: true,
    maxRetries: 5,
    qualityThreshold: 0.95,
    evaluationDepth: 'thorough',
    customSettings: {
      checkAssumptions: true,
      crossValidate: true,
    },
  },
};

// ============================================
// UTILITY FUNCTIONS
// ============================================

export function createDefaultConfig(
  strategyName: StrategyName,
  reason: string
): StrategyConfig {
  return {
    ...DEFAULT_STRATEGY_CONFIGS[strategyName],
    selectionReason: reason,
  };
}
