import { states } from 'variables/constants.js';
import { getHTMLRefs } from '../variables/globals.js';

export function updatePairProgress(pairCount){
  const { pairsFound, progressTrack } = getHTMLRefs();
  const percentage = Math.round((states.foundCards / pairCount) * 100);

  if(pairsFound){
    pairsFound.textContent = `${states.foundCards} / ${pairCount} . ${percentage}%`;
  }

  if(progressTrack){
    progressTrack.style.setProperty('--progress', `${percentage}%`);
  }
}