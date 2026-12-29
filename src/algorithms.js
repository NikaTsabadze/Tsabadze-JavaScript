export function checkNumber(number) {
  if (number > 7) {
    return "Hello";
  }

  return "";
}

export function checkName(name) {
  if (name === "John") {
    return "Hello, John";
  }

  return "There is no such name";
}

export function filterArray(numbers) {
  return numbers.filter((number) => number % 3 === 0);
}
