# Tsabadze-JavaScript

QA Automation technical task for Andersen Lab, implemented using JavaScript and Node.js.

## Task 1 - Algorithms

The program implements three algorithms:

1. Prints "Hello" if the entered number is greater than 7.
2. Prints "Hello, John" if the entered name is John. Otherwise, prints "There is no such name".
3. Filters a numeric array and outputs elements that are multiples of 3.

The program supports interactive console input and input validation.

## Requirements

- Node.js 22 or later
- npm

## How to Run

Run the following command in the project directory:

```bash
npm start
```

Follow the instructions in the console to enter a number, a name, and an array of numbers separated by commas.

## Automated Tests

The project includes 12 unit tests using the built-in Node.js test runner.

To run the tests:

```bash
npm test
```

## Task 2 - Bracket Sequence

Given sequence:

```text
[((())()(())]]
```

### Can this sequence be considered correct?

No, the sequence is incorrect. It contains one missing closing round bracket and one extra closing square bracket.

### What needs to be changed to make it correct?

Replace the first of the last two closing square brackets with a closing round bracket.

Correct sequence:

```text
[((())()(()))]
```

## Author

Nika Tsabadze
