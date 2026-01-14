/**
 * Stock Analysis Agent - Todo-Based Context Engineering
 * 
 * Demonstrates the "recitation" technique from Manus's context engineering:
 * The agent creates and maintains a todo.md file, checking off items
 * as it progresses. This keeps goals in the model's recent attention span,
 * preventing drift on long multi-step tasks.
 * 
 * Key insight: By constantly rewriting/reading the todo list, the agent
 * "recites" its objectives into the end of the context, biasing attention
 * toward the task objective without special architectural changes.
 */

import { Sandbox } from '@vercel/sandbox';
import { generateText, stepCountIs } from 'ai';
import ms from 'ms';
import * as fs from 'fs';
import * as path from 'path';

import { logBanner, logSection, log, logTodoUpdate, logStats, COLORS } from './logging';
import { createExecuteCommandTool, todoReadCount, resetCounters } from './tools';
import { SYSTEM_PROMPT, DEFAULT_TASK } from './scenario';

// ─────────────────────────────────────────────────────────────────────────────
// Helper Functions
// ─────────────────────────────────────────────────────────────────────────────

function createFileBuffer(content: string): Buffer {
  return Buffer.from(content, 'utf-8');
}

function loadDataFile(filename: string): string {
  const filePath = path.join(__dirname, 'data', filename);
  return fs.readFileSync(filePath, 'utf-8');
}

// ─────────────────────────────────────────────────────────────────────────────
// Main
// ─────────────────────────────────────────────────────────────────────────────

async function main() {
  // Reset counters for fresh run
  resetCounters();
  
  logBanner();
  logSection('Initializing Sandbox');

  const sandbox = await Sandbox.create({
    timeout: ms('10m'),
  });

  log('📦', 'Sandbox created');

  // Load data files from disk
  const companies = loadDataFile('companies.csv');
  const prices = loadDataFile('prices.csv');
  const financials = loadDataFile('financials.csv');
  const transactions = loadDataFile('transactions.csv');

  // Write data files to sandbox
  await sandbox.writeFiles([
    { path: 'portfolio/companies.csv', content: createFileBuffer(companies) },
    { path: 'portfolio/prices.csv', content: createFileBuffer(prices) },
    { path: 'portfolio/financials.csv', content: createFileBuffer(financials) },
    { path: 'portfolio/transactions.csv', content: createFileBuffer(transactions) },
  ]);

  log('📁', 'Data files written to portfolio/ directory:');
  log('  ', '• companies.csv (15 companies with sector, market cap, employees)', COLORS.dim);
  log('  ', '• prices.csv (3 days of trading data, 45 records)', COLORS.dim);
  log('  ', '• financials.csv (2 quarters of financials, 30 records)', COLORS.dim);
  log('  ', '• transactions.csv (trading history, 47 transactions)', COLORS.dim);

  const executeCommand = createExecuteCommandTool(sandbox);

  // Get task from command line or use default
  const userQuestion = process.argv[2] || DEFAULT_TASK;
  
  logSection('Task');
  console.log(`${COLORS.bright}${userQuestion}${COLORS.reset}`);

  logSection('Agent Execution');

  const startTime = Date.now();
  
  const result = await generateText({
    model: 'anthropic/claude-sonnet-4.5',
    tools: { executeCommand },
    stopWhen: stepCountIs(50), // Allow more steps for complex analysis
    system: SYSTEM_PROMPT,
    prompt: userQuestion,
  });

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);

  logSection('Final Answer');
  console.log(`${COLORS.bright}${result.text}${COLORS.reset}`);

  // Show final todo state
  logSection('Final Todo.md State');
  const todoResult = await sandbox.runCommand('cat', ['todo.md']);
  const todoContent = await todoResult.stdout();
  if (todoContent) {
    logTodoUpdate(todoContent);
  } else {
    console.log(`${COLORS.dim}  (no todo.md found)${COLORS.reset}`);
  }

  // Stats
  const toolCalls = result.steps.filter(s => s.toolCalls?.length).length;
  
  logStats({
    totalSteps: result.steps.length,
    toolCalls,
    todoReadCount,
    duration,
  });
  
  console.log();
  log('💡', `The agent performed ${todoReadCount} recitations - each time reading todo.md`, COLORS.dim);
  log('  ', 'to keep its goals in recent context and prevent drift.', COLORS.dim);

  await sandbox.stop();
  console.log();
  log('🧹', 'Sandbox stopped. Done!');
}

main().catch(console.error);

