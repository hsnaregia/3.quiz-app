export function getCategoryIdFromBox(boxId) {
  if (typeof boxId !== "string") return null;
  const match = boxId.match(/^b([1-9]|1\d|2[0-4])$/);
  if (!match) return null;
  return Number(match[1]) + 8;
}

export function shuffleOptions(options, random = Math.random) {
  if (!Array.isArray(options)) return [];

  const shuffled = [...options];
  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const sample = Number(random());
    const safeSample = Number.isFinite(sample)
      ? Math.max(0, Math.min(0.9999999999999999, sample))
      : 0;
    const randomIndex = Math.floor(safeSample * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[index]];
  }

  return shuffled;
}

export function isCorrectAnswer(selected, expected) {
  return (
    typeof selected === "string" &&
    typeof expected === "string" &&
    selected.length > 0 &&
    selected === expected
  );
}

export function applyAnswerScore(currentScore, isCorrect) {
  const score = Number.isFinite(currentScore) ? currentScore : 0;
  return score + (isCorrect === true ? 1 : 0);
}
