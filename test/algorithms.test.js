import test from "node:test";
import assert from "node:assert/strict";
import { checkNumber, checkName, filterArray } from "../src/algorithms.js";

// Numbers

test("Should return Hello when number is greater than 7", () => {
  assert.equal(checkNumber(8), "Hello");
});

test("Should return an empty string when number is equal to 7", () => {
  assert.equal(checkNumber(7), "");
});

test("Should return an empty string when number is less than 7", () => {
  assert.equal(checkNumber(6), "");
});

// Names

test("Should return Hello, John when name is John", () => {
  assert.equal(checkName("John"), "Hello, John");
});

test("Should return There is no such name when name is different", () => {
  assert.equal(checkName("Nika"), "There is no such name");
});

test("Should return There is no such name when name is lowercase", () => {
  assert.equal(checkName("john"), "There is no such name");
});

// Array

test("Should return numbers that are multiples of 3", () => {
  assert.deepEqual(filterArray([1, 3, 5, 6, 9]), [3, 6, 9]);
});

test("Should return an empty array when no numbers are multiples of 3", () => {
  assert.deepEqual(filterArray([1, 2, 4, 5]), []);
});

test("Should return all numbers when all are multiples of 3", () => {
  assert.deepEqual(filterArray([3, 6, 9]), [3, 6, 9]);
});

test("Should return negative multiples of 3", () => {
  assert.deepEqual(filterArray([-3, -6, 5]), [-3, -6]);
});

test("Should include zero in the result", () => {
  assert.deepEqual(filterArray([0, 1, 3]), [0, 3]);
});

test("Should return an empty array when input array is empty", () => {
  assert.deepEqual(filterArray([]), []);
});
