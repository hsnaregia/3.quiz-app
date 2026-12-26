import test from "node:test";
import assert from "node:assert/strict";

import {
  applyAnswerScore,
  getCategoryIdFromBox,
  isCorrectAnswer,
  shuffleOptions,
} from "../quiz-utils.mjs";

test("maps all 24 category tiles to the Open Trivia Database category IDs", () => {
  assert.equal(getCategoryIdFromBox("b1"), 9);
  assert.equal(getCategoryIdFromBox("b12"), 20);
  assert.equal(getCategoryIdFromBox("b13"), 21);
  assert.equal(getCategoryIdFromBox("b24"), 32);

  for (let index = 1; index <= 24; index += 1) {
    assert.equal(getCategoryIdFromBox(`b${index}`), index + 8);
  }
});

test("rejects malformed or out-of-range category tile IDs", () => {
  for (const id of ["", "b0", "b25", "b01", "B1", "x1", "b1x", null, 1]) {
    assert.equal(getCategoryIdFromBox(id), null);
  }
});

test("shuffleOptions preserves all answers and does not mutate the source", () => {
  const source = ["correct", "wrong-1", "wrong-2", "wrong-3"];
  const shuffled = shuffleOptions(source, () => 0);

  assert.deepEqual(source, ["correct", "wrong-1", "wrong-2", "wrong-3"]);
  assert.deepEqual(shuffled, ["wrong-1", "wrong-2", "wrong-3", "correct"]);
  assert.deepEqual([...shuffled].sort(), [...source].sort());
});

test("shuffleOptions handles empty, invalid, and boundary random values", () => {
  assert.deepEqual(shuffleOptions([]), []);
  assert.deepEqual(shuffleOptions(null), []);
  assert.deepEqual(shuffleOptions([1]), [1]);
  assert.deepEqual(shuffleOptions([1, 2, 3], () => 1), [1, 2, 3]);
  assert.deepEqual(shuffleOptions([1, 2, 3], () => Number.NaN), [2, 3, 1]);
});

test("answer comparison is strict and rejects empty or missing answers", () => {
  assert.equal(isCorrectAnswer("Paris", "Paris"), true);
  assert.equal(isCorrectAnswer("paris", "Paris"), false);
  assert.equal(isCorrectAnswer("", ""), false);
  assert.equal(isCorrectAnswer(undefined, "Paris"), false);
  assert.equal(isCorrectAnswer("Paris", null), false);
});

test("answer score increases by exactly one only for a correct answer", () => {
  assert.equal(applyAnswerScore(0, true), 1);
  assert.equal(applyAnswerScore(2, true), 3);
  assert.equal(applyAnswerScore(2, false), 2);
  assert.equal(applyAnswerScore(Number.NaN, true), 1);
  assert.equal(applyAnswerScore(3, "true"), 3);
});
