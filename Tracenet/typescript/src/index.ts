/**
 * Tracenet - Universal tracing middleware for agent applications
 * 
 * This package provides automatic tracing setup - just import it and it works!
 */

// Export the main middleware (auto-instrumentation happens when imported)
export * from './middleware';

// Main exports for manual instrumentation
export {
  // Agent name functionality
  setAgentName,
  getAgentName,
  
  // Manual instrumentation
  createManualSpan,
  traceMethod,
  withTracing,
  
  // Utilities
  flushTraces,
  getLangfuse,
  
  // Performance monitoring
  PerformanceMonitor,
  
  // Types
  TracingConfig,
  SpanOptions,
  SpanManager
} from './middleware';

// Auto-setup happens when middleware is imported
console.log('🚀 Tracenet loaded - auto-instrumentation active if configured'); 