import { Sandbox } from '@vercel/sandbox';
import { generateText, tool, stepCountIs, zodSchema } from 'ai';
import { z } from 'zod';
import ms from 'ms';

/**
 * Simple File System Agent POC
 * 
 * Based on Vercel's d0 architecture: give the model bash access
 * and let it explore files using standard Unix tools.
 * 
 * The key insight: less tooling = better results.
 * Instead of 15+ specialized tools, we use just 1: execute bash commands.
 */

// Define the input schema for the execute command tool
const executeCommandInputSchema = z.object({
  command: z.string().describe('The bash command to execute'),
});

// Create the execute command tool that runs in the sandbox
function createExecuteCommandTool(sandbox: Sandbox) {
  return tool({
    description: `Execute a bash command in the sandbox environment.
Use this to explore files and find information using standard Unix tools:
- ls: list directory contents
- cat: read file contents  
- grep: search for patterns in files
- find: locate files by name or pattern
- head/tail: view beginning/end of files
- wc: count lines, words, characters`,
    inputSchema: zodSchema(executeCommandInputSchema),
    execute: async ({ command }) => {
      console.log(`\n🔧 Executing: ${command}`);
      
      // Parse command into cmd and args
      const parts = command.split(' ');
      const cmd = parts[0];
      const args = parts.slice(1);
      
      const result = await sandbox.runCommand(cmd, args);
      
      // Get stdout and stderr (they're async methods)
      const stdout = await result.stdout();
      const stderr = await result.stderr();
      
      // Log output for visibility
      if (stdout) console.log(stdout);
      if (stderr) console.log(`stderr: ${stderr}`);
      
      return {
        stdout,
        stderr,
        exitCode: result.exitCode,
      };
    },
  });
}

// Helper to convert string content to Buffer for writeFiles
function createFileBuffer(content: string): Buffer {
  return Buffer.from(content, 'utf-8');
}

async function main() {
  console.log('🚀 Starting File System Agent POC\n');

  // 1. Create the sandbox - an isolated environment for the agent
  const sandbox = await Sandbox.create({
    timeout: ms('10m'),
  });

  console.log('📦 Sandbox created!\n');

  // 2. Write some example files for the agent to explore
  // In a real app, this would be your semantic layer, codebase, docs, etc.
  // Note: writeFiles expects { path: string; content: Buffer }[]
  await sandbox.writeFiles([
    {
      path: 'data/users.json',
      content: createFileBuffer(JSON.stringify([
        { id: 1, name: 'Alice Chen', email: 'alice@example.com', role: 'admin', createdAt: '2024-01-15' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'user', createdAt: '2024-02-20' },
        { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', role: 'user', createdAt: '2024-03-10' },
        { id: 4, name: 'Diana Miller', email: 'diana@example.com', role: 'moderator', createdAt: '2024-04-05' },
      ], null, 2)),
    },
    {
      path: 'data/products.json',
      content: createFileBuffer(JSON.stringify([
        { id: 1, name: 'Pro Widget', price: 29.99, category: 'tools', inStock: true },
        { id: 2, name: 'Super Gadget', price: 49.99, category: 'electronics', inStock: true },
        { id: 3, name: 'Basic Kit', price: 9.99, category: 'tools', inStock: false },
        { id: 4, name: 'Deluxe Bundle', price: 99.99, category: 'bundles', inStock: true },
      ], null, 2)),
    },
    {
      path: 'data/orders.json',
      content: createFileBuffer(JSON.stringify([
        { id: 101, userId: 1, productId: 2, quantity: 1, total: 49.99, date: '2024-06-01' },
        { id: 102, userId: 2, productId: 1, quantity: 2, total: 59.98, date: '2024-06-02' },
        { id: 103, userId: 1, productId: 4, quantity: 1, total: 99.99, date: '2024-06-03' },
        { id: 104, userId: 3, productId: 1, quantity: 1, total: 29.99, date: '2024-06-04' },
      ], null, 2)),
    },
    {
      path: 'docs/schema.md',
      content: createFileBuffer(`# Data Schema

## Users (data/users.json)
- id: number - Unique identifier
- name: string - Full name
- email: string - Email address
- role: "admin" | "user" | "moderator"
- createdAt: string - ISO date when account was created

## Products (data/products.json)
- id: number - Unique identifier
- name: string - Product name
- price: number - Price in USD
- category: string - Product category
- inStock: boolean - Availability status

## Orders (data/orders.json)
- id: number - Order ID
- userId: number - References users.id
- productId: number - References products.id
- quantity: number - Items ordered
- total: number - Order total in USD
- date: string - Order date
`),
    },
    {
      path: 'docs/README.md',
      content: createFileBuffer(`# Sample Data Store

This directory contains sample e-commerce data for testing.

## Directory Structure
- /data - JSON data files
- /docs - Documentation

## Quick Start
\`\`\`bash
# List all data files
ls data/

# View users
cat data/users.json

# Find admins
grep -i "admin" data/users.json
\`\`\`
`),
    },
  ]);

  console.log('📁 Sample files written to sandbox!\n');

  // 3. Create the agent with a SINGLE tool (the key insight!)
  const executeCommand = createExecuteCommandTool(sandbox);

  // 4. Define the question to answer
  const userQuestion = process.argv[2] || "Who is our top customer by total order value? Show me their details.";
  
  console.log(`💬 Question: ${userQuestion}\n`);
  console.log('─'.repeat(50));

  // 5. Run the agent
  // Using AI Gateway - just pass the model as a string!
  // Format: "provider/model-name" e.g. "anthropic/claude-sonnet-4-20250514"
  const result = await generateText({
    model: 'anthropic/claude-sonnet-4.5',  // AI Gateway string format
    tools: { executeCommand },
    stopWhen: stepCountIs(15), // Allow up to 15 steps for exploration
    system: `You are a helpful data analyst with access to a file system containing data files.

Your approach:
1. First, explore what files are available (ls, find)
2. Read documentation if present to understand the data structure
3. Use grep, cat, and other Unix tools to find and analyze data
4. Reason through the data to answer the question

Be efficient - don't read files you don't need. Use grep to search when looking for specific information.

Always explain your reasoning and show your work.`,
    prompt: userQuestion,
  });

  console.log('\n' + '─'.repeat(50));
  console.log('\n✅ Final Answer:\n');
  console.log(result.text);

  // Show some stats
  console.log('\n📊 Stats:');
  console.log(`   Steps taken: ${result.steps.length}`);
  console.log(`   Tool calls: ${result.steps.filter(s => s.toolCalls?.length).length}`);

  // 6. Cleanup
  await sandbox.stop();
  console.log('\n🧹 Sandbox stopped.');
}

main().catch(console.error);
