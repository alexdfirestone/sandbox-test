/**
 * Tool Definitions for Todo-Agent
 * 
 * Provides the execute_command tool that the agent uses to
 * interact with the sandbox environment.
 */

import { Sandbox } from '@vercel/sandbox';
import { tool, zodSchema } from 'ai';
import { z } from 'zod';
import { COLORS, logCommand, logOutput, logTodoUpdate } from './logging';

const executeCommandInputSchema = z.object({
  command: z.string().describe('The bash command to execute'),
});

// Tracking state for recitations
export let stepNumber = 0;
export let todoReadCount = 0;

export function resetCounters() {
  stepNumber = 0;
  todoReadCount = 0;
}

export function createExecuteCommandTool(sandbox: Sandbox) {
  return tool({
    description: `Execute a bash command in the sandbox environment.
Use this for ALL operations:
- Create/update todo.md with: echo "content" > todo.md
- Read files with: cat filename
- List files with: ls directory/
- Search with: grep pattern file
- Sort/filter with: sort, head, tail, wc, awk
- CSV operations: cut -d',' -f1,2 file.csv

Always maintain and update todo.md to track progress through tasks.`,
    inputSchema: zodSchema(executeCommandInputSchema),
    execute: async ({ command }) => {
      stepNumber++;
      const isTodoRead = command.includes('cat todo.md');
      const isTodoWrite = command.includes('todo.md') && (command.includes('echo') || command.includes('>'));
      
      if (isTodoRead) {
        todoReadCount++;
        console.log(`\n${COLORS.magenta}[Step ${stepNumber}] 🔄 RECITATION #${todoReadCount}${COLORS.reset}`);
      } else if (isTodoWrite) {
        console.log(`\n${COLORS.blue}[Step ${stepNumber}] 📝 Updating Todo${COLORS.reset}`);
      } else {
        console.log(`\n${COLORS.yellow}[Step ${stepNumber}] 🔧 Executing Task${COLORS.reset}`);
      }
      
      logCommand(command);
      
      // Handle complex commands with pipes/redirects via sh -c
      let result;
      if (command.includes('|') || command.includes('>') || command.includes('&&') || command.includes(';') || command.includes('$(')) {
        result = await sandbox.runCommand('sh', ['-c', command]);
      } else {
        const parts = command.split(' ');
        const cmd = parts[0];
        const args = parts.slice(1);
        result = await sandbox.runCommand(cmd, args);
      }
      
      const stdout = await result.stdout();
      const stderr = await result.stderr();
      
      // Special formatting for todo.md reads
      if (isTodoRead && stdout) {
        logTodoUpdate(stdout);
      } else {
        logOutput(stdout);
      }
      
      if (stderr) logOutput(stderr, true);
      
      return { stdout, stderr, exitCode: result.exitCode };
    },
  });
}

