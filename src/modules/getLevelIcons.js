export function getLevelIcons(masterIcons, pairCount){
  if(!Number.isInteger(pairCount) || pairCount < 1){
    throw new Error(`Invalid pair count: ${pairCount}`)
  }

  if(!Array.isArray(masterIcons) || masterIcons.length < pairCount){
    throw new Error(`Not enough icons configured ${pairCount} pairs are required.`)
  }

  return masterIcons.slice(0, pairCount);
}