export const DIFFICULTY_ORDER = [
  "easy", 
  "intermediate", 
  "hard", 
  "superHard"
];

export const DIFFICULTIES = {
  "easy": { name: "Easy", pairCount: 6 },
  "intermediate": { name: "Intermediate", pairCount: 10 },
  "hard": { name: "Hard", pairCount: 18 },
  "superHard": { name: "Super Hard", pairCount: 32 }
}

export const STAGE_PATTERN = [
  { difficulty: "easy", rounds: 5 },
  { difficulty: "intermediate", rounds: 3 },
  { difficulty: "hard", rounds: 1 },
  { difficulty: "easy", rounds: 3 },
  { difficulty: "superHard", rounds: 1 },
  { difficulty: "easy", rounds: 2 },
  { difficulty: "intermediate", rounds: 1 },
  { difficulty: "easy", rounds: 1 },
  { difficulty: "superHard", rounds: 2 }
];