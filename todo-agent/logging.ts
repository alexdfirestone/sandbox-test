/**
 * Logging Utilities for Todo-Agent
 * 
 * Provides colorful terminal output for tracking agent progress,
 * tool calls, and todo recitations.
 */

export const COLORS = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  gray: '\x1b[90m',
  red: '\x1b[31m',
};

export function log(emoji: string, message: string, color = COLORS.reset) {
  console.log(`${color}${emoji} ${message}${COLORS.reset}`);
}

export function logSection(title: string) {
  console.log();
  console.log(`${COLORS.cyan}${'─'.repeat(60)}${COLORS.reset}`);
  console.log(`${COLORS.bright}${COLORS.cyan}  ${title}${COLORS.reset}`);
  console.log(`${COLORS.cyan}${'─'.repeat(60)}${COLORS.reset}`);
}

export function logCommand(command: string) {
  console.log(`${COLORS.yellow}  $ ${command}${COLORS.reset}`);
}

export function logOutput(output: string, isError = false) {
  if (!output.trim()) return;
  const color = isError ? COLORS.red : COLORS.gray;
  const lines = output.trim().split('\n');
  lines.forEach(line => {
    console.log(`${color}    ${line}${COLORS.reset}`);
  });
}

export function logTodoUpdate(content: string) {
  console.log(`${COLORS.green}  📋 Todo State:${COLORS.reset}`);
  const lines = content.trim().split('\n');
  lines.forEach(line => {
    const isChecked = line.includes('[x]');
    const color = isChecked ? COLORS.green : COLORS.dim;
    console.log(`${color}    ${line}${COLORS.reset}`);
  });
}

export function logStats(stats: {
  totalSteps: number;
  toolCalls: number;
  todoReadCount: number;
  duration: string;
}) {
  logSection('Execution Stats');
  
  console.log(`${COLORS.cyan}  ┌─────────────────────────────────────┐${COLORS.reset}`);
  console.log(`${COLORS.cyan}  │${COLORS.reset} Total Steps:        ${COLORS.bright}${stats.totalSteps.toString().padStart(10)}${COLORS.reset}   ${COLORS.cyan}│${COLORS.reset}`);
  console.log(`${COLORS.cyan}  │${COLORS.reset} Tool Calls:         ${COLORS.bright}${stats.toolCalls.toString().padStart(10)}${COLORS.reset}   ${COLORS.cyan}│${COLORS.reset}`);
  console.log(`${COLORS.cyan}  │${COLORS.reset} Todo Recitations:   ${COLORS.green}${stats.todoReadCount.toString().padStart(10)}${COLORS.reset}   ${COLORS.cyan}│${COLORS.reset}`);
  console.log(`${COLORS.cyan}  │${COLORS.reset} Duration:           ${COLORS.bright}${(stats.duration + 's').padStart(10)}${COLORS.reset}   ${COLORS.cyan}│${COLORS.reset}`);
  console.log(`${COLORS.cyan}  └─────────────────────────────────────┘${COLORS.reset}`);
}

export function logBanner() {
  console.clear();
  console.log(`${COLORS.bright}${COLORS.cyan}`);
  console.log(`╔════════════════════════════════════════════════════════════╗`);
  console.log(`║         Stock Analysis Agent                               ║`);
  console.log(`║         Todo-Based Context Engineering                     ║`);
  console.log(`╚════════════════════════════════════════════════════════════╝${COLORS.reset}`);
  console.log();
  log('💡', 'Demonstrating the "recitation" technique from Manus:', COLORS.dim);
  log('  ', 'The agent maintains a todo.md to keep goals in recent attention.', COLORS.dim);
}

