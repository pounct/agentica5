/**
 * Phoenix v4 - Strategy Selector
 * 
 * THE KEY COMPONENT for adaptive intelligence.
 * 
 * This is what makes Phoenix truly intelligent:
 * It doesn't just decide WHAT to do, it decides HOW to think.
 * 
 * Selection is DETERMINISTIC (rule-based), not LLM-based.
 * This ensures stability and predictability.
 */

import type { 
  StrategyName, 
  GoalAnalysis, 
  GoalPattern,
  StrategySelection,
  StrategyConfig 
} from './strategy';
import { StrategyRegistry, getStrategyRegistry } from './strategy_registry';

// ============================================
// GOAL ANALYZER
// ============================================

export class GoalAnalyzer {
  /**
   * Analyze a goal to determine its characteristics
   * This is the intelligence behind strategy selection
   */
  analyze(goal: string): GoalAnalysis {
    const lowerGoal = goal.toLowerCase();
    
    // Detect pattern
    const pattern = this.detectPattern(goal, lowerGoal);
    
    // Calculate complexity
    const complexity = this.calculateComplexity(goal, pattern);
    
    // Estimate steps
    const estimatedSteps = this.estimateSteps(goal, pattern, complexity);
    
    // Calculate uncertainty
    const uncertainty = this.calculateUncertainty(goal, pattern);
    
    // Determine characteristics
    const requiresResearch = this.detectResearchNeed(goal, lowerGoal);
    const requiresVerification = this.detectVerificationNeed(goal, lowerGoal);
    const requiresAnalysis = this.detectAnalysisNeed(goal, lowerGoal);
    const isTimeSensitive = this.detectTimeSensitivity(goal, lowerGoal);
    const isCritical = this.detectCriticality(goal, lowerGoal);
    
    // Build reason
    const analysisReason = this.buildAnalysisReason({
      pattern,
      complexity,
      estimatedSteps,
      uncertainty,
      requiresResearch,
      requiresVerification,
      requiresAnalysis,
      isTimeSensitive,
      isCritical,
    });
    
    return {
      goal,
      complexity,
      estimatedSteps,
      uncertainty,
      requiresResearch,
      requiresVerification,
      requiresAnalysis,
      isTimeSensitive,
      isCritical,
      pattern,
      analysisReason,
    };
  }

  /**
   * Detect goal pattern
   */
  private detectPattern(goal: string, lowerGoal: string): GoalPattern {
    // Simple query patterns
    const simplePatterns = [
      /^(what|who|when|where|is|are|can|does|do)\s/i,
      /^(give me|tell me|show me|get)\s/i,
      /^(summarize|summarise|brief|quick)\s/i,
    ];
    
    // Complex analysis patterns
    const complexPatterns = [
      /(analyze|analyse|evaluate|assess|compare|contrast)/i,
      /(design|architect|build|create|develop|implement)/i,
      /(explain|describe|elaborate|detail)\s+(how|why|what)/i,
      /(step[- ]by[- ]step|comprehensive|thorough)/i,
    ];
    
    // Exploration patterns
    const explorationPatterns = [
      /(explore|investigate|try|experiment|discover)/i,
      /(figure out|find out|work out)/i,
      /(i don't know|not sure|unclear)/i,
    ];
    
    // Research patterns
    const researchPatterns = [
      /(research|search|find|gather|collect)\s+(information|data|facts)/i,
      /(look up|search for|find out about)/i,
      /(what are|compare|best|review)/i,
    ];
    
    // Verification patterns
    const verificationPatterns = [
      /(verify|validate|check|confirm|ensure)/i,
      /(test|debug|fix|correct|review)/i,
      /(is (this|it) correct|right|accurate)/i,
    ];
    
    // Creation patterns
    const creationPatterns = [
      /(create|make|build|generate|write|compose)/i,
      /(design|develop|implement|code|program)/i,
    ];
    
    // Optimization patterns
    const optimizationPatterns = [
      /(optimize|optimise|improve|enhance|refine)/i,
      /(better|faster|more efficient)/i,
      /(reduce|increase|maximize|minimize)/i,
    ];
    
    // Check patterns in order of specificity
    if (verificationPatterns.some(p => p.test(goal))) {
      return 'verification';
    }
    if (explorationPatterns.some(p => p.test(goal))) {
      return 'exploration';
    }
    if (researchPatterns.some(p => p.test(goal))) {
      return 'research';
    }
    if (optimizationPatterns.some(p => p.test(goal))) {
      return 'optimization';
    }
    if (creationPatterns.some(p => p.test(goal))) {
      return 'creation';
    }
    if (complexPatterns.some(p => p.test(goal))) {
      return 'complex_analysis';
    }
    if (simplePatterns.some(p => p.test(goal))) {
      return 'simple_query';
    }
    
    return 'unknown';
  }

  /**
   * Calculate complexity score (0-1)
   */
  private calculateComplexity(goal: string, pattern: GoalPattern): number {
    let complexity = 0.3; // Base complexity
    
    // Pattern-based adjustments
    const patternComplexity: Record<GoalPattern, number> = {
      simple_query: -0.2,
      complex_analysis: 0.4,
      exploration: 0.3,
      research: 0.2,
      creation: 0.3,
      verification: 0.2,
      optimization: 0.3,
      unknown: 0,
    };
    complexity += patternComplexity[pattern] || 0;
    
    // Length factor (longer = more complex)
    const wordCount = goal.split(/\s+/).length;
    if (wordCount > 20) complexity += 0.15;
    if (wordCount > 40) complexity += 0.1;
    
    // Multiple clauses
    const clauses = (goal.match(/[,;]/g) || []).length;
    complexity += clauses * 0.05;
    
    // Keywords suggesting complexity
    const complexKeywords = [
      'multiple', 'several', 'various', 'complex', 'comprehensive',
      'thorough', 'detailed', 'extensive', 'deep', 'complete'
    ];
    for (const keyword of complexKeywords) {
      if (goal.toLowerCase().includes(keyword)) {
        complexity += 0.05;
      }
    }
    
    return Math.min(1, Math.max(0, complexity));
  }

  /**
   * Estimate number of steps needed
   */
  private estimateSteps(goal: string, pattern: GoalPattern, complexity: number): number {
    // Base steps by pattern
    const baseSteps: Record<GoalPattern, number> = {
      simple_query: 1,
      complex_analysis: 5,
      exploration: 4,
      research: 4,
      creation: 5,
      verification: 3,
      optimization: 4,
      unknown: 3,
    };
    
    let steps = baseSteps[pattern] || 3;
    
    // Adjust by complexity
    steps += Math.round(complexity * 3);
    
    // Word count adjustment
    const wordCount = goal.split(/\s+/).length;
    if (wordCount > 30) steps += 1;
    if (wordCount > 50) steps += 1;
    
    return Math.min(10, Math.max(1, steps));
  }

  /**
   * Calculate uncertainty score (0-1)
   */
  private calculateUncertainty(goal: string, pattern: GoalPattern): number {
    let uncertainty = 0.3;
    
    // Exploration = high uncertainty
    if (pattern === 'exploration') uncertainty += 0.4;
    if (pattern === 'unknown') uncertainty += 0.3;
    
    // Keywords suggesting uncertainty
    const uncertainKeywords = [
      'might', 'maybe', 'perhaps', 'possibly', 'could',
      'not sure', 'unclear', 'uncertain', 'unknown'
    ];
    for (const keyword of uncertainKeywords) {
      if (goal.toLowerCase().includes(keyword)) {
        uncertainty += 0.1;
      }
    }
    
    // Known = lower uncertainty
    const certainKeywords = [
      'exactly', 'specifically', 'precisely', 'definitely'
    ];
    for (const keyword of certainKeywords) {
      if (goal.toLowerCase().includes(keyword)) {
        uncertainty -= 0.1;
      }
    }
    
    return Math.min(1, Math.max(0, uncertainty));
  }

  /**
   * Detect if research is needed
   */
  private detectResearchNeed(goal: string, lowerGoal: string): boolean {
    const researchKeywords = [
      'research', 'search', 'find', 'gather', 'collect',
      'look up', 'information', 'data', 'facts', 'sources'
    ];
    return researchKeywords.some(k => lowerGoal.includes(k));
  }

  /**
   * Detect if verification is needed
   */
  private detectVerificationNeed(goal: string, lowerGoal: string): boolean {
    const verificationKeywords = [
      'verify', 'validate', 'check', 'confirm', 'ensure',
      'test', 'correct', 'accurate', 'right', 'proper'
    ];
    return verificationKeywords.some(k => lowerGoal.includes(k));
  }

  /**
   * Detect if deep analysis is needed
   */
  private detectAnalysisNeed(goal: string, lowerGoal: string): boolean {
    const analysisKeywords = [
      'analyze', 'analyse', 'evaluate', 'assess', 'compare',
      'explain', 'reason', 'understand', 'why', 'how'
    ];
    return analysisKeywords.some(k => lowerGoal.includes(k));
  }

  /**
   * Detect if time is critical
   */
  private detectTimeSensitivity(goal: string, lowerGoal: string): boolean {
    const timeKeywords = [
      'quick', 'fast', 'urgent', 'asap', 'immediately',
      'now', 'hurry', 'brief', 'short', 'concise'
    ];
    return timeKeywords.some(k => lowerGoal.includes(k));
  }

  /**
   * Detect if the task is critical
   */
  private detectCriticality(goal: string, lowerGoal: string): boolean {
    const criticalKeywords = [
      'critical', 'important', 'crucial', 'essential', 'vital',
      'must', 'required', 'necessary', 'key', 'major'
    ];
    return criticalKeywords.some(k => lowerGoal.includes(k));
  }

  /**
   * Build human-readable analysis reason
   */
  private buildAnalysisReason(params: {
    pattern: GoalPattern;
    complexity: number;
    estimatedSteps: number;
    uncertainty: number;
    requiresResearch: boolean;
    requiresVerification: boolean;
    requiresAnalysis: boolean;
    isTimeSensitive: boolean;
    isCritical: boolean;
  }): string {
    const reasons: string[] = [];
    
    reasons.push(`Pattern: ${params.pattern}`);
    reasons.push(`Complexity: ${(params.complexity * 100).toFixed(0)}%`);
    reasons.push(`Est. steps: ${params.estimatedSteps}`);
    
    if (params.requiresResearch) reasons.push('needs research');
    if (params.requiresVerification) reasons.push('needs verification');
    if (params.requiresAnalysis) reasons.push('needs analysis');
    if (params.isTimeSensitive) reasons.push('time-sensitive');
    if (params.isCritical) reasons.push('critical');
    if (params.uncertainty > 0.5) reasons.push(`uncertainty: ${(params.uncertainty * 100).toFixed(0)}%`);
    
    return reasons.join(', ');
  }
}

// ============================================
// STRATEGY SELECTOR
// ============================================

export class StrategySelector {
  private registry: StrategyRegistry;
  private analyzer: GoalAnalyzer;
  
  constructor(registry?: StrategyRegistry) {
    this.registry = registry || getStrategyRegistry();
    this.analyzer = new GoalAnalyzer();
  }

  /**
   * Select the best strategy for a goal
   * 
   * This is the CORE INTELLIGENCE of the Strategy Layer.
   * Uses deterministic rules, NOT LLM.
   */
  select(goal: string): StrategySelection {
    // Step 1: Analyze the goal
    const analysis = this.analyzer.analyze(goal);
    
    // Step 2: Score all strategies
    const scores = this.scoreAllStrategies(analysis);
    
    // Step 3: Select best strategy
    const sortedScores = scores.sort((a, b) => b.score - a.score);
    const winner = sortedScores[0];
    
    // Step 4: Calculate confidence
    const confidence = this.calculateConfidence(sortedScores);
    
    // Step 5: Build selection result
    return {
      selected: winner.strategy,
      confidence,
      reason: winner.reason,
      alternatives: sortedScores.slice(1, 3),
      analysis,
    };
  }

  /**
   * Score all strategies for the given analysis
   */
  private scoreAllStrategies(analysis: GoalAnalysis): Array<{
    strategy: StrategyName;
    score: number;
    reason: string;
  }> {
    const scores: Array<{
      strategy: StrategyName;
      score: number;
      reason: string;
    }> = [];

    // Score Fast Strategy
    scores.push(this.scoreFastStrategy(analysis));
    
    // Score Deep Strategy
    scores.push(this.scoreDeepStrategy(analysis));
    
    // Score ReAct Strategy
    scores.push(this.scoreReactStrategy(analysis));
    
    // Score Research Strategy
    scores.push(this.scoreResearchStrategy(analysis));
    
    // Score Verification Strategy
    scores.push(this.scoreVerificationStrategy(analysis));

    return scores;
  }

  /**
   * Score Fast Strategy
   * Best for: Simple, quick, low complexity tasks
   */
  private scoreFastStrategy(analysis: GoalAnalysis): {
    strategy: StrategyName;
    score: number;
    reason: string;
  } {
    let score = 0.5; // Base score
    const reasons: string[] = [];
    
    // High score for simple patterns
    if (analysis.pattern === 'simple_query') {
      score += 0.35;
      reasons.push('simple query pattern');
    }
    
    // High score for low complexity
    if (analysis.complexity < 0.3) {
      score += 0.25;
      reasons.push('low complexity');
    }
    
    // High score for time sensitivity
    if (analysis.isTimeSensitive) {
      score += 0.2;
      reasons.push('time-sensitive');
    }
    
    // Low estimated steps
    if (analysis.estimatedSteps <= 2) {
      score += 0.15;
      reasons.push('few steps needed');
    }
    
    // Penalize for complexity
    if (analysis.complexity > 0.6) {
      score -= 0.3;
      reasons.push('complex goal reduces fit');
    }
    
    // Penalize for research/verification needs
    if (analysis.requiresResearch) score -= 0.1;
    if (analysis.requiresVerification) score -= 0.1;
    
    return {
      strategy: 'fast',
      score: Math.min(1, Math.max(0, score)),
      reason: reasons.join('; ') || 'baseline fast strategy',
    };
  }

  /**
   * Score Deep Strategy
   * Best for: Complex, analytical, multi-step tasks
   */
  private scoreDeepStrategy(analysis: GoalAnalysis): {
    strategy: StrategyName;
    score: number;
    reason: string;
  } {
    let score = 0.3; // Base score (lower than fast, as it's more expensive)
    const reasons: string[] = [];
    
    // High score for complex patterns
    if (analysis.pattern === 'complex_analysis') {
      score += 0.4;
      reasons.push('complex analysis pattern');
    }
    
    if (analysis.pattern === 'creation') {
      score += 0.3;
      reasons.push('creation pattern');
    }
    
    // High score for high complexity
    if (analysis.complexity > 0.6) {
      score += 0.25;
      reasons.push('high complexity');
    }
    
    // High score for analysis needs
    if (analysis.requiresAnalysis) {
      score += 0.2;
      reasons.push('requires analysis');
    }
    
    // Many steps needed
    if (analysis.estimatedSteps > 4) {
      score += 0.15;
      reasons.push('many steps needed');
    }
    
    // Critical task
    if (analysis.isCritical) {
      score += 0.15;
      reasons.push('critical task');
    }
    
    // Penalize for time sensitivity (deep takes longer)
    if (analysis.isTimeSensitive) {
      score -= 0.2;
      reasons.push('time sensitivity reduces fit');
    }
    
    return {
      strategy: 'deep',
      score: Math.min(1, Math.max(0, score)),
      reason: reasons.join('; ') || 'baseline deep strategy',
    };
  }

  /**
   * Score ReAct Strategy
   * Best for: Exploration, unknown territory, adaptive execution
   */
  private scoreReactStrategy(analysis: GoalAnalysis): {
    strategy: StrategyName;
    score: number;
    reason: string;
  } {
    let score = 0.25; // Base score
    const reasons: string[] = [];
    
    // High score for exploration pattern
    if (analysis.pattern === 'exploration') {
      score += 0.45;
      reasons.push('exploration pattern');
    }
    
    // High score for high uncertainty
    if (analysis.uncertainty > 0.5) {
      score += 0.3;
      reasons.push('high uncertainty');
    }
    
    // Unknown pattern
    if (analysis.pattern === 'unknown') {
      score += 0.25;
      reasons.push('unknown pattern needs exploration');
    }
    
    // Good for research too
    if (analysis.requiresResearch) {
      score += 0.15;
      reasons.push('requires research');
    }
    
    // Penalize for simple patterns
    if (analysis.pattern === 'simple_query') {
      score -= 0.2;
      reasons.push('simple query doesn\'t need ReAct');
    }
    
    return {
      strategy: 'react',
      score: Math.min(1, Math.max(0, score)),
      reason: reasons.join('; ') || 'baseline react strategy',
    };
  }

  /**
   * Score Research Strategy
   * Best for: Information gathering, comparison, exploration
   */
  private scoreResearchStrategy(analysis: GoalAnalysis): {
    strategy: StrategyName;
    score: number;
    reason: string;
  } {
    let score = 0.2; // Base score
    const reasons: string[] = [];
    
    // High score for research pattern
    if (analysis.pattern === 'research') {
      score += 0.45;
      reasons.push('research pattern');
    }
    
    // High score for research need
    if (analysis.requiresResearch) {
      score += 0.35;
      reasons.push('requires information gathering');
    }
    
    // Good for comparison
    if (analysis.goal.toLowerCase().includes('compare')) {
      score += 0.2;
      reasons.push('comparison task');
    }
    
    return {
      strategy: 'research',
      score: Math.min(1, Math.max(0, score)),
      reason: reasons.join('; ') || 'baseline research strategy',
    };
  }

  /**
   * Score Verification Strategy
   * Best for: Testing, validation, quality assurance
   */
  private scoreVerificationStrategy(analysis: GoalAnalysis): {
    strategy: StrategyName;
    score: number;
    reason: string;
  } {
    let score = 0.2; // Base score
    const reasons: string[] = [];
    
    // High score for verification pattern
    if (analysis.pattern === 'verification') {
      score += 0.45;
      reasons.push('verification pattern');
    }
    
    // High score for verification need
    if (analysis.requiresVerification) {
      score += 0.35;
      reasons.push('requires verification');
    }
    
    // High score for critical tasks
    if (analysis.isCritical) {
      score += 0.2;
      reasons.push('critical task needs verification');
    }
    
    // Penalize for time sensitivity
    if (analysis.isTimeSensitive) {
      score -= 0.15;
      reasons.push('time sensitivity reduces fit');
    }
    
    return {
      strategy: 'verification',
      score: Math.min(1, Math.max(0, score)),
      reason: reasons.join('; ') || 'baseline verification strategy',
    };
  }

  /**
   * Calculate confidence in the selection
   * Higher gap between top and second = higher confidence
   */
  private calculateConfidence(
    sortedScores: Array<{ strategy: StrategyName; score: number; reason: string }>
  ): number {
    if (sortedScores.length < 2) return 1;
    
    const topScore = sortedScores[0].score;
    const secondScore = sortedScores[1].score;
    
    // Gap-based confidence
    const gap = topScore - secondScore;
    const confidence = 0.5 + (gap * 0.5);
    
    // Boost confidence if top score is very high
    if (topScore > 0.8) {
      return Math.min(1, confidence + 0.1);
    }
    
    // Reduce confidence if scores are close
    if (gap < 0.1) {
      return Math.max(0.3, confidence - 0.2);
    }
    
    return Math.min(1, Math.max(0, confidence));
  }

  /**
   * Get the configuration for the selected strategy
   */
  getConfig(selection: StrategySelection): StrategyConfig {
    const strategy = this.registry.get(selection.selected);
    if (!strategy) {
      throw new Error(`Strategy not found: ${selection.selected}`);
    }
    return strategy.configure(selection.analysis);
  }
}

// ============================================
// SINGLETON INSTANCE
// ============================================

let selectorInstance: StrategySelector | null = null;

export function getStrategySelector(): StrategySelector {
  if (!selectorInstance) {
    selectorInstance = new StrategySelector();
  }
  return selectorInstance;
}

export function createStrategySelector(registry?: StrategyRegistry): StrategySelector {
  return new StrategySelector(registry);
}

// Export analyzer for testing
export { GoalAnalyzer };
