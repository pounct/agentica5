/**
 * Phoenix v4 - Strategy Layer
 * 
 * STRATEGY = THINKING MODE
 * 
 * This layer determines HOW Phoenix reasons, not WHAT it does.
 * 
 * The Strategy Selector is the KEY component for adaptive intelligence.
 * Selection is DETERMINISTIC (rule-based), not LLM-based.
 */

// Core types and interfaces
export type {
  GoalAnalysis,
  GoalPattern,
  Strategy,
  StrategyName,
  StrategyConfig,
  StrategyContext,
  StrategyResult,
  StrategySelection,
} from './strategy';

export {
  DEFAULT_STRATEGY_CONFIGS,
  createDefaultConfig,
} from './strategy';

// Registry
export {
  StrategyRegistry,
  getStrategyRegistry,
  createStrategyRegistry,
} from './strategy_registry';

// Selector (KEY COMPONENT)
export {
  StrategySelector,
  GoalAnalyzer,
  getStrategySelector,
  createStrategySelector,
} from './strategy_selector';

// Executor
export {
  StrategyExecutor,
  getStrategyExecutor,
  createStrategyExecutor,
  type StrategyExecutionParams,
  type StrategyExecutionHandler,
  type ExecutionLogEntry,
} from './strategy_executor';

// Strategy implementations
export {
  FastStrategy,
  createFastStrategy,
  DeepStrategy,
  createDeepStrategy,
  ReactStrategy,
  createReactStrategy,
  createReactState,
  type ReactState,
} from './strategies';

// ============================================
// AUTO-REGISTRATION HELPER
// ============================================

import { getStrategyRegistry } from './strategy_registry';
import { createFastStrategy } from './strategies/fast_strategy';
import { createDeepStrategy } from './strategies/deep_strategy';
import { createReactStrategy } from './strategies/react_strategy';

let registered = false;

/**
 * Register all built-in strategies
 * Call this once during initialization
 */
export function registerBuiltinStrategies(): void {
  if (registered) return;
  
  const registry = getStrategyRegistry();
  
  registry.register(createFastStrategy());
  registry.register(createDeepStrategy());
  registry.register(createReactStrategy());
  
  registered = true;
}

/**
 * Check if strategies are registered
 */
export function areStrategiesRegistered(): boolean {
  return registered;
}
