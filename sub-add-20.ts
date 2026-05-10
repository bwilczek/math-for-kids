#!/usr/bin/env ts-node

/**
 * Unique math task generator for 10 year olds.
 *
 * Rules:
 * - Only addition or subtraction
 * - Positive integers only
 * - Addition result must be between 11 and 18
 * - Subtraction first operand must be between 11 and 18
 * - All generated examples are unique
 *
 * Usage:
 *   ts-node sub-add-20.ts
 *   ts-node sub-add-20.ts 20
 */

type Operation = "+" | "-";

interface MathTask {
  left: number;
  right: number;
  operation: Operation;
}

const DEFAULT_COUNT = 10;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAdditionTask(): MathTask {
  // Result must be between 11 and 18
  const result = randomInt(11, 18);

  // Generate two positive integers that sum to result
  const left = randomInt(1, result - 1);
  const right = result - left;

  return {
    left,
    right,
    operation: "+",
  };
}

function generateSubtractionTask(): MathTask {
  // First operand must be between 11 and 18
  const left = randomInt(11, 18);
  const leftLast = left  % 10;

  // Ensure going below 10
  const right = randomInt(leftLast + 1, 9);

  return {
    left,
    right,
    operation: "-",
  };
}

function generateTask(): MathTask {
  const operation: Operation = Math.random() < 0.5 ? "+" : "-";

  return operation === "+"
    ? generateAdditionTask()
    : generateSubtractionTask();
}

function formatTask(task: MathTask): string {
  return `${task.left} ${task.operation} ${task.right} =`;
}

function taskKey(task: MathTask): string {
  return `${task.left}${task.operation}${task.right}`;
}

function main(): void {
  const countArg = process.argv[2];
  const count = countArg ? parseInt(countArg, 10) : DEFAULT_COUNT;

  if (isNaN(count) || count <= 0) {
    console.error("Please provide a positive integer as the task count.");
    process.exit(1);
  }

  const tasks: MathTask[] = [];
  const used = new Set<string>();

  // Safety limit in case requested count exceeds possible unique tasks
  const maxAttempts = count * 100;
  let attempts = 0;

  while (tasks.length < count && attempts < maxAttempts) {
    attempts++;

    const task = generateTask();
    const key = taskKey(task);

    if (!used.has(key)) {
      used.add(key);
      tasks.push(task);
    }
  }

  if (tasks.length < count) {
    console.error(
      `Could only generate ${tasks.length} unique tasks with current rules.`
    );
    process.exit(1);
  }

  tasks.forEach((task, _index) => {
    console.log(formatTask(task));
  });
}

main();
