import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { checkNumber, checkName, filterArray } from "./algorithms.js";

const rl = readline.createInterface({ input, output });

// First algorithm

while (true) {
  const raw = await rl.question("Please enter a number: ");
  const number = Number(raw);

  if (raw.trim() === "" || !Number.isFinite(number)) {
    console.log("Invalid input. Please enter a valid number.");
    continue;
  }

  const result = checkNumber(number);

  if (result !== "") {
    console.log(result);
  }

  break;
}

// Second algorithm

while (true) {
  const name = (await rl.question("Please enter a name: ")).trim();

  if (name === "") {
    console.log("Invalid input. Please enter a name.");
    continue;
  }

  console.log(checkName(name));

  break;
}

// Third algorithm

while (true) {
  const raw = await rl.question("Please enter numbers separated by commas: ");

  const parts = raw.split(",");

  const numbers = parts.map((number) => Number(number));

  if (
    parts.some((part) => part.trim() === "") ||
    numbers.some((number) => !Number.isFinite(number))
  ) {
    console.log("Invalid input. Please enter valid numbers.");
    continue;
  }

  console.log(filterArray(numbers));

  break;
}

rl.close();
