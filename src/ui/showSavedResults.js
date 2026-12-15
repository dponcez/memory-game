import { getHTMLRefs } from 'variables/globals.js';

export function showSavedResults(current, best){
  const bestScore = best ? best.states.score : current.states.score;
  const bestMoves = best ? best.states.movements : current.states.movements;
  const bestTimer = best ? best.states.elapapsedTime : current.states.elapapsedTime;

  const { currentStats, bestStats } = getHTMLRefs();

  currentStats.forEach(item => {
    const stat = item.dataset.currentStats;

    if(stat === 'score') item.textContent = current.states.score;
    if(stat === 'moves') item.textContent = current.states.movements;
    if(stat === 'timer') item.textContent = current.states.elapapsedTime;
  });

  bestStats.forEach(item => {
    const stat = item.dataset.bestStats;

    if(stat === 'score') item.textContent = bestScore;
    if(stat === 'moves') item.textContent = bestMoves;
    if(stat === 'timer') item.textContent = bestTimer;
  })
}