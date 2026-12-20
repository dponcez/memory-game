export const MATCH_STORE_KEY = {
  progress: "memory_game: progress",
  highScore: "memory_game: highScore"
};

const isValidPayload = (payload) => {
  payload && 
  typeof payload.score === 'number' &&
  typeof payload.timer === 'number';
}

export const saveResult = (currentPayload) => {
  if(!isValidPayload(currentPayload)) return false;
  const bestResult = getBestResult();

  const isBetterScore = !bestResult || currentPayload.score > bestResult.score;
  const isSameScore = bestResult && 
    currentPayload.score === bestResult.score && 
    currentPayload.elapsedTime < bestResult.elapsedTime;

  if(!isBetterScore && !isSameScore) return false;

  try{
    localStorage.setItem(MATCH_STORE_KEY, JSON.stringify(currentPayload));
    return true
  }catch{
    return false
  }
};

export const getBestResult = () => {
  try{
    const stored = localStorage.getItem(MATCH_STORE_KEY);
    if(!stored) return null;

    const parsed = JSON.parse(stored);
    return isValidPayload(parsed) ? parsed : null;
  }catch{
    return null
  }
};
