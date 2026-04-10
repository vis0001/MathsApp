import { Question, Operation, Difficulty } from '../types';
import { OPERATION_SYMBOLS } from '../constants';

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateAdditionQuestion(difficulty: Difficulty): Question {
  let num1: number, num2: number;

  switch (difficulty) {
    case 'easy':
      // Single digit: 1-9
      num1 = randomInt(1, 9);
      num2 = randomInt(1, 9);
      break;
    case 'medium':
      // 2-digit without carry: units digit sum <= 9
      num1 = randomInt(10, 49);
      num2 = randomInt(10, 49);
      // Ensure no carry: ones digits sum < 10
      while ((num1 % 10) + (num2 % 10) >= 10) {
        num1 = randomInt(10, 49);
        num2 = randomInt(10, 49);
      }
      break;
    case 'hard':
      // 2-digit with carry
      num1 = randomInt(10, 89);
      num2 = randomInt(10, 89);
      // Ensure carry happens: ones digits sum >= 10
      while ((num1 % 10) + (num2 % 10) < 10) {
        num1 = randomInt(15, 85);
        num2 = randomInt(15, 85);
      }
      break;
    case 'expert':
      // 3-digit numbers
      num1 = randomInt(100, 499);
      num2 = randomInt(100, 499);
      break;
  }

  return {
    num1,
    num2,
    operation: 'addition',
    answer: num1 + num2,
    displaySymbol: OPERATION_SYMBOLS.addition,
  };
}

function generateSubtractionQuestion(difficulty: Difficulty): Question {
  let num1: number, num2: number;

  switch (difficulty) {
    case 'easy':
      // Single digit, no negative result
      num1 = randomInt(2, 9);
      num2 = randomInt(1, num1);
      break;
    case 'medium':
      // 2-digit without borrow: ones digit of num1 >= ones digit of num2
      num1 = randomInt(20, 89);
      num2 = randomInt(10, num1 - 10);
      while ((num1 % 10) < (num2 % 10)) {
        num1 = randomInt(20, 89);
        num2 = randomInt(10, num1 - 10);
      }
      break;
    case 'hard':
      // 2-digit with borrow
      num1 = randomInt(21, 99);
      num2 = randomInt(12, num1 - 2);
      while ((num1 % 10) >= (num2 % 10)) {
        num1 = randomInt(21, 99);
        num2 = randomInt(12, num1 - 2);
      }
      break;
    case 'expert':
      // 3-digit
      num1 = randomInt(200, 999);
      num2 = randomInt(100, num1 - 50);
      break;
  }

  return {
    num1,
    num2,
    operation: 'subtraction',
    answer: num1 - num2,
    displaySymbol: OPERATION_SYMBOLS.subtraction,
  };
}

function generateMultiplicationQuestion(difficulty: Difficulty): Question {
  let num1: number, num2: number;

  switch (difficulty) {
    case 'easy':
      // Times tables 1-5
      num1 = randomInt(1, 5);
      num2 = randomInt(1, 5);
      break;
    case 'medium':
      // Times tables 1-10
      num1 = randomInt(1, 10);
      num2 = randomInt(1, 10);
      break;
    case 'hard':
      // Times tables 1-12
      num1 = randomInt(1, 12);
      num2 = randomInt(1, 12);
      break;
    case 'expert':
      // 2-digit × single digit
      num1 = randomInt(11, 25);
      num2 = randomInt(2, 9);
      // Random ordering
      if (Math.random() > 0.5) {
        [num1, num2] = [num2, num1];
      }
      break;
  }

  return {
    num1,
    num2,
    operation: 'multiplication',
    answer: num1 * num2,
    displaySymbol: OPERATION_SYMBOLS.multiplication,
  };
}

function generateDivisionQuestion(difficulty: Difficulty): Question {
  let divisor: number, quotient: number;

  switch (difficulty) {
    case 'easy':
      // Simple division, divisor 1-5, quotient 1-5
      divisor = randomInt(1, 5);
      quotient = randomInt(1, 5);
      break;
    case 'medium':
      // Divisor 1-10, quotient 1-10
      divisor = randomInt(2, 10);
      quotient = randomInt(1, 10);
      break;
    case 'hard':
      // Divisor 1-12, quotient 1-12
      divisor = randomInt(2, 12);
      quotient = randomInt(1, 12);
      break;
    case 'expert':
      // Divisor 2-12, quotient 10-20
      divisor = randomInt(2, 12);
      quotient = randomInt(10, 20);
      break;
  }

  const dividend = divisor * quotient;

  return {
    num1: dividend,
    num2: divisor,
    operation: 'division',
    answer: quotient,
    displaySymbol: OPERATION_SYMBOLS.division,
  };
}

export function generateQuestion(operation: Operation, difficulty: Difficulty): Question {
  switch (operation) {
    case 'addition':
      return generateAdditionQuestion(difficulty);
    case 'subtraction':
      return generateSubtractionQuestion(difficulty);
    case 'multiplication':
      return generateMultiplicationQuestion(difficulty);
    case 'division':
      return generateDivisionQuestion(difficulty);
  }
}
