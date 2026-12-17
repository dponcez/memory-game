export const MATCH_STORE_KEY = "memory_game_best_score";

export const saveResult = (currentPayload) => {
  const bestResult = getBestResult();

  if (!bestResult || currentPayload.score > bestResult.score) {
    localStorage.setItem(MATCH_STORE_KEY, JSON.stringify(currentPayload));
    return true;
  }

  return false;
};

export const getBestResult = () => {
  const stored = localStorage.getItem(MATCH_STORE_KEY);
  return stored ? JSON.parse(stored) : null;
};
