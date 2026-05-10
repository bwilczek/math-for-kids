#!/usr/bin/env ts-node

/**
 * Multiplication & division task generator for kids.
 *
 * Rules:
 * - Tasks are either multiplication (*) or division (/)
 * - Results are always whole positive integers
 * - All tasks are unique
 *
 * Range rule:
 *   maxRange determines the largest multiplication table included.
 *
 * Example for maxRange = 5:
 *   Allowed:
 *     5 * 10
 *     10 * 5
 *     6 * 5
 *
 *   NOT allowed:
 *     6 * 6
 *     7 * 8
 *
 * Meaning:
 *   At least one operand must be <= maxRange.
 *
 * Usage:
 *   ts-node mult-div.ts 20 5
 *
 * Arguments:
 *   1. task count
 *   2. max range (1-10)
 */

type Operation = "⋅" | ":";

interface MathTask {
  left: number;
  right: number;
  operation: Operation;
}

const MAX_MULTIPLIER = 10;

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isAllowedPair(a: number, b: number, maxRange: number): boolean {
  return a <= maxRange || b <= maxRange;
}

function generateMultiplicationTask(maxRange: number): MathTask {
  while (true) {
    const left = randomInt(1, MAX_MULTIPLIER);
    const right = randomInt(1, MAX_MULTIPLIER);

    if (isAllowedPair(left, right, maxRange)) {
      return {
        left,
        right,
        operation: "⋅",
      };
    }
  }
}

function generateDivisionTask(maxRange: number): MathTask {
  while (true) {
    const divisor = randomInt(1, MAX_MULTIPLIER);
    const result = randomInt(1, MAX_MULTIPLIER);

    if (isAllowedPair(divisor, result, maxRange)) {
      return {
        left: divisor * result,
        right: divisor,
        operation: ":",
      };
    }
  }
}

function generateTask(maxRange: number): MathTask {
  const operation: Operation = Math.random() < 0.5 ? "⋅" : ":";

  return operation === "⋅"
    ? generateMultiplicationTask(maxRange)
    : generateDivisionTask(maxRange);
}

function taskKey(task: MathTask): string {
  return `${task.left}${task.operation}${task.right}`;
}

function formatTask(task: MathTask): string {
  return `${task.left} ${task.operation} ${task.right} =`;
}

function main(): void {
  const countArg = process.argv[2];
  const maxRangeArg = process.argv[3];

  const count = parseInt(countArg, 10);
  const maxRange = parseInt(maxRangeArg, 10);

  if (isNaN(count) || count <= 0) {
    console.error("Task count must be a positive integer.");
    process.exit(1);
  }

  if (
    isNaN(maxRange) ||
    maxRange < 1 ||
    maxRange > MAX_MULTIPLIER
  ) {
    console.error(`Max range must be between 1 and ${MAX_MULTIPLIER}.`);
    process.exit(1);
  }

  const tasks: MathTask[] = [];
  const used = new Set<string>();

  const maxAttempts = count * 100;
  let attempts = 0;

  while (tasks.length < count && attempts < maxAttempts) {
    attempts++;

    const task = generateTask(maxRange);
    const key = taskKey(task);

    if (!used.has(key)) {
      used.add(key);
      tasks.push(task);
    }
  }

  if (tasks.length < count) {
    console.error(
      `Could only generate ${tasks.length} unique tasks.`
    );
    process.exit(1);
  }

  tasks.forEach((task, _index) => {
    console.log(formatTask(task));
  });
}

main();
